-- Run qna-private-replies.sql first. Subscriptions are private, and attaching
-- one requires the random per-question secret stored on the asker's device.
create table if not exists public.qna_push_subscriptions (
  question_id uuid not null references public.qna_questions(id) on delete cascade,
  endpoint text not null,
  p256dh text not null,
  auth_key text not null,
  created_at timestamptz not null default now(),
  primary key (question_id, endpoint),
  constraint qna_push_endpoint_length check (length(endpoint) <= 2048),
  constraint qna_push_key_length check (length(p256dh) <= 256 and length(auth_key) <= 256)
);
alter table public.qna_push_subscriptions enable row level security;
revoke all on public.qna_push_subscriptions from anon, authenticated;

create or replace function public.qna_subscribe_push(question_id uuid, access_token text, push_endpoint text, push_p256dh text, push_auth text)
returns void language plpgsql security definer set search_path = public, extensions, pg_temp as $$
begin
  if access_token is null or length(access_token) <> 64 or
     not exists (select 1 from public.qna_questions q where q.id = question_id
       and q.private_token_hash = encode(digest(access_token, 'sha256'), 'hex')) then
    raise exception 'Invalid question access token';
  end if;
  -- Never let a client cause the sender to contact arbitrary hosts.
  if push_endpoint is null or push_endpoint !~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.push\.apple\.com|web\.push\.apple\.com)/' or
     push_p256dh is null or push_auth is null or length(push_p256dh) < 40 or length(push_auth) < 10 then
    raise exception 'Invalid push subscription';
  end if;
  insert into public.qna_push_subscriptions(question_id, endpoint, p256dh, auth_key)
  values (question_id, push_endpoint, push_p256dh, push_auth)
  on conflict on constraint qna_push_subscriptions_pkey do update set p256dh = excluded.p256dh, auth_key = excluded.auth_key;
end $$;
revoke all on function public.qna_subscribe_push(uuid,text,text,text,text) from public;
grant execute on function public.qna_subscribe_push(uuid,text,text,text,text) to anon, authenticated;

create or replace function public.qna_unsubscribe_push(question_id uuid, access_token text, push_endpoint text)
returns void language plpgsql security definer set search_path = public, extensions, pg_temp as $$
begin
  if access_token is null or length(access_token) <> 64 or
     not exists (select 1 from public.qna_questions q where q.id = question_id
       and q.private_token_hash = encode(digest(access_token, 'sha256'), 'hex')) then
    raise exception 'Invalid question access token';
  end if;
  delete from public.qna_push_subscriptions s where s.question_id = qna_unsubscribe_push.question_id and s.endpoint = push_endpoint;
end $$;
revoke all on function public.qna_unsubscribe_push(uuid,text,text) from public;
grant execute on function public.qna_unsubscribe_push(uuid,text,text) to anon, authenticated;
