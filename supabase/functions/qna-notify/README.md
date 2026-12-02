# `qna-notify` — “your question was answered” email

Sends the asker a branded email when an organiser publishes an answer on `/qna`.

- Reads the private address from `qna_contacts` with the service-role key.
- Sends through [Resend](https://resend.com) (`RESEND_API_KEY`).
- Stamps `qna_contacts.notified_at` so the same answer is never emailed twice.
- Only signed-in committee accounts can invoke it.
- If the function or secrets are missing, the admin console simply falls back to its
  manual **Email answer** button — publishing an answer never fails because of email.

## Deploy

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF

# deploy the function (JWT verification stays ON — committee accounts only)
supabase functions deploy qna-notify

# configuration
supabase secrets set \
  RESEND_API_KEY=re_your_api_key \
  QNA_FROM_EMAIL="Carnaval Q&A <qna@carnavaldacc.site>" \
  QNA_REPLY_TO="carnavaldactgclg@gmail.com" \
  QNA_SITE_URL="https://carnavaldacc.site"
```

`RESEND_API_KEY` is the only required value at send time. `QNA_FROM_EMAIL` defaults to
nothing, and the function reports `not-configured` until both the key and the from
address are set. The from address must belong to a domain verified in Resend.

## Test

1. Run `supabase functions logs qna-notify --tail` in a terminal.
2. Ask a question on `/qna` with an email you control.
3. Answer it from **Admin → Q&A Inbox → Answer & publish**.
4. The card toast should say “The asker has been emailed.” Check the inbox.

## Payload

```json
{ "questionId": "uuid", "resend": false }
```

Responses:

| Response | Meaning |
| --- | --- |
| `{ "sent": true }` | Email delivered to Resend |
| `{ "sent": false, "reason": "no-email" }` | Visitor did not leave an address |
| `{ "sent": false, "reason": "not-answered" }` | No published answer yet |
| `{ "sent": false, "reason": "already-sent" }` | Already emailed (`resend: true` forces a resend) |
| `{ "sent": false, "reason": "not-configured" }` | Missing `RESEND_API_KEY` / `QNA_FROM_EMAIL` |
| `{ "sent": false, "reason": "opted-out" }` | `notify_when_answered` is false |
| `{ "sent": false, "reason": "error", "message": "..." }` | Provider rejected the message |

## Using another provider

Replace the `fetch('https://api.resend.com/emails', …)` call with your provider's API
and swap the secret names. Everything else (lookup, duplicate protection, auth) stays.
