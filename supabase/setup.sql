-- Shared, anonymous answer statistics for the Step 1 study app.
-- Paste this whole file into the Supabase SQL Editor and press Run. Running it again is safe.
--
-- What is stored: a random browser ID (not linked to any person), the question ID,
-- the choice picked, whether it was right, and the time. Only each person's FIRST answer
-- to each question is kept. No names, emails, IP addresses or accounts.
--
-- The public key in the app can only do two things: add answers through submit_answers()
-- and read per-question totals through question_stats(). It cannot read the answers table.

create table if not exists public.answers (
  anon_id    uuid        not null,
  qid        text        not null check (char_length(qid) between 1 and 80),
  choice     smallint    not null check (choice between 0 and 9),
  correct    boolean     not null,
  created_at timestamptz not null default now(),
  primary key (anon_id, qid)
);

alter table public.answers enable row level security;
-- No policies on purpose: nobody can read or change the table directly through the API.
revoke all on public.answers from anon, authenticated;

-- Add a batch of answers. Repeats of the same person and question are ignored.
create or replace function public.submit_answers(rows jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if jsonb_typeof(rows) <> 'array' or jsonb_array_length(rows) > 200 then
    raise exception 'rows must be an array of at most 200 answers';
  end if;
  insert into public.answers (anon_id, qid, choice, correct)
  select (r->>'anon_id')::uuid, r->>'qid', (r->>'choice')::smallint, (r->>'correct')::boolean
  from jsonb_array_elements(rows) as r
  on conflict (anon_id, qid) do nothing;
end;
$$;

-- Totals for every question: {"cv1": {"n": 40, "ok": 25, "c": {"0": 25, "3": 10, "5": 5}}, ...}
create or replace function public.question_stats()
returns json
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(json_object_agg(qid, json_build_object('n', n, 'ok', ok, 'c', c)), '{}'::json)
  from (
    select qid, sum(k)::int as n, sum(r)::int as ok, json_object_agg(choice, k) as c
    from (
      select qid, choice, count(*) as k, count(*) filter (where correct) as r
      from public.answers
      group by qid, choice
    ) per_choice
    group by qid
  ) per_question;
$$;

revoke all on function public.submit_answers(jsonb) from public;
revoke all on function public.question_stats() from public;
grant execute on function public.submit_answers(jsonb) to anon, authenticated;
grant execute on function public.question_stats() to anon, authenticated;
