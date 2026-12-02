-- ============================================================
-- CDCC FEST — Q&A BOARD schema
-- Run this ONCE in your Supabase project:
--   SQL Editor → New query → paste this whole file → Run
-- Safe to re-run: every statement is idempotent.
--
-- What it creates
--   • qna_questions — the public board (question, answer, status, pin)
--   • qna_contacts  — the asker's optional email, private side table
--   • Row Level Security:
--       anon          → may ask a question (always pending, unanswered)
--       anon          → may read ONLY answered questions
--       authenticated → may read everything, answer, pin, hide, delete
--   • Realtime, so the admin inbox updates the moment a raven arrives
--
-- The email never leaks: it lives in qna_contacts, which has NO public
-- read policy, and the public board query never touches that table.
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
  category         text not null default 'General',
  asker_name       text,
  status           text not null default 'pending',
  answer           text,
  answered_at      timestamptz,
  answered_by      uuid references auth.users (id) on delete set null,
  answered_by_name text,
  is_pinned        boolean not null default false,
  constraint qna_question_length check (char_length(btrim(question)) between 10 and 1200),
  constraint qna_category_length check (char_length(btrim(category)) between 1 and 60),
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

-- ---------- 2. PRIVATE CONTACT DETAILS ----------------------
create table if not exists public.qna_contacts (
  question_id        uuid primary key references public.qna_questions (id) on delete cascade,
  created_at         timestamptz not null default now(),
  email              text,
  notify_when_answered boolean not null default true,
  -- set by the qna-notify Edge Function after a "your question was answered" email goes out
  notified_at        timestamptz,
  constraint qna_email_length check (email is null or char_length(btrim(email)) <= 200)
);

-- Running qna.sql again upgrades projects created before automatic emails existed.
alter table public.qna_contacts add column if not exists notified_at timestamptz;

alter table public.qna_contacts enable row level security;

-- A visitor may leave contact details for their own newly created question.
drop policy if exists "Visitors can leave contact details" on public.qna_contacts;
create policy "Visitors can leave contact details"
  on public.qna_contacts for insert
  to anon
  with check (notified_at is null);

-- Only the committee can read / update / remove contact details.
drop policy if exists "Committee can read contact details" on public.qna_contacts;
create policy "Committee can read contact details"
  on public.qna_contacts for select
  to authenticated
  using (true);

drop policy if exists "Committee can update contact details" on public.qna_contacts;
create policy "Committee can update contact details"
  on public.qna_contacts for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Committee can delete contact details" on public.qna_contacts;
create policy "Committee can delete contact details"
  on public.qna_contacts for delete
  to authenticated
  using (true);

-- ---------- 3. GRANTS ---------------------------------------
-- Supabase normally grants these automatically; listing them keeps the
-- board working on projects with tightened default privileges.
grant select, insert on public.qna_questions to anon;
grant select, insert on public.qna_contacts to anon;
grant select, insert, update, delete on public.qna_questions to authenticated;
grant select, insert, update, delete on public.qna_contacts to authenticated;

-- ---------- 4. REALTIME -------------------------------------
-- New ravens appear in the admin inbox without a refresh.
do $$
begin
  alter publication supabase_realtime add table public.qna_questions;
exception
  when duplicate_object then null;
  when undefined_object then null;
end $$;

-- ============================================================
-- DONE. Open /admin → Q&A Inbox. The public page lives at /qna.
-- ============================================================
