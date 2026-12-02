import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Inbox,
  Loader2,
  Mail,
  MessageCircleQuestion,
  Pin,
  PinOff,
  RefreshCw,
  Search,
  Send,
  Trash2,
  User,
} from 'lucide-react';
import {
  deleteQuestion,
  fetchAllQna,
  formatQnaDate,
  notifyAsker,
  publishAnswer,
  setPinned,
  setQuestionStatus,
  subscribeQna,
  type AdminQnaItem,
} from '../../lib/qna';
import { isSupabaseConfigured } from '../../lib/supabase';
import { Area, Card, Field, SectionHeader, StringList, Text } from '../fields';
import type { SectionProps } from '../types';

type InboxTab = 'pending' | 'answered' | 'hidden';

const SIGNATURE_KEY = 'cdcc_qna_signature';

const fieldClass =
  'w-full rounded-lg border border-iron bg-ink px-3 py-2 text-sm text-bone placeholder-ash outline-none transition-colors focus:border-crimson-2 focus:ring-1 focus:ring-crimson-2';

const TABS: { key: InboxTab; label: string; hint: string }[] = [
  { key: 'pending', label: 'Needs an answer', hint: 'Questions waiting for the Council' },
  { key: 'answered', label: 'Published', hint: 'Answers live on the public board' },
  { key: 'hidden', label: 'Hidden', hint: 'Kept private — spam, duplicates or sensitive questions' },
];

