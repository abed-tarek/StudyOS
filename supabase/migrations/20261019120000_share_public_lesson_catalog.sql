begin;

-- This first catalog migration is deliberately read-only. The frontend release
-- can be deployed before lesson writes are enabled by the later secure RPCs.
alter table public.lessons enable row level security;
grant usage on schema public to anon, authenticated;
alter table public.lessons add column if not exists archived_at timestamptz;
alter table public.lessons add column if not exists fallback_suppressed boolean not null default false;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.lessons'::regclass
      and conname = 'lessons_video_url_http_check'
  ) then
    alter table public.lessons
      add constraint lessons_video_url_http_check
      check (video_url = '' or video_url ~* '^https?://[^[:space:]]+$')
      not valid;
  end if;
end;
$$;

-- Remove historical permissive policies so public visibility is explicit and
-- archived catalog entries never leak back into the active library.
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

revoke all on table public.lessons from public, anon, authenticated;
revoke select (owner_user_id) on public.lessons from public, anon, authenticated;
grant select (id, subject, chapter, title, lesson_type, teacher, video_url, duration, created_at)
  on public.lessons to anon, authenticated;
create policy "Public lesson catalog is readable" on public.lessons
  for select to anon, authenticated using (archived_at is null);

-- Lesson creation, editing, archiving, and chapter management are intentionally
-- enabled only after the following migration installs server-side ownership RPCs.

commit;
