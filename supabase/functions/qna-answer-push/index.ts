// Deploy with Supabase Edge Functions. Only committee-authenticated users can
// request delivery. No question text or answer is sent to push providers.
import { createClient } from 'npm:@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const safeEndpoint = (endpoint: string) => {
  try {
    const url = new URL(endpoint);
    const host = url.hostname.toLowerCase();
    return url.protocol === 'https:' && !url.username && !url.password && !url.port &&
      (host === 'fcm.googleapis.com' || host === 'updates.push.services.mozilla.com' || host === 'web.push.apple.com' || /^[a-z0-9-]+\.push\.apple\.com$/.test(host));
  } catch { return false; }
};

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const url = Deno.env.get('SUPABASE_URL');
  const anon = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const publicKey = Deno.env.get('VAPID_PUBLIC_KEY');
  const privateKey = Deno.env.get('VAPID_PRIVATE_KEY');
  const subject = Deno.env.get('VAPID_SUBJECT');
  if (!url || !anon || !serviceKey || !publicKey || !privateKey || !subject) return json({ error: 'Push service is not configured' }, 503);
  const auth = req.headers.get('Authorization') || '';
  const token = auth.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return json({ error: 'Authentication required' }, 401);
  const userClient = createClient(url, anon, { auth: { persistSession: false } });
  const { data: user, error: authError } = await userClient.auth.getUser(token);
  // Like the existing admin RLS, this assumes public sign-ups are disabled and
  // every authenticated account is a committee account.
  if (authError || !user.user || user.user.is_anonymous) return json({ error: 'Committee authentication required' }, 403);
  let questionId: unknown;
  try { questionId = (await req.json()).questionId; } catch { return json({ error: 'Invalid request' }, 400); }
  if (typeof questionId !== 'string' || !/^[0-9a-f-]{36}$/i.test(questionId)) return json({ error: 'Invalid question' }, 400);
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
  const { data: question, error: questionError } = await admin.from('qna_questions').select('id, answer').eq('id', questionId).maybeSingle();
  if (questionError) return json({ error: 'Could not verify answer' }, 500);
  if (!question?.answer?.trim()) return json({ error: 'Question has no answer' }, 400);
  const { data: subscriptions, error } = await admin.from('qna_push_subscriptions').select('endpoint, p256dh, auth_key').eq('question_id', questionId);
  if (error) return json({ error: 'Could not load subscriptions' }, 500);
  webpush.setVapidDetails(subject, publicKey, privateKey);
  let failed = 0;
  await Promise.all((subscriptions ?? []).map(async sub => {
    if (!safeEndpoint(sub.endpoint)) { failed++; return; }
    try {
      await webpush.sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth_key } }, '', { TTL: 86400 });
    } catch (err) {
      const status = (err as { statusCode?: number }).statusCode;
      if (status === 404 || status === 410) await admin.from('qna_push_subscriptions').delete().eq('question_id', questionId).eq('endpoint', sub.endpoint);
      else failed++;
    }
  }));
  return failed ? json({ error: 'Some notifications could not be delivered', failed }, 502) : json({ ok: true });
});