export default function QnASection({ draft, patch }: SectionProps) {
  const qna = draft.qna;
  const enabled = Boolean(qna.enabled);

  const boardUrl = `${(draft.seo?.defaults?.siteUrl || 'https://carnavaldacc.site').replace(/\/+$/, '')}/qna`;
  const [items, setItems] = useState<AdminQnaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [tab, setTab] = useState<InboxTab>('pending');
  const [query, setQuery] = useState('');
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [signature, setSignature] = useState(() => {
    try {
      return localStorage.getItem(SIGNATURE_KEY) || 'Core Organising Committee';
    } catch {
      return 'Core Organising Committee';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SIGNATURE_KEY, signature);
    } catch {
      /* ignore */
    }
  }, [signature]);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await fetchAllQna();
    setItems(result.data ?? []);
    if (!result.ok) setError(result.error ?? 'Could not load the inbox.');
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Live updates while the inbox is open (another organiser may answer too).
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    return subscribeQna(() => {
      void refresh();
    });
  }, [refresh]);

  const counts = useMemo(
    () => ({
      pending: items.filter((q) => q.status === 'pending').length,
      answered: items.filter((q) => q.status === 'answered').length,
      hidden: items.filter((q) => q.status === 'hidden').length,
    }),
    [items]
  );

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return items
      .filter((q) => q.status === tab)
      .filter((q) => {
        if (!term) return true;
        return (
          q.question.toLowerCase().includes(term) ||
          (q.answer ?? '').toLowerCase().includes(term) ||
          q.category.toLowerCase().includes(term) ||
          (q.asker_name ?? '').toLowerCase().includes(term) ||
          (q.asker_email ?? '').toLowerCase().includes(term)
        );
      });
  }, [items, tab, query]);

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice((current) => (current === message ? null : current)), 4000);
  };

  const handlePublish = async (item: AdminQnaItem) => {
    const answer = (drafts[item.id] ?? item.answer ?? '').trim();
    if (answer.length < 2) {
      setError('Write an answer first.');
      return;
    }
    setBusyId(item.id);
    setError(null);
    const result = await publishAnswer(item.id, {
      answer,
      answeredByName: signature,
      pin: item.is_pinned,
    });
    if (!result.ok) {
      setBusyId(null);
      setError(result.error ?? 'Could not publish the answer.');
      return;
    }
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });

    // If the visitor left an email, try the optional automatic notification.
    let emailNote = '';
    if (item.asker_email) {
      const notified = await notifyAsker(item.id);
      if (notified.ok && notified.data?.sent) {
        emailNote = ' The asker has been emailed.';
      } else if (notified.ok && notified.data?.reason === 'already-sent') {
        emailNote = ' The asker was already emailed about this answer.';
      } else if (notified.ok && notified.data?.reason === 'not-configured') {
        emailNote = ' Automatic email is not configured — use “Email answer” to notify them.';
      } else {
        emailNote = ' Email was not sent — use “Email answer” to reply manually.';
      }
    }

    setBusyId(null);
    flash(
      (item.status === 'answered'
        ? 'Answer updated — the board is live.'
        : 'Answer published to the Q&A board.') + emailNote
    );
    await refresh();
    if (item.status !== 'answered') setTab('answered');
  };

  const handleNotify = async (item: AdminQnaItem) => {
    setBusyId(item.id);
    setError(null);
    const result = await notifyAsker(item.id);
    setBusyId(null);
    if (!result.ok) {
      setError(result.error ?? 'Could not send the email.');
      return;
    }
    const outcome = result.data;
    if (outcome?.sent) {
      flash('Email sent to the asker.');
    } else if (outcome?.reason === 'already-sent') {
      flash('That asker was already emailed about this answer. Use “Email answer” to reply again manually.');
    } else if (outcome?.reason === 'not-configured') {
      setError(
        'Automatic email is not set up yet. See ADMIN_GUIDE → “Automatic answered emails”, or use “Email answer”.'
      );
    } else if (outcome?.reason === 'no-email') {
      setError('This visitor did not leave an email address.');
    } else if (outcome?.reason === 'not-answered') {
      setError('Publish the answer first, then notify the asker.');
    } else {
      flash('No email was sent.');
    }
  };

  const handleStatus = async (item: AdminQnaItem, status: 'pending' | 'answered' | 'hidden') => {
    setBusyId(item.id);
    const result = await setQuestionStatus(item.id, status);
    setBusyId(null);
    if (!result.ok) {
      setError(result.error ?? 'Could not update the question.');
      return;
    }
    flash(
      status === 'hidden'
        ? 'Question hidden from visitors.'
        : status === 'pending'
        ? 'Question moved back to the inbox.'
        : 'Question restored to the public board.'
    );
    await refresh();
  };

  const handlePin = async (item: AdminQnaItem) => {
    setBusyId(item.id);
    const result = await setPinned(item.id, !item.is_pinned);
    setBusyId(null);
    if (!result.ok) {
      setError(result.error ?? 'Could not pin the question.');
      return;
    }
    await refresh();
  };

  const handleDelete = async (item: AdminQnaItem) => {
    const ok = window.confirm(
      'Delete this question permanently? This also removes its answer and the asker’s contact details. This cannot be undone.'
    );
    if (!ok) return;
    setBusyId(item.id);
    const result = await deleteQuestion(item.id);
    setBusyId(null);
    if (!result.ok) {
      setError(result.error ?? 'Could not delete the question.');
      return;
    }
    flash('Question deleted.');
    await refresh();
  };

  return (
    <div>
      <SectionHeader
        title="Q&A Inbox"
        blurb="Questions visitors send from the Q&A page. Answer them here and the answer is published on the public board immediately — no rebuild, no Save & Publish needed."
      />

      {/* ---------------- master switch ---------------- */}
      <div className="mb-6 rounded-xl border border-gold/30 bg-gradient-to-br from-ink-2 via-ink-2 to-crimson/15 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-cinzel text-[15px] font-bold text-gold-2">Q&amp;A Service</h3>
            <p className="mt-1 max-w-xl text-[12px] leading-snug text-bone-dim">
              Turn the whole service on or off. When off, the Q&amp;A link disappears from the navbar,
              menu and footer, and the page shows a closed notice instead of the ask form.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                enabled
                  ? 'border-[#5bc9d6]/55 bg-[#17686e]/25 text-[#8ce8f2]'
                  : 'border-[#d4a459]/55 bg-[#4a2b10]/45 text-[#f4da9c]'
              }`}
            >
              {enabled ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
              {enabled ? 'Service On' : 'Service Off'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              onClick={() => patch((d) => { d.qna.enabled = !d.qna.enabled; })}
              className={`relative inline-flex h-8 w-16 items-center rounded-full border transition-colors ${
                enabled ? 'border-[#5bc9d6]/60 bg-[#17686e]/60' : 'border-iron bg-ink'
              }`}
              title={enabled ? 'Turn the Q&A service off' : 'Turn the Q&A service on'}
            >
              <span
                className={`absolute left-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gold-2 text-ink transition-transform duration-300 ${
                  enabled ? 'translate-x-8' : 'translate-x-0'
                }`}
              >
                {enabled ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              </span>
              <span className="sr-only">{enabled ? 'Turn the Q&A service off' : 'Turn the Q&A service on'}</span>
            </button>
          </div>
        </div>
        <p className="mt-3 border-t border-iron/60 pt-3 text-[11px] leading-snug text-ash">
          This switch is stored in the published content document — press <strong>Save &amp; Publish</strong> at the
          bottom of the console for the change to go live for visitors.
        </p>
      </div>

      {/* ---------------- inbox ---------------- */}
      <div className="rounded-xl border border-iron bg-ink-2/80 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 font-cinzel text-[15px] font-bold text-bone">
              <Inbox className="h-4 w-4 text-gold-2" aria-hidden="true" />
              The Raven Inbox
            </h3>
            <p className="mt-0.5 text-[11px] leading-snug text-bone-dim">
              {isSupabaseConfigured
                ? 'Live questions from visitors. Answers save to the database instantly and appear on /qna.'
                : 'Preview mode — questions and answers are kept in this browser only. Run supabase/qna.sql and connect Supabase to go live.'}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-ash">
              Visitors never sign up. Their question becomes public once you answer it; if they left an
              email, <strong className="text-bone-dim">Notify asker</strong> emails them automatically once the
              optional <code>qna-notify</code> function is deployed — otherwise use{' '}
              <strong className="text-bone-dim">Email answer</strong> for a manual reply.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void refresh()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-iron px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone-dim transition-colors hover:border-gold/50 hover:text-gold-2 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Refresh
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Q&A inbox filters">
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.key)}
                title={t.hint}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'border-gold/60 bg-crimson/50 text-gold-2'
                    : 'border-iron text-bone-dim hover:border-gold/40 hover:text-bone'
                }`}
              >
                {t.label}
                <span className={`rounded-full px-1.5 py-0.5 text-[9px] ${active ? 'bg-ink/70' : 'bg-ink'}`}>
                  {counts[t.key]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ash" aria-hidden="true" />
          <input
            type="search"
            className={`${fieldClass} pl-9`}
            placeholder="Search by question, answer, name or email…"
            aria-label="Search the Q&A inbox"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <label className="mt-3 block">
          <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-bone-dim">
            Sign answers as
          </span>
          <input
            type="text"
            className={fieldClass}
            value={signature}
            maxLength={80}
            placeholder="Core Organising Committee"
            onChange={(e) => setSignature(e.target.value)}
          />
          <span className="mt-1 block text-[11px] text-ash">
            Shown under every answer on the public board, e.g. “Answered by {signature || 'Core Organising Committee'}”.
          </span>
        </label>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#5a2c2c] bg-[#2a1414] px-3 py-2 text-[12px] leading-snug text-[#f0b9b9]" role="alert">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex-1">{error}</span>
            <button type="button" onClick={() => setError(null)} aria-label="Dismiss error" className="shrink-0 text-[#d99] hover:text-[#f0b9b9]">
              ✕
            </button>
          </div>
        )}
        {notice && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#2f6b57] bg-[#0c2a22]/80 px-3 py-2 text-[12px] text-[#9fe7c4]" role="status">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            {notice}
          </div>
        )}

        <div className="mt-5 space-y-4">
          {loading && (
            <div className="flex items-center justify-center gap-2 py-10 text-[12px] text-bone-dim">
              <Loader2 className="h-4 w-4 animate-spin text-gold-2" aria-hidden="true" />
              Opening the ravenry…
            </div>
          )}

          {!loading && visible.length === 0 && (
            <div className="rounded-xl border border-dashed border-iron px-4 py-10 text-center">
              <MessageCircleQuestion className="mx-auto h-7 w-7 text-ash" aria-hidden="true" />
              <p className="mt-3 text-[13px] text-bone-dim">
                {tab === 'pending'
                  ? 'No questions are waiting. Every raven has been answered.'
                  : tab === 'answered'
                  ? 'No answers published yet. Answer a question from the inbox and it will appear here.'
                  : 'No hidden questions.'}
              </p>
              {!isSupabaseConfigured && tab === 'pending' && (
                <p className="mx-auto mt-2 max-w-sm text-[11px] leading-snug text-ash">
                  Preview mode starts with two sample answers. Submit a test question from the Q&amp;A page to see it appear here.
                </p>
              )}
            </div>
          )}

          {!loading &&
            visible.map((item) => {
              const answerDraft = drafts[item.id] ?? item.answer ?? '';
              const busy = busyId === item.id;
              return (
                <Card
                  key={item.id}
                  title={item.question}
                  subtitle={`${item.category} · ${formatQnaDate(item.created_at)}${item.local ? ' · preview' : ''}`}
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-bone-dim">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-ash" aria-hidden="true" />
                      {item.asker_name || 'Anonymous'}
                    </span>
                    {item.asker_email ? (
                      <a
                        href={`mailto:${item.asker_email}`}
                        className="inline-flex items-center gap-1.5 text-gold-2 underline decoration-gold/40 underline-offset-2 hover:text-white"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.asker_email}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-ash">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        No email left
                      </span>
                    )}
                    {item.is_pinned && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#8a6a2a]/70 bg-[#3a2a0e]/60 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#f4da9c]">
                        <Pin className="h-2.5 w-2.5" aria-hidden="true" /> Pinned
                      </span>
                    )}
                  </div>

                  <Field
                    label={item.status === 'answered' ? 'Answer (edit and republish if needed)' : 'Your answer'}
                    hint="This text is shown publicly under the question. Links and line breaks are kept."
                  >
                    <Area
                      rows={item.status === 'answered' ? 4 : 5}
                      value={answerDraft}
                      placeholder="Write the official answer from the organising committee…"
                      onChange={(v) => setDrafts((prev) => ({ ...prev, [item.id]: v }))}
                    />
                  </Field>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={busy || answerDraft.trim().length < 2}
                      onClick={() => void handlePublish(item)}
                      className="inline-flex items-center gap-2 rounded-lg border border-gold/50 bg-gradient-to-b from-[#caa64f] to-[#8f7134] px-4 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-[#221a08] transition-all hover:brightness-110 disabled:opacity-50"
                    >
                      {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                      {item.status === 'answered' ? 'Update answer' : 'Answer & publish'}
                    </button>

                    {item.status === 'answered' && item.asker_email && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleNotify(item)}
                        className="inline-flex items-center gap-2 rounded-lg border border-crimson-2/60 bg-crimson/30 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-2 transition-colors hover:bg-crimson/50 disabled:opacity-50"
                        title="Email the asker automatically"
                      >
                        {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                        Notify asker
                      </button>
                    )}

                    {item.status === 'answered' && item.asker_email && item.answer && (
                      <a
                        href={`mailto:${item.asker_email}?subject=${encodeURIComponent(
                          'Your question about Carnaval da Chittagong College'
                        )}&body=${encodeURIComponent(
                          `You asked:\n${item.question}\n\nOur answer:\n${item.answer}\n\nRead it on the Q&A board: ${boardUrl}\n\n— ${item.answered_by_name || signature}`
                        )}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#2f6b57] bg-[#0c2a22]/60 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9fe7c4] transition-colors hover:bg-[#133a2f]"
                        title="Open your mail app with the question and answer prefilled"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Email answer
                      </a>
                    )}

                    {item.status === 'answered' && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handlePin(item)}
                        className="inline-flex items-center gap-2 rounded-lg border border-iron px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-bone-dim transition-colors hover:border-gold/50 hover:text-gold-2 disabled:opacity-50"
                      >
                        {item.is_pinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
                        {item.is_pinned ? 'Unpin' : 'Pin to top'}
                      </button>
                    )}

                    {item.status !== 'hidden' ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleStatus(item, 'hidden')}
                        className="inline-flex items-center gap-2 rounded-lg border border-iron px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-bone-dim transition-colors hover:border-[#8a5a5a] hover:text-[#f0b9b9] disabled:opacity-50"
                      >
                        <EyeOff className="h-3.5 w-3.5" />
                        Hide
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleStatus(item, item.answer ? 'answered' : 'pending')}
                        className="inline-flex items-center gap-2 rounded-lg border border-iron px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-bone-dim transition-colors hover:border-gold/50 hover:text-gold-2 disabled:opacity-50"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Restore
                      </button>
                    )}

                    {item.status === 'answered' && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleStatus(item, 'pending')}
                        className="inline-flex items-center gap-2 rounded-lg border border-iron px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-bone-dim transition-colors hover:border-gold/50 hover:text-gold-2 disabled:opacity-50"
                      >
                        <Clock className="h-3.5 w-3.5" />
                        Unpublish
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleDelete(item)}
                      className="ml-auto inline-flex items-center gap-2 rounded-lg border border-[#5a2c2c] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d99] transition-colors hover:bg-[#3a1d1d] hover:text-[#f0b9b9] disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>

                  {item.answered_at && (
                    <p className="text-[11px] text-ash">
                      Last published {formatQnaDate(item.answered_at)}
                      {item.answered_by_name ? ` as ${item.answered_by_name}` : ''}
                    </p>
                  )}
                </Card>
              );
            })}
        </div>
      </div>

      {/* ---------------- page wording ---------------- */}
      <details className="group mt-6 rounded-xl border border-iron bg-ink-2/80">
        <summary className="cursor-pointer select-none px-4 py-3 font-cinzel text-[14px] font-bold text-bone transition-colors hover:text-gold-2 sm:px-5">
          Page wording, categories &amp; closed notice
          <span className="ml-3 font-sans text-[10px] font-normal uppercase tracking-[0.2em] text-ash">
            optional
          </span>
        </summary>
        <div className="space-y-4 border-t border-iron p-4 sm:p-5">
          <p className="text-[11px] leading-snug text-ash">
            The big photo banner (image, eyebrow, headline, intro) lives in <strong>Page Headers → Q&amp;A</strong>.
            Everything below is the rest of the page copy. Changes go live with <strong>Save &amp; Publish</strong>.
          </p>

          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Ask card heading">
              <Text value={qna.formTitle} onChange={(v) => patch((d) => { d.qna.formTitle = v; })} />
            </Field>
            <Field label="Ask card intro">
              <Text value={qna.formIntro} onChange={(v) => patch((d) => { d.qna.formIntro = v; })} />
            </Field>
          </div>
          <Field label="Response-time note" hint="Shown under the submit button.">
            <Text value={qna.responseNote} onChange={(v) => patch((d) => { d.qna.responseNote = v; })} />
          </Field>
          <Field label="Privacy note" hint="Explains the optional email field.">
            <Area rows={2} value={qna.privacyNote} onChange={(v) => patch((d) => { d.qna.privacyNote = v; })} />
          </Field>
          <Field label="Category options" hint="The chips a visitor chooses from. Keep them short.">
            <StringList
              values={qna.categories}
              onChange={(v) => patch((d) => { d.qna.categories = v; })}
              placeholder="e.g. Registration"
              addLabel="Add category"
            />
          </Field>

          <div className="border-t border-iron/60 pt-4">
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Answers section heading">
                <Text value={qna.boardTitle} onChange={(v) => patch((d) => { d.qna.boardTitle = v; })} />
              </Field>
              <Field label="Answers section intro">
                <Text value={qna.boardIntro} onChange={(v) => patch((d) => { d.qna.boardIntro = v; })} />
              </Field>
            </div>
            <div className="mt-3">
              <Field label="Empty-board message" hint="Shown before the first answer is published.">
                <Area rows={2} value={qna.emptyState} onChange={(v) => patch((d) => { d.qna.emptyState = v; })} />
              </Field>
            </div>
          </div>

          <div className="border-t border-iron/60 pt-4">
            <p className="mb-3 font-cinzel text-[12px] font-bold uppercase tracking-[0.16em] text-gold-2">
              When the service is off
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Closed heading">
                <Text value={qna.closedTitle} onChange={(v) => patch((d) => { d.qna.closedTitle = v; })} />
              </Field>
              <Field label="Closed message">
                <Area rows={2} value={qna.closedMessage} onChange={(v) => patch((d) => { d.qna.closedMessage = v; })} />
              </Field>
            </div>
          </div>
        </div>
      </details>

      <p className="mt-5 text-[11px] leading-snug text-ash">
        Tip: questions and answers are stored in the <code>qna_questions</code> table. The asker’s email is stored
        separately in <code>qna_contacts</code> and is never readable by visitors.
      </p>
    </div>
  );
}
