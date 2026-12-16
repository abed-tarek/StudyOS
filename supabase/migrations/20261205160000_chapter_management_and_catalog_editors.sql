begin;

-- Hold writes to lesson identities and their per-user associations steady while
-- duplicates are merged. Acquire these before the migration's table DDL/updates.
lock table public.lessons, public.completed_lessons, public.user_hidden_lessons
  in share row exclusive mode;

-- Reconcile the shared catalog with the earlier migration. The first migration
-- keeps the catalog read-only until these secure write and archive paths exist.
alter table public.lessons add column if not exists archived_at timestamptz;
alter table public.lessons add column if not exists fallback_suppressed boolean not null default false;

-- Lesson rows are shared catalog entries. If a contributor account is removed,
-- keep its lesson and every other student's completion history intact.
do $$
declare constraint_row record;
begin
  for constraint_row in
    select constraint_info.conname
    from pg_constraint as constraint_info
    join pg_attribute as owner_column
      on owner_column.attrelid = constraint_info.conrelid
     and owner_column.attname = 'owner_user_id'
    where constraint_info.conrelid = 'public.lessons'::regclass
      and constraint_info.contype = 'f'
      and constraint_info.confrelid = 'auth.users'::regclass
      and owner_column.attnum = any(constraint_info.conkey)
  loop
    execute format('alter table public.lessons drop constraint %I', constraint_row.conname);
  end loop;
  alter table public.lessons
    add constraint lessons_owner_user_id_fkey
    foreign key (owner_user_id) references auth.users(id) on delete set null;
end;
$$;

-- Do the full duplicate merge in one DO statement. This avoids relying on a
-- session temporary table surviving SQL Editor statement/transaction handling.
-- The CTE mapping is scoped to the FOR query and consumed inside this block.
do $deduplicate$
declare duplicate_row record;
begin
  for duplicate_row in
    with ranked as (
      select
        id,
        first_value(id) over (
          partition by lower(btrim(subject)), lower(btrim(title)), video_url
          order by (owner_user_id is null) desc, created_at, id
        ) as canonical_id,
        row_number() over (
          partition by lower(btrim(subject)), lower(btrim(title)), video_url
          order by (owner_user_id is null) desc, created_at, id
        ) as row_number
      from public.lessons
      where archived_at is null
    )
    select id as duplicate_id, canonical_id
    from ranked
    where row_number > 1
    order by canonical_id, id
  loop
    insert into public.completed_lessons (user_id, lesson_id, completed_at)
    select completion.user_id, duplicate_row.canonical_id, min(completion.completed_at)
    from public.completed_lessons as completion
    where completion.lesson_id = duplicate_row.duplicate_id
    group by completion.user_id
    on conflict (user_id, lesson_id) do update
    set completed_at = least(
      public.completed_lessons.completed_at,
      excluded.completed_at
    );

    insert into public.user_hidden_lessons (user_id, lesson_id)
    select hidden.user_id, duplicate_row.canonical_id
    from public.user_hidden_lessons as hidden
    where hidden.lesson_id = duplicate_row.duplicate_id
    on conflict (user_id, lesson_id) do nothing;

    update public.lessons as lesson_row
    set archived_at = coalesce(lesson_row.archived_at, now()),
        fallback_suppressed = false
    where lesson_row.id = duplicate_row.duplicate_id
      and lesson_row.archived_at is null;
  end loop;
end;
$deduplicate$;

create unique index if not exists lessons_active_catalog_identity
  on public.lessons (lower(btrim(subject)), lower(btrim(title)), video_url)
  where archived_at is null;

