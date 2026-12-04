-- Run in the Supabase SQL Editor before relying on private Q&A replies.
-- Existing questions have no private token and cannot be retroactively verified.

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
