begin;

-- The completion INSERT policy reads lessons.archived_at. Keep the table's
-- narrow column grants, and grant only this additional non-owner column to
-- authenticated users. The active-catalog RLS policy still filters rows.
grant select (archived_at) on table public.lessons to authenticated;

-- A stable source key keeps built-in lesson imports attached to their original
-- cloud IDs even after an editor changes a lesson title or URL.
create table if not exists public.builtin_lesson_imports (
  source_key text primary key check (char_length(source_key) between 1 and 160),
  lesson_id uuid not null unique
    references public.lessons(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.builtin_lesson_imports enable row level security;
revoke all on table public.builtin_lesson_imports from public, anon, authenticated;

create or replace function public.import_builtin_lessons(p_lessons jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  item jsonb;
  source_key_value text;
  subject_name text;
  chapter_name text;
  lesson_title text;
  lesson_kind text;
  teacher_name text;
  lesson_url text;
  lesson_duration numeric;
  existing_id uuid;
  existing_archive timestamptz;
  candidate_count integer;
  inserted_count integer := 0;
  matched_count integer := 0;
  archived_count integer := 0;
  mapped_count integer := 0;
begin
  if session_user <> 'postgres' then
    raise exception 'Run the built-in lesson import from the trusted Supabase SQL Editor'
      using errcode = '42501';
  end if;
  if jsonb_typeof(p_lessons) <> 'array' or jsonb_array_length(p_lessons) > 500 then
    raise exception 'The lesson import must be a JSON array containing at most 500 rows';
  end if;

  for item in
    select value
    from jsonb_array_elements(p_lessons) as lesson_items(value)
    order by value->>'subject', value->>'title', value->>'video_url'
  loop
    source_key_value := nullif(btrim(coalesce(item->>'source_key', '')), '');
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
    if source_key_value is not null and char_length(source_key_value) > 160 then
      raise exception 'Built-in lesson source keys must be 160 characters or fewer';
    end if;
    if lower(chapter_name) = 'uncategorized' then chapter_name := ''; end if;
    perform public.lock_catalog_subjects(array[subject_name]);

    existing_id := null;
    existing_archive := null;
    if source_key_value is not null then
      select source.lesson_id into existing_id
      from public.builtin_lesson_imports as source
      where source.source_key = source_key_value
      for update;
    end if;

    if existing_id is not null then
      select lesson_row.archived_at into existing_archive
      from public.lessons as lesson_row
      where lesson_row.id = existing_id
      for update;
      if not found then
        delete from public.builtin_lesson_imports
        where source_key = source_key_value;
        existing_id := null;
      end if;
    end if;

    if existing_id is null then
      select lesson_row.id, lesson_row.archived_at
        into existing_id, existing_archive
      from public.lessons as lesson_row
      where lower(btrim(lesson_row.subject)) = lower(subject_name)
        and lower(btrim(lesson_row.title)) = lower(lesson_title)
        and lesson_row.video_url = lesson_url
        and lesson_row.owner_user_id is null
      order by (lesson_row.archived_at is null) desc, lesson_row.created_at, lesson_row.id
      limit 1
      for update;
    end if;

    -- Bridge old imports when one identifying field is still unchanged. Only
    -- map if exactly one unowned catalog row matches, avoiding false matches.
    if existing_id is null and source_key_value is not null then
      select count(*)::integer into candidate_count
      from public.lessons as lesson_row
      where lesson_row.owner_user_id is null
        and lower(btrim(lesson_row.subject)) = lower(subject_name)
        and (
          lower(btrim(lesson_row.title)) = lower(lesson_title)
          or lesson_row.video_url = lesson_url
        );

      if candidate_count = 1 then
        select lesson_row.id, lesson_row.archived_at
          into existing_id, existing_archive
        from public.lessons as lesson_row
        where lesson_row.owner_user_id is null
          and lower(btrim(lesson_row.subject)) = lower(subject_name)
          and (
            lower(btrim(lesson_row.title)) = lower(lesson_title)
            or lesson_row.video_url = lesson_url
          )
        for update;
      elsif candidate_count > 1 then
        raise exception 'A legacy built-in lesson match is ambiguous. Map its source key to the intended lesson before importing.';
      end if;
    end if;

    if existing_id is not null then
      matched_count := matched_count + 1;
      if source_key_value is not null then
        insert into public.builtin_lesson_imports (source_key, lesson_id)
        values (source_key_value, existing_id)
        on conflict (source_key) do nothing;
        mapped_count := mapped_count + 1;
      end if;
      if existing_archive is not null then
        archived_count := archived_count + 1;
      elsif chapter_name <> '' then
        -- Preserve lesson edits. Fill only absent chapter metadata.
        update public.lessons
        set chapter = chapter_name
        where id = existing_id and nullif(btrim(chapter), '') is null;
      end if;
    else
      insert into public.lessons (
        subject, chapter, title, lesson_type, teacher, video_url, duration, owner_user_id
      ) values (
        subject_name, nullif(chapter_name, ''), lesson_title, lesson_kind,
        teacher_name, lesson_url, lesson_duration, null
      ) returning id into existing_id;

      if source_key_value is not null then
        insert into public.builtin_lesson_imports (source_key, lesson_id)
        values (source_key_value, existing_id);
        mapped_count := mapped_count + 1;
      end if;
      inserted_count := inserted_count + 1;
    end if;
  end loop;

  return jsonb_build_object(
    'ok', true,
    'inserted', inserted_count,
    'matched_existing_ids_preserved', matched_count,
    'source_keys_mapped', mapped_count,
    'already_archived_not_recreated', archived_count
  );
end;
$$;

revoke all on function public.import_builtin_lessons(jsonb) from public, anon, authenticated;
grant execute on function public.import_builtin_lessons(jsonb) to postgres;

commit;
