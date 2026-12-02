/**
 * Q&A — "your question was answered" email
 * ----------------------------------------
 * Called by the Admin Console right after an organiser publishes an answer.
 * Looks up the asker's private email, sends a branded email through Resend,
 * and stamps qna_contacts.notified_at so the same answer is never emailed
 * twice (unless an organiser explicitly asks to resend).
 *
 * Deploy (one time):
 *   supabase functions deploy qna-notify
 *   supabase secrets set \
 *     RESEND_API_KEY=re_xxxxxxxx \
 *     QNA_FROM_EMAIL="Carnaval Q&A <qna@carnavaldacc.site>" \
 *     QNA_REPLY_TO="carnavaldactgclg@gmail.com" \
 *     QNA_SITE_URL="https://carnavaldacc.site"
 *
 * RESEND_API_KEY is the only required secret. Without any secrets the
 * function returns { sent:false, reason:"not-configured" } and the admin
 * console falls back to its manual “Email answer” button — nothing breaks.
 *
 * Only signed-in committee accounts may invoke it (Supabase verifies the JWT
 * before the function runs, and the user is checked again below).
 */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  if (!supabaseUrl || !serviceKey || !anonKey) {
    return json({ error: 'Supabase function environment is incomplete.' }, 500);
  }

  // Committee-only: the caller must be a signed-in account.
  const authHeader = req.headers.get('Authorization') ?? '';
  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false },
  });
  const {
    data: { user },
  } = await userClient.auth.getUser();
  if (!user) return json({ error: 'Sign in to the admin console first.' }, 401);

  let payload: { questionId?: string; resend?: boolean };
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'Invalid JSON body.' }, 400);
  }
  const questionId = payload.questionId?.trim();
  if (!questionId) return json({ error: 'questionId is required.' }, 400);

  const admin = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false },
  });

  const { data: question, error: questionError } = await admin
    .from('qna_questions')
    .select('id, question, category, answer, status, answered_by_name')
    .eq('id', questionId)
    .maybeSingle();
  if (questionError) {
    console.error('[qna-notify] question lookup failed', questionError);
    return json({ error: 'Could not load the question.' }, 500);
  }
  if (!question) return json({ sent: false, reason: 'not-found' }, 404);
  if (question.status !== 'answered' || !question.answer?.trim()) {
    return json({ sent: false, reason: 'not-answered' });
  }

  const { data: contact, error: contactError } = await admin
    .from('qna_contacts')
    .select('email, notify_when_answered, notified_at')
    .eq('question_id', questionId)
    .maybeSingle();
  if (contactError) {
    console.error('[qna-notify] contact lookup failed', contactError);
    return json({ error: 'Could not load the contact details.' }, 500);
  }
  if (!contact?.email) return json({ sent: false, reason: 'no-email' });
  if (contact.notify_when_answered === false) return json({ sent: false, reason: 'opted-out' });
  if (contact.notified_at && !payload.resend) {
    return json({ sent: false, reason: 'already-sent' });
  }

  const apiKey = Deno.env.get('RESEND_API_KEY');
  const from = Deno.env.get('QNA_FROM_EMAIL');
  if (!apiKey || !from) {
    return json({ sent: false, reason: 'not-configured' });
  }

  const siteUrl = (Deno.env.get('QNA_SITE_URL') ?? 'https://carnavaldacc.site').replace(/\/+$/, '');
  const replyTo = Deno.env.get('QNA_REPLY_TO');
  const boardUrl = `${siteUrl}/qna`;
  const organiser = question.answered_by_name || 'Core Organising Committee';
  const subject = 'Your question to Carnaval da Chittagong College was answered';

  const safeQuestion = escapeHtml(question.question);
  const safeAnswer = escapeHtml(question.answer).replace(/\n/g, '<br />');
  const safeOrganiser = escapeHtml(organiser);
  const safeCategory = escapeHtml(question.category ?? 'General');

  const html = `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
  <body style="margin:0;padding:0;background:#020a0b;color:#c9d2d2;font-family:Georgia,'Times New Roman',serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#020a0b;padding:28px 14px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;border:1px solid #2f5557;background:#061a1c;">
          <tr><td style="padding:28px 28px 18px;text-align:center;border-bottom:1px solid #2f5557;">
            <p style="margin:0 0 6px;font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.3em;text-transform:uppercase;color:#8ce8f2;">Carnaval da Chittagong College</p>
            <h1 style="margin:0;font-size:24px;line-height:1.25;color:#d8ded9;font-weight:700;">The Council has answered</h1>
            <p style="margin:8px 0 0;font-size:12px;color:#9e9f9f;">${safeCategory} · ${safeOrganiser}</p>
          </td></tr>
          <tr><td style="padding:24px 28px 8px;">
            <p style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:#7f8a8a;">Your question</p>
            <p style="margin:0;padding:14px 16px;border-left:2px solid #2f5557;background:#020a0b;color:#c9d2d2;font-size:15px;line-height:1.6;">${safeQuestion}</p>
          </td></tr>
          <tr><td style="padding:16px 28px 8px;">
            <p style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:#7f8a8a;">The answer</p>
            <p style="margin:0;padding:16px;border-left:2px solid #9e9f9f;background:#0b282a;color:#e7e3d8;font-size:15px;line-height:1.65;">${safeAnswer}</p>
            <p style="margin:10px 0 0;font-size:12px;color:#9e9f9f;">— ${safeOrganiser}, Carnaval da Chittagong College</p>
          </td></tr>
          <tr><td align="center" style="padding:22px 28px 30px;">
            <a href="${boardUrl}" style="display:inline-block;padding:12px 22px;border:1px solid #9e9f9f;background:#17686e;color:#ffffff;text-decoration:none;font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;">Read it on the Q&amp;A board</a>
            <p style="margin:16px 0 0;font-size:11px;line-height:1.6;color:#7f8a8a;">You received this because you left this address when asking a question at ${siteUrl}/qna. No account is needed to read the board.</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;

  const text = [
    'The Council has answered your question.',
    '',
    `Category: ${question.category ?? 'General'}`,
    `Your question: ${question.question}`,
    '',
    `Answer from ${organiser}:`,
    question.answer,
    '',
    `Read it on the Q&A board: ${boardUrl}`,
    '',
    `You received this because you left this address when asking a question at ${boardUrl}.`,
  ].join('\n');

  const emailBody: Record<string, unknown> = {
    from,
    to: [contact.email],
    subject,
    html,
    text,
  };
  if (replyTo) emailBody.reply_to = replyTo;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(emailBody),
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error('[qna-notify] Resend rejected the email', response.status, detail);
    return json(
      {
        sent: false,
        reason: 'error',
        status: response.status,
        message:
          response.status === 401 || response.status === 403
            ? 'The Resend API key was rejected. Check RESEND_API_KEY.'
            : 'The email provider rejected the message. Check the from address/domain.',
      },
      502
    );
  }

  const { error: updateError } = await admin
    .from('qna_contacts')
    .update({ notified_at: new Date().toISOString() })
    .eq('question_id', questionId);
  if (updateError) {
    // The email went out; only the duplicate-send marker failed.
    console.warn('[qna-notify] could not stamp notified_at', updateError);
  }

  return json({ sent: true });
});
