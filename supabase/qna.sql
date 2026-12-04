-- ============================================================
-- CDCC FEST — Q&A BOARD schema
-- Run this ONCE in your Supabase project:
--   SQL Editor → New query → paste this whole file → Run
-- Safe to re-run: every statement is idempotent.
--
-- What it creates
--   • qna_questions — the public board (question, answer, status, pin)
--   • Row Level Security:
--       anon          → may ask a question (always pending, unanswered)
--       anon          → may read ONLY answered questions
--       authenticated → may read everything, answer, pin, hide, delete
--   • Realtime, so the admin inbox updates the moment a raven arrives
--
-- No visitor accounts and no contact details: questions are asked with
-- just the question (and an optional display name).
--
-- IMPORTANT: "authenticated" means a committee account, so make sure
-- public sign-ups are disabled in Supabase:
--   Authentication → Sign In / Providers → Email
--   → turn OFF "Allow new users to sign up"
-- Committee accounts are created manually (Authentication → Users).
-- ============================================================

-- ---------- 1. QUESTIONS ------------------------------------
create table if not exists public.qna_questions (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  question         text not null,
  asker_name       text,
  status           text not null default 'pending',
  answer           text,
  answered_at      timestamptz,
  answered_by      uuid references auth.users (id) on delete set null,
  answered_by_name text,
  is_pinned        boolean not null default false,
  constraint qna_question_length check (char_length(btrim(question)) between 10 and 1200),
  constraint qna_asker_name_length check (asker_name is null or char_length(btrim(asker_name)) <= 80),
  constraint qna_answer_length check (answer is null or char_length(answer) <= 6000),
  constraint qna_answered_by_name_length check (answered_by_name is null or char_length(btrim(answered_by_name)) <= 80),
  constraint qna_status_values check (status in ('pending', 'answered', 'hidden')),
  constraint qna_answered_has_answer check (
    status <> 'answered' or (answer is not null and char_length(btrim(answer)) > 1)
  )
);

create index if not exists qna_questions_status_idx
  on public.qna_questions (status, is_pinned desc, answered_at desc);
create index if not exists qna_questions_created_idx
  on public.qna_questions (created_at desc);

alter table public.qna_questions enable row level security;

-- Visitors may read published answers only.
drop policy if exists "Public can read answered questions" on public.qna_questions;
create policy "Public can read answered questions"
  on public.qna_questions for select
  to anon
  using (status = 'answered');

-- Visitors may ask, but only as unanswered + unpinned + pending.
drop policy if exists "Visitors can ask a question" on public.qna_questions;
create policy "Visitors can ask a question"
  on public.qna_questions for insert
  to anon
  with check (
    status = 'pending'
    and answer is null
    and answered_at is null
    and answered_by is null
    and is_pinned = false
  );

-- Committee accounts get the full inbox.
drop policy if exists "Committee can read all questions" on public.qna_questions;
create policy "Committee can read all questions"
  on public.qna_questions for select
  to authenticated
  using (true);

drop policy if exists "Committee can answer questions" on public.qna_questions;
create policy "Committee can answer questions"
  on public.qna_questions for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Committee can delete questions" on public.qna_questions;
create policy "Committee can delete questions"
  on public.qna_questions for delete
  to authenticated
  using (true);

-- ---------- 2. GRANTS ---------------------------------------
-- Supabase normally grants these automatically; listing them keeps the
-- board working on projects with tightened default privileges.
grant select, insert on public.qna_questions to anon;
grant select, insert, update, delete on public.qna_questions to authenticated;

-- ---------- 3. REALTIME -------------------------------------
-- New ravens appear in the admin inbox without a refresh.
do $$
begin
  alter publication supabase_realtime add table public.qna_questions;
exception
  when duplicate_object then null;
  when undefined_object then null;
end $$;

-- Older projects created with a previous version may still have a
-- public.qna_contacts table. It is no longer used by the app; drop it if
-- you want to tidy up:
--   drop table if exists public.qna_contacts;

-- ============================================================
-- DONE. Open /admin → Q&A Inbox. The public page lives at /qna.
-- ============================================================

-- Private replies: a random secret stays on the asker's device; only its hash
-- is stored. Run this migration before deploying the new question form.
create extension if not exists pgcrypto with schema extensions;
alter table public.qna_questions add column if not exists private_token_hash text;
create or replace function public.qna_get_own_answer(question_id uuid, access_token text)
returns table (id uuid, created_at timestamptz, question text, asker_name text, answer text, answered_at timestamptz, answered_by_name text, is_pinned boolean)
language sql security definer set search_path = public, extensions, pg_temp
as $$
  select q.id, q.created_at, q.question, q.asker_name, q.answer, q.answered_at, q.answered_by_name, q.is_pinned
  from public.qna_questions q
  where q.id = question_id and q.private_token_hash is not null
    and q.private_token_hash = encode(digest(access_token, 'sha256'), 'hex')
    and q.answer is not null and length(btrim(q.answer)) > 0;
$$;
revoke all on function public.qna_get_own_answer(uuid, text) from public;
grant execute on function public.qna_get_own_answer(uuid, text) to anon, authenticated;
