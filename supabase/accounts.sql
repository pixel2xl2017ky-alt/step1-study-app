-- User accounts for the Step 1 study app: each signed-in person's own answers and progress.
-- Paste this whole file into the Supabase SQL Editor and press Run. Running it again is safe.
-- Run supabase/setup.sql first if you haven't (it's the shared anonymous statistics).
--
-- Sign-in itself uses Supabase Auth (email and password). This file only adds two tables
-- that each person can read and write for THEMSELVES only (row level security):
--   user_attempts: every question someone answers while signed in, for their stats dashboard
--   user_progress: their flashcard reviews, marks, notes and exam date, so these follow them
--                  between devices
-- Nobody can read another person's rows through the app's public key.

create table if not exists public.user_attempts (
  user_id  uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  sid      text        not null check (char_length(sid) between 1 and 40),   -- study session (one block or one exam)
  qid      text        not null check (char_length(qid) between 1 and 80),
  sys      text        not null default '' check (char_length(sys) <= 60),   -- category (organ system)
  bank     text        not null default '' check (char_length(bank) <= 20),  -- 'own' or 'mm'
  mode     text        not null default '' check (char_length(mode) <= 20),  -- tutor, timed, exam, earlier
  choice   smallint    check (choice between 0 and 9),
  correct  boolean     not null,
  at       timestamptz not null default now(),                               -- when it was answered (device clock)
  saved_at timestamptz not null default now(),                               -- when it reached the server
  primary key (user_id, sid, qid)
);
create index if not exists user_attempts_saved on public.user_attempts (user_id, saved_at);

alter table public.user_attempts enable row level security;
drop policy if exists "own attempts: read"   on public.user_attempts;
drop policy if exists "own attempts: add"    on public.user_attempts;
drop policy if exists "own attempts: delete" on public.user_attempts;
create policy "own attempts: read"   on public.user_attempts for select to authenticated using (user_id = (select auth.uid()));
create policy "own attempts: add"    on public.user_attempts for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own attempts: delete" on public.user_attempts for delete to authenticated using (user_id = (select auth.uid()));
revoke all on public.user_attempts from anon, authenticated;
grant select, insert, delete on public.user_attempts to authenticated;

create table if not exists public.user_progress (
  user_id    uuid        primary key default auth.uid() references auth.users(id) on delete cascade,
  data       jsonb       not null default '{}'::jsonb check (pg_column_size(data) < 2000000),
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;
drop policy if exists "own progress" on public.user_progress;
create policy "own progress" on public.user_progress for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on public.user_progress from anon, authenticated;
grant select, insert, update, delete on public.user_progress to authenticated;

-- Lets a signed-in person delete their own account and everything in it.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
