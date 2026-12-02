-- ============================================================
-- CDCC FEST — Admin Console schema
-- Run this ONCE in your Supabase project:  SQL Editor → New query → paste → Run
-- Safe to re-run: every statement is idempotent.
-- ============================================================

-- ---------- 1. THE CONTENT DOCUMENT --------------------------
-- One single row ('published') holds the entire site content as JSONB.
create table if not exists public.site_content (
  id          text primary key default 'published',
  content     jsonb not null,
  updated_at  timestamptz not null default now(),
  updated_by  uuid references auth.users (id) on delete set null
);

alter table public.site_content enable row level security;

-- Anyone (even logged-out visitors) may READ the published content.
drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content for select
  using (true);

-- Only signed-in committee accounts may create/replace/delete it.
drop policy if exists "Committee can insert site content" on public.site_content;
create policy "Committee can insert site content"
  on public.site_content for insert
  to authenticated
  with check (true);

drop policy if exists "Committee can update site content" on public.site_content;
create policy "Committee can update site content"
  on public.site_content for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Committee can delete site content" on public.site_content;
create policy "Committee can delete site content"
  on public.site_content for delete
  to authenticated
  using (true);

-- ---------- 2. IMAGE STORAGE ---------------------------------
-- Public bucket for crests, portraits and photos uploaded in the console.
insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can view site images" on storage.objects;
create policy "Public can view site images"
  on storage.objects for select
  using (bucket_id = 'site-images');

drop policy if exists "Committee can upload site images" on storage.objects;
create policy "Committee can upload site images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'site-images');

drop policy if exists "Committee can update site images" on storage.objects;
create policy "Committee can update site images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'site-images')
  with check (bucket_id = 'site-images');

drop policy if exists "Committee can delete site images" on storage.objects;
create policy "Committee can delete site images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'site-images');

-- ---------- 3. REALTIME (optional) ---------------------------
-- Lets open tabs refresh instantly when a committee member publishes.
do $$
begin
  alter publication supabase_realtime add table public.site_content;
exception
  when duplicate_object then null;
  when undefined_object then null; -- publication may not exist on older projects
end $$;

-- ---------- 4. COMMITTEE ACCOUNTS ----------------------------
-- No SQL needed for accounts: in the Supabase dashboard go to
-- Authentication → Users → Add user → "Create new user", enter an email and
-- a password, and tick "Auto Confirm User". Repeat for each committee member.
-- Hand each person their email + password. Anyone with a login can edit and
-- publish the whole site, so only add trusted committee members.

-- ---------- 5. Q&A BOARD -------------------------------------
-- The public Q&A service has its own file: run supabase/qna.sql too.
-- It creates qna_questions (public board) + qna_contacts (private emails),
-- with policies that let visitors ask and read answered questions only,
-- while signed-in committee accounts answer from /admin → Q&A Inbox.