-- Chapter rows keep empty chapters visible and make chapter names subject-specific.
create table if not exists public.lesson_chapters (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (
    subject in ('Arabic', 'English', 'Math', 'Physics', 'Chemistry')
  ),
  name text not null check (
    name = btrim(name)
    and char_length(name) between 1 and 100
    and lower(name) <> 'uncategorized'
  ),
  -- NULL denotes historical chapter rows that predate chapter ownership.
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists lesson_chapters_subject_name_ci
  on public.lesson_chapters (subject, lower(name));
create index if not exists lesson_chapters_created_by_idx
  on public.lesson_chapters (created_by) where created_by is not null;

insert into public.lesson_chapters (subject, name)
select distinct on (subject, lower(btrim(chapter)))
  subject,
  btrim(chapter)
from public.lessons
where nullif(btrim(chapter), '') is not null
  and subject in ('Arabic', 'English', 'Math', 'Physics', 'Chemistry')
  and lower(btrim(chapter)) <> 'uncategorized'
order by subject, lower(btrim(chapter)), btrim(chapter)
on conflict do nothing;

create table if not exists public.catalog_editors (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.catalog_editors enable row level security;
revoke all on public.catalog_editors from public, anon, authenticated;
comment on table public.catalog_editors is
  'Privileged StudyOS lesson-catalog editors. Manage membership only through an administrator-controlled database session.';

alter table public.lesson_chapters enable row level security;
revoke all on public.lesson_chapters from public, anon, authenticated;
grant select (id, subject, name, created_at, updated_at)
  on public.lesson_chapters to anon, authenticated;
drop policy if exists "Public lesson chapters are readable" on public.lesson_chapters;
create policy "Public lesson chapters are readable" on public.lesson_chapters
  for select to anon, authenticated using (true);

create or replace function public.is_catalog_editor()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.catalog_editors as editor
    where editor.user_id = (select auth.uid())
  );
$$;

create or replace function public.my_lesson_ids()
returns table (lesson_id uuid)
language sql
stable
security definer
set search_path = ''
as $$
  select lesson_row.id
  from public.lessons as lesson_row
  where lesson_row.owner_user_id = (select auth.uid());
$$;

create or replace function public.my_lesson_chapters()
returns table (subject text, name text)
language sql
stable
security definer
set search_path = ''
as $$
  select chapter.subject, chapter.name
  from public.lesson_chapters as chapter
  where chapter.created_by = (select auth.uid())
     or (
       chapter.created_by is null
       and exists (
         select 1 from public.lessons as owned
         where owned.subject = chapter.subject
           and lower(btrim(owned.chapter)) = lower(chapter.name)
           and owned.owner_user_id = (select auth.uid())
       )
       and not exists (
         select 1 from public.lessons as other_owner
         where other_owner.subject = chapter.subject
           and lower(btrim(other_owner.chapter)) = lower(chapter.name)
           and other_owner.owner_user_id is distinct from (select auth.uid())
       )
     );
$$;

revoke all on function public.is_catalog_editor() from public, anon;
revoke all on function public.my_lesson_ids() from public, anon;
revoke all on function public.my_lesson_chapters() from public, anon;
grant execute on function public.is_catalog_editor() to authenticated;
grant execute on function public.my_lesson_ids() to authenticated;
grant execute on function public.my_lesson_chapters() to authenticated;

create or replace function public.lock_catalog_subjects(p_subjects text[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare lock_id bigint;
begin
  for lock_id in
    select distinct hashtextextended('studyos:catalog:' || lower(btrim(subject_name)), 0)
    from unnest(coalesce(p_subjects, array[]::text[])) as subject_rows(subject_name)
    where nullif(btrim(subject_name), '') is not null
    order by 1
  loop
    perform pg_advisory_xact_lock(lock_id);
  end loop;
end;
$$;

revoke all on function public.lock_catalog_subjects(text[]) from public, anon, authenticated;

create or replace function public.assign_lesson_owner_and_chapter()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  trusted_sql_session boolean := session_user = 'postgres';
  canonical_name text;
begin
  if tg_op = 'INSERT' then
    perform public.lock_catalog_subjects(array[new.subject]);
  else
    perform public.lock_catalog_subjects(array[old.subject, new.subject]);
  end if;

  if tg_op = 'INSERT' then
    if actor_id is null and not trusted_sql_session then
      raise exception 'Sign in before adding a lesson' using errcode = '42501';
    end if;
    if actor_id is not null and new.owner_user_id is not null and new.owner_user_id <> actor_id then
      raise exception 'Lesson ownership is assigned by the server' using errcode = '42501';
    end if;
    new.owner_user_id := actor_id;
  elsif new.owner_user_id is distinct from old.owner_user_id
    and not trusted_sql_session then
    raise exception 'Lesson ownership cannot be changed' using errcode = '42501';
  end if;

  new.subject := case lower(btrim(new.subject))
    when 'arabic' then 'Arabic'
    when 'english' then 'English'
    when 'math' then 'Math'
    when 'physics' then 'Physics'
    when 'chemistry' then 'Chemistry'
    else null
  end;
  if new.subject is null then
    raise exception 'Choose a valid lesson subject';
  end if;
  new.title := regexp_replace(btrim(coalesce(new.title, '')), '\s+', ' ', 'g');
  if new.title = '' then raise exception 'A lesson title is required'; end if;
  new.video_url := btrim(coalesce(new.video_url, ''));

  if new.chapter is null
    or nullif(regexp_replace(btrim(new.chapter), '\s+', ' ', 'g'), '') is null
    or lower(regexp_replace(btrim(new.chapter), '\s+', ' ', 'g')) = 'uncategorized' then
    new.chapter := null;
    return new;
  end if;

  new.chapter := regexp_replace(btrim(new.chapter), '\s+', ' ', 'g');
  select chapter.name into canonical_name
  from public.lesson_chapters as chapter
  where chapter.subject = new.subject
    and lower(chapter.name) = lower(new.chapter)
  limit 1;

  if canonical_name is null then
    insert into public.lesson_chapters (subject, name, created_by)
    values (new.subject, new.chapter, actor_id)
    on conflict do nothing;
    select chapter.name into canonical_name
    from public.lesson_chapters as chapter
    where chapter.subject = new.subject
      and lower(chapter.name) = lower(new.chapter)
    limit 1;
  end if;
  new.chapter := canonical_name;
  return new;
end;
$$;

drop trigger if exists lessons_assign_owner_and_chapter on public.lessons;
create trigger lessons_assign_owner_and_chapter
before insert or update of owner_user_id, subject, chapter, title, video_url on public.lessons
for each row execute function public.assign_lesson_owner_and_chapter();

create or replace function public.save_lesson_chapter(
  p_subject text,
  p_current_name text,
  p_new_name text,
  p_lesson_ids uuid[]
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  new_name text := regexp_replace(btrim(coalesce(p_new_name, '')), '\s+', ' ', 'g');
  old_name text;
  chapter_id uuid;
  chapter_creator uuid;
  selected_ids uuid[] := coalesce(p_lesson_ids, array[]::uuid[]);
  selected_count integer;
  moved_count integer := 0;
  editor_access boolean := public.is_catalog_editor();
begin
  if actor_id is null then
    raise exception 'Sign in before managing chapters' using errcode = '42501';
  end if;
  if p_subject not in ('Arabic', 'English', 'Math', 'Physics', 'Chemistry') then
    raise exception 'Choose a valid subject';
  end if;
  perform public.lock_catalog_subjects(array[p_subject]);
  if char_length(new_name) not between 1 and 100 or lower(new_name) = 'uncategorized' then
    raise exception 'Enter a chapter name between 1 and 100 characters';
  end if;

  if p_current_name is null then
    insert into public.lesson_chapters (subject, name, created_by)
    values (p_subject, new_name, actor_id)
    returning id, name into chapter_id, old_name;
  else
    select chapter.id, chapter.name, chapter.created_by
      into chapter_id, old_name, chapter_creator
    from public.lesson_chapters as chapter
    where chapter.subject = p_subject
      and lower(chapter.name) = lower(btrim(p_current_name))
    for update;
    if not found then
      raise exception 'This chapter no longer exists. Reload and try again';
    end if;

    -- The subject lock prevents concurrent lesson inserts/moves while this
    -- function locks and validates every row it may reassign.
    perform 1 from public.lessons as lesson_row
    where lesson_row.subject = p_subject
      and lower(btrim(lesson_row.chapter)) = lower(old_name)
    order by lesson_row.id
    for update;

    if not editor_access then
      if chapter_creator is not null and chapter_creator <> actor_id then
        raise exception 'Only the chapter owner or a catalog editor can manage this chapter' using errcode = '42501';
      end if;
      if chapter_creator is null and not exists (
        select 1 from public.lessons as lesson_row
        where lesson_row.subject = p_subject
          and lower(btrim(lesson_row.chapter)) = lower(old_name)
          and lesson_row.owner_user_id = actor_id
      ) then
        raise exception 'Only the chapter owner or a catalog editor can manage this chapter' using errcode = '42501';
      end if;
      if exists (
        select 1 from public.lessons as lesson_row
        where lesson_row.subject = p_subject
          and lower(btrim(lesson_row.chapter)) = lower(old_name)
          and lesson_row.owner_user_id is distinct from actor_id
      ) then
        raise exception 'This chapter contains lessons you cannot manage' using errcode = '42501';
      end if;
    end if;
  end if;

  if exists (
    select 1 from public.lesson_chapters as chapter
    where chapter.subject = p_subject
      and lower(chapter.name) = lower(new_name)
      and chapter.id <> chapter_id
  ) then
    raise exception 'A chapter with that name already exists for this subject' using errcode = '23505';
  end if;

  perform 1 from public.lessons as selected_lesson
  where selected_lesson.id = any(selected_ids)
  order by selected_lesson.id
  for update;

  select count(distinct lesson_row.id)::integer into selected_count
  from public.lessons as lesson_row
  where lesson_row.id = any(selected_ids)
    and lesson_row.subject = p_subject
    and lesson_row.archived_at is null
    and (editor_access or lesson_row.owner_user_id = actor_id);
  if selected_count <> cardinality(selected_ids) then
    raise exception 'One or more selected lessons are unavailable or cannot be moved' using errcode = '42501';
  end if;

  if p_current_name is not null then
    update public.lessons as lesson_row
    set chapter = null
    where lesson_row.subject = p_subject
      and lower(btrim(lesson_row.chapter)) = lower(old_name)
      and not (lesson_row.id = any(selected_ids));
    get diagnostics moved_count = row_count;
    update public.lesson_chapters
    set name = new_name, updated_at = now()
    where id = chapter_id;
  end if;

  update public.lessons as lesson_row
  set chapter = new_name
  where lesson_row.id = any(selected_ids)
    and (lesson_row.chapter is distinct from new_name);

  return jsonb_build_object(
    'ok', true,
    'subject', p_subject,
    'name', new_name,
    'lesson_count', cardinality(selected_ids),
    'moved_to_uncategorized', moved_count
  );
end;
$$;

create or replace function public.delete_lesson_chapter(p_subject text, p_name text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  chapter_id uuid;
  chapter_name text;
  chapter_creator uuid;
  moved_count integer := 0;
begin
  if actor_id is null then
    raise exception 'Sign in before deleting chapters' using errcode = '42501';
  end if;
  if p_subject not in ('Arabic', 'English', 'Math', 'Physics', 'Chemistry') then
    raise exception 'Choose a valid subject';
  end if;
  perform public.lock_catalog_subjects(array[p_subject]);
  select chapter.id, chapter.name, chapter.created_by
    into chapter_id, chapter_name, chapter_creator
  from public.lesson_chapters as chapter
  where chapter.subject = p_subject
    and lower(chapter.name) = lower(btrim(p_name))
  for update;
  if not found then
    raise exception 'This chapter no longer exists. Reload and try again';
  end if;
  perform 1 from public.lessons as lesson_row
  where lesson_row.subject = p_subject
    and lower(btrim(lesson_row.chapter)) = lower(chapter_name)
  order by lesson_row.id
  for update;
  if not public.is_catalog_editor() then
    if chapter_creator is not null and chapter_creator <> actor_id then
      raise exception 'Only the chapter owner or a catalog editor can delete this chapter' using errcode = '42501';
    end if;
    if chapter_creator is null and not exists (
      select 1 from public.lessons as lesson_row
      where lesson_row.subject = p_subject
        and lower(btrim(lesson_row.chapter)) = lower(chapter_name)
        and lesson_row.owner_user_id = actor_id
    ) then
      raise exception 'Only the chapter owner or a catalog editor can delete this chapter' using errcode = '42501';
    end if;
    if exists (
      select 1 from public.lessons as lesson_row
      where lesson_row.subject = p_subject
        and lower(btrim(lesson_row.chapter)) = lower(chapter_name)
        and lesson_row.owner_user_id is distinct from actor_id
    ) then
      raise exception 'This chapter contains lessons you cannot manage' using errcode = '42501';
    end if;
  end if;

  update public.lessons as lesson_row
  set chapter = null
  where lesson_row.subject = p_subject
    and lower(btrim(lesson_row.chapter)) = lower(chapter_name);
  get diagnostics moved_count = row_count;
  delete from public.lesson_chapters where id = chapter_id;
  return jsonb_build_object('ok', true, 'moved_to_uncategorized', moved_count);
end;
$$;

create or replace function public.catalog_management_version()
returns integer
language sql
stable
security definer
set search_path = ''
as $$ select 1; $$;

create or replace function public.archived_builtin_lesson_keys()
returns table (subject text, title text, video_url text)
language sql
stable
security definer
set search_path = ''
as $$
  select distinct lesson_row.subject, lesson_row.title, lesson_row.video_url
  from public.lessons as lesson_row
  where lesson_row.archived_at is not null
    and lesson_row.fallback_suppressed;
$$;

create or replace function public.archive_lesson(p_lesson_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  lesson_subject text;
  lesson_owner uuid;
  lesson_is_archived timestamptz;
begin
  if actor_id is null then
    raise exception 'Sign in before archiving lessons' using errcode = '42501';
  end if;

  select lesson_row.subject, lesson_row.owner_user_id, lesson_row.archived_at
    into lesson_subject, lesson_owner, lesson_is_archived
  from public.lessons as lesson_row
  where lesson_row.id = p_lesson_id
  for update;
  if not found then raise exception 'This lesson no longer exists'; end if;
  perform public.lock_catalog_subjects(array[lesson_subject]);
  if lesson_owner is distinct from actor_id and not public.is_catalog_editor() then
    raise exception 'Only the lesson owner or a catalog editor can archive this lesson' using errcode = '42501';
  end if;
  if lesson_is_archived is not null then
    return jsonb_build_object('ok', true, 'already_archived', true);
  end if;

  update public.lessons
  set archived_at = now(), fallback_suppressed = true
  where id = p_lesson_id and archived_at is null;
  if not found then raise exception 'The lesson changed while it was being archived; reload and try again'; end if;
  return jsonb_build_object('ok', true, 'archived', true);
end;
$$;

-- This import endpoint is callable only from a trusted SQL Editor/admin session.
-- It matches on a stable identity, never changes an existing lesson ID, and
-- never overwrites existing lesson content during a repeat import.
create or replace function public.import_builtin_lessons(p_lessons jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  item jsonb;
  subject_name text;
  chapter_name text;
  lesson_title text;
  lesson_kind text;
  teacher_name text;
  lesson_url text;
  lesson_duration numeric;
  existing_id uuid;
  existing_archive timestamptz;
  inserted_count integer := 0;
  matched_count integer := 0;
  archived_count integer := 0;
begin
  if session_user <> 'postgres' then
    raise exception 'Run the built-in lesson import from the trusted Supabase SQL Editor' using errcode = '42501';
  end if;
  if jsonb_typeof(p_lessons) <> 'array' or jsonb_array_length(p_lessons) > 500 then
    raise exception 'The lesson import must be a JSON array containing at most 500 rows';
  end if;

  for item in
    select value from jsonb_array_elements(p_lessons) as lesson_items(value)
    order by value->>'subject', value->>'title', value->>'video_url'
  loop
    subject_name := case lower(btrim(coalesce(item->>'subject', '')))
      when 'arabic' then 'Arabic'
      when 'english' then 'English'
      when 'math' then 'Math'
      when 'physics' then 'Physics'
      when 'chemistry' then 'Chemistry'
      else null
    end;
    chapter_name := regexp_replace(btrim(coalesce(item->>'chapter', '')), '\s+', ' ', 'g');
    lesson_title := regexp_replace(btrim(coalesce(item->>'title', '')), '\s+', ' ', 'g');
    lesson_kind := btrim(coalesce(item->>'lesson_type', 'Video'));
    teacher_name := btrim(coalesce(item->>'teacher', ''));
    lesson_url := btrim(coalesce(item->>'video_url', ''));
    lesson_duration := nullif(btrim(coalesce(item->>'duration', '')), '')::numeric;

    if subject_name is null or lesson_title = '' or lesson_kind = '' then
      raise exception 'Every imported lesson needs a supported subject, title, and lesson type';
    end if;
    if lesson_url !~* '^https?://[^[:space:]]+$' then
      raise exception 'Every imported lesson URL must use HTTP or HTTPS';
    end if;
    if lower(chapter_name) = 'uncategorized' then chapter_name := ''; end if;
    perform public.lock_catalog_subjects(array[subject_name]);

    select lesson_row.id, lesson_row.archived_at
      into existing_id, existing_archive
    from public.lessons as lesson_row
    where lower(btrim(lesson_row.subject)) = lower(subject_name)
      and lower(btrim(lesson_row.title)) = lower(lesson_title)
      and lesson_row.video_url = lesson_url
    order by (lesson_row.archived_at is null) desc, lesson_row.created_at, lesson_row.id
    limit 1
    for update;

    if found then
      matched_count := matched_count + 1;
      if existing_archive is not null then
        archived_count := archived_count + 1;
      else
        -- Fill only missing chapter metadata; preserve all existing cloud edits.
        if chapter_name <> '' then
          update public.lessons
          set chapter = chapter_name
          where id = existing_id and nullif(btrim(chapter), '') is null;
        end if;
      end if;
    else
      insert into public.lessons (
        subject, chapter, title, lesson_type, teacher, video_url, duration, owner_user_id
      ) values (
        subject_name, nullif(chapter_name, ''), lesson_title, lesson_kind,
        teacher_name, lesson_url, lesson_duration, null
      );
      inserted_count := inserted_count + 1;
    end if;
  end loop;

  return jsonb_build_object(
    'ok', true,
    'inserted', inserted_count,
    'matched_existing_ids_preserved', matched_count,
    'already_archived_not_recreated', archived_count
  );
end;
$$;

revoke all on function public.save_lesson_chapter(text, text, text, uuid[]) from public, anon;
revoke all on function public.delete_lesson_chapter(text, text) from public, anon;
revoke all on function public.catalog_management_version() from public, anon;
revoke all on function public.archived_builtin_lesson_keys() from public;
revoke all on function public.archive_lesson(uuid) from public, anon;
revoke all on function public.import_builtin_lessons(jsonb) from public, anon, authenticated;
grant execute on function public.save_lesson_chapter(text, text, text, uuid[]) to authenticated;
grant execute on function public.delete_lesson_chapter(text, text) to authenticated;
grant execute on function public.catalog_management_version() to authenticated;
grant execute on function public.archived_builtin_lesson_keys() to anon, authenticated;
grant execute on function public.archive_lesson(uuid) to authenticated;
grant execute on function public.import_builtin_lessons(jsonb) to postgres;

-- The browser can read only catalog fields. Ownership stays server-side and the
-- my_lesson_ids() RPC gives each account only its own lesson IDs.
alter table public.lessons enable row level security;
revoke all on public.lessons from public, anon, authenticated;
grant select (id, subject, chapter, title, lesson_type, teacher, video_url, duration, created_at)
  on public.lessons to anon, authenticated;
grant insert (subject, chapter, title, lesson_type, teacher, video_url, duration)
  on public.lessons to authenticated;
grant update (subject, chapter, title, lesson_type, teacher, video_url, duration)
  on public.lessons to authenticated;
revoke select (owner_user_id) on public.lessons from public, anon, authenticated;
revoke insert (owner_user_id), update (owner_user_id) on public.lessons from authenticated;

-- Remove any permissive legacy policies before installing the narrow final set.
do $$
declare policy_row record;
begin
  for policy_row in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'lessons'
  loop
    execute format('drop policy %I on public.lessons', policy_row.policyname);
  end loop;
end;
$$;

create policy "Public active lesson catalog is readable" on public.lessons
  for select to anon, authenticated using (archived_at is null);
create policy "Users create only their own lessons" on public.lessons
  for insert to authenticated
  with check (
    owner_user_id = (select auth.uid())
    and archived_at is null
    and not fallback_suppressed
  );
create policy "Owners and catalog editors update lessons" on public.lessons
  for update to authenticated
  using (
    archived_at is null
    and (owner_user_id = (select auth.uid()) or (select public.is_catalog_editor()))
  )
  with check (
    archived_at is null
    and (owner_user_id = (select auth.uid()) or (select public.is_catalog_editor()))
  );

-- Completions remain private to their account, and archived lessons cannot
-- receive new completion rows. Existing completion history is untouched.
drop policy if exists "Users add their completions" on public.completed_lessons;
create policy "Users add their completions" on public.completed_lessons
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.lessons as lesson_row
      where lesson_row.id = completed_lessons.lesson_id
        and lesson_row.archived_at is null
    )
  );

commit;
