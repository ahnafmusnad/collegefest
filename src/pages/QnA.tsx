import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Inbox,
  Loader2,
  Lock,
  Mail,
  MessageCircleQuestion,
  Pin,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useContent } from '../content/ContentContext';
import PageHero from '../components/ui/PageHero';
import { Reveal } from '../components/Reveal';
import Button from '../components/ui/Button';
import GemDivider from '../components/ui/GemDivider';
import {
  askQuestion,
  fetchPublishedQna,
  forgetMyQuestion,
  formatQnaDate,
  qnaRef,
  readMyQuestions,
  type MyQnaQuestion,
  type PublicQnaItem,
} from '../lib/qna';
import type { PageType } from '../types';
import { isSupabaseConfigured } from '../lib/supabase';

const fieldClass =
  'w-full rounded-lg border border-iron bg-ink px-3.5 py-3 text-sm text-bone placeholder-ash outline-none transition-colors focus:border-crimson-2 focus:ring-1 focus:ring-crimson-2';

const labelClass =
  'mb-1.5 block font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] text-bone-dim';

interface QnAProps {
  /** SPA navigation — used by the closed-state and end-of-page buttons. */
  onNavigate?: (page: PageType) => void;
}

const QnA: React.FC<QnAProps> = ({ onNavigate }) => {
  const { content } = useContent();
  const qna = content.qna;
  const hero = content.pageHeroes.qna;

  /* ---------------- board state ---------------- */
  const [items, setItems] = useState<PublicQnaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const [refreshToken, setRefreshToken] = useState(0);

  /* ---------------- form state ---------------- */
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [formCategory, setFormCategory] = useState(qna.categories[0] ?? 'General');
  const [question, setQuestion] = useState('');
  const [trap, setTrap] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');
  const [myQuestions, setMyQuestions] = useState<MyQnaQuestion[]>(() => readMyQuestions());
  const formRef = useRef<HTMLElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const result = await fetchPublishedQna();
    setItems(result.data ?? []);
    if (!result.ok) setLoadError(result.error ?? 'Could not load the answers.');
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!qna.enabled) {
      setLoading(false);
      return;
    }
    void load();
  }, [load, qna.enabled, refreshToken]);

  // Default-open the newest answer so the board never looks empty on arrival.
  useEffect(() => {
    if (items.length > 0 && openIds.size === 0) {
      setOpenIds(new Set([items[0].id]));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  const categories = useMemo(() => {
    const extras = items.map((i) => i.category).filter(Boolean);
    return ['All', ...Array.from(new Set([...qna.categories, ...extras]))];
  }, [items, qna.categories]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!term) return true;
      return (
        item.question.toLowerCase().includes(term) ||
        item.answer.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
      );
    });
  }, [items, search, category]);

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      const input = document.getElementById('qna-question') as HTMLTextAreaElement | null;
      input?.focus({ preventScroll: true });
    }, 500);
  };

  const resetForm = () => {
    setQuestion('');
    setSubmitError(null);
    setSubmitted(false);
    setSubmittedRef('');
    window.setTimeout(() => {
      const input = document.getElementById('qna-question');
      input?.focus({ preventScroll: true });
    }, 60);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    const result = await askQuestion({
      question,
      category: formCategory,
      name,
      email,
      trap,
    });
    setSubmitting(false);
    if (!result.ok) {
      setSubmitError(result.error ?? 'Could not send your question. Please try again.');
      return;
    }
    setSubmitted(true);
    setSubmittedRef(result.data?.id ? qnaRef(result.data.id) : '');
    setMyQuestions(readMyQuestions());
    setQuestion('');
    setTrap('');
  };

  const readMyAnswer = (id: string) => {
    setSearch('');
    setCategory('All');
    setOpenIds((prev) => new Set(prev).add(id));
    window.setTimeout(() => {
      document.getElementById(`qna-answer-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  };

  const stopTracking = (id: string) => {
    forgetMyQuestion(id);
    setMyQuestions(readMyQuestions());
  };

  const myAnsweredIds = useMemo(() => new Set(items.map((item) => item.id)), [items]);

  /* ================================================================ */
  /* SERVICE OFF                                                       */
  /* ================================================================ */
  if (!qna.enabled) {
    return (
      <div className="pt-24 pb-24 px-4 text-bone">
        <div className="mx-auto max-w-7xl">
          <PageHero
            image={hero?.image ?? '/images/small-council-chamber.webp'}
            eyebrow={hero?.eyebrow ?? 'The Raven’s Court'}
            title={hero?.title ?? 'Ask the Small Council'}
            description={hero?.description ?? ''}
          />
        </div>
        <Reveal direction="flip" className="mx-auto mt-20 max-w-2xl">
          <div className="frost-card relative p-8 text-center sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-ink-3 text-gold-2">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-cinzel text-2xl font-bold text-gold-2">{qna.closedTitle}</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-bone-dim">
              {qna.closedMessage}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button onClick={() => (onNavigate ? onNavigate('description') : (window.location.href = '/description'))}>
                Read the Fest Chronicle
              </Button>
              <Button
                variant="secondary"
                onClick={() => (onNavigate ? onNavigate('home') : (window.location.href = '/'))}
              >
                Back to the Court
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    );
  }

  /* ================================================================ */
  /* LIVE BOARD                                                        */
  /* ================================================================ */
  return (
    <div className="pt-24 pb-24 text-bone">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PageHero
          image={hero?.image ?? '/images/small-council-chamber.webp'}
          eyebrow={hero?.eyebrow ?? 'The Raven’s Court'}
          title={hero?.title ?? 'Ask the Small Council'}
          description={hero?.description ?? qna.formIntro}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button onClick={scrollToForm}>Ask a Question</Button>
            <a
              href="#answers"
              className="ghost-btn inline-flex items-center gap-2 border border-gold/40 px-5 py-3 font-cinzel text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-2 transition-colors hover:border-gold hover:text-white"
            >
              Read the Answers
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </PageHero>
      </div>

      <div className="mx-auto mt-20 max-w-6xl space-y-24 px-4 sm:px-6">
        {/* ---------------- ASK ---------------- */}
        <section id="ask" aria-labelledby="qna-ask-title" ref={formRef} className="scroll-mt-28">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-10">
            <Reveal direction="up" className="min-w-0">
              <div className="frost-card relative p-6 sm:p-8">
                {/* carved corner ticks */}
                <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t border-gold/40" aria-hidden="true" />
                <span className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r border-t border-gold/40" aria-hidden="true" />
                <span className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b border-l border-gold/40" aria-hidden="true" />
                <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b border-r border-gold/40" aria-hidden="true" />

                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-ink-3 text-gold-2">
                    <Send className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 id="qna-ask-title" className="font-cinzel text-xl font-bold text-gold-2 sm:text-2xl">
                      {qna.formTitle}
                    </h2>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-bone-dim">{qna.formIntro}</p>
                    <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-iron bg-ink/60 px-2.5 py-1 font-cinzel text-[9px] font-semibold uppercase tracking-[0.16em] text-bone-dim">
                      <ShieldCheck className="h-3 w-3 text-gold/80" aria-hidden="true" />
                      No account or sign-up needed
                    </span>
                  </div>
                </div>

                {!isSupabaseConfigured && (
                  <p className="mt-4 rounded-lg border border-[#6b4f1d] bg-[#241a08] px-3 py-2 text-[11px] leading-snug text-[#f0c987]">
                    <strong>Preview build.</strong> Questions are saved in this browser only. Connect Supabase
                    and run <code>supabase/qna.sql</code> to collect real questions.
                  </p>
                )}

                {submitted ? (
                  <div className="mt-7 rounded-xl border border-[#2f6b57] bg-[#0c2a22]/80 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-9 w-9 text-[#7fdcb2]" aria-hidden="true" />
                    <h3 className="mt-3 font-cinzel text-lg font-bold text-white">Your raven is on its way</h3>
                    <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-bone-dim">
                      {isSupabaseConfigured
                        ? 'The core organising committee has received your question. Once it is answered it will appear publicly on this page.'
                        : 'This preview saved your question in this browser only. Connect Supabase to deliver it to the committee.'}
                    </p>
                    {submittedRef && (
                      <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-iron bg-ink/70 px-3 py-1 font-cinzel text-[9px] uppercase tracking-[0.18em] text-gold-2">
                        Reference {submittedRef}
                      </p>
                    )}
                    <p className="mx-auto mt-2 max-w-sm text-[11px] leading-relaxed text-ash">
                      It is saved under <strong className="text-bone-dim">Your Ravens</strong> below, in this browser,
                      so you can check whether it has been answered — no account needed.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 inline-flex items-center gap-2 border border-gold/40 px-4 py-2 font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-2 transition-colors hover:border-gold hover:text-white"
                    >
                      Ask another question
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div>
                      <span className={labelClass}>What is it about?</span>
                      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Question category">
                        {(qna.categories.length > 0 ? qna.categories : ['General']).map((cat) => {
                          const active = formCategory === cat;
                          return (
                            <button
                              key={cat}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setFormCategory(cat)}
                              className={`rounded-full border px-3 py-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                                active
                                  ? 'border-gold/70 bg-crimson/40 text-gold-2'
                                  : 'border-iron bg-ink/70 text-bone-dim hover:border-gold/50 hover:text-bone'
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <label className="block">
                      <span className={labelClass}>Your question</span>
                      <textarea
                        id="qna-question"
                        className={`${fieldClass} min-h-[130px] resize-y`}
                        placeholder="e.g. Can a team mix students from two different colleges in the debate segment?"
                        value={question}
                        maxLength={1200}
                        required
                        onChange={(e) => setQuestion(e.target.value)}
                      />
                      <span className="mt-1 flex items-center justify-between text-[11px] text-ash">
                        <span>Be as specific as you can — it helps the Council answer faster.</span>
                        <span className={question.length > 1100 ? 'text-[#f0b9b9]' : ''}>{question.length}/1200</span>
                      </span>
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className={labelClass}>Your name <em className="font-sans not-italic text-ash">(optional)</em></span>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ash" aria-hidden="true" />
                          <input
                            type="text"
                            className={`${fieldClass} pl-9`}
                            placeholder="How should we address you?"
                            value={name}
                            maxLength={80}
                            autoComplete="name"
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>
                      </label>
                      <label className="block">
                        <span className={labelClass}>Email <em className="font-sans not-italic text-ash">(optional)</em></span>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ash" aria-hidden="true" />
                          <input
                            type="email"
                            className={`${fieldClass} pl-9`}
                            placeholder="you@example.com"
                            value={email}
                            maxLength={200}
                            autoComplete="email"
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                      </label>
                    </div>

                    {qna.privacyNote && (
                      <p className="flex items-start gap-2 text-[11px] leading-relaxed text-ash">
                        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/70" aria-hidden="true" />
                        <span>{qna.privacyNote}</span>
                      </p>
                    )}

                    {/* honeypot — hidden from humans */}
                    <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                      <label>
                        Website
                        <input
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={trap}
                          onChange={(e) => setTrap(e.target.value)}
                        />
                      </label>
                    </div>

                    {submitError && (
                      <div className="flex items-start gap-2 rounded-lg border border-[#5a2c2c] bg-[#2a1414] px-3 py-2.5 text-[12px] leading-snug text-[#f0b9b9]" role="alert">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <Button type="submit" disabled={submitting || question.trim().length < 10}>
                        {submitting ? 'Sending…' : 'Send to the Council'}
                      </Button>
                      {submitting && <Loader2 className="h-4 w-4 animate-spin text-gold-2" aria-hidden="true" />}
                      {qna.responseNote && (
                        <p className="flex items-start gap-1.5 text-[11px] leading-snug text-ash">
                          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{qna.responseNote}</span>
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </Reveal>

            {/* side panel — how it works */}
            <Reveal direction="right" delay={120} className="min-w-0">
              <aside className="relative h-full overflow-hidden rounded-xl border border-iron/80 bg-ink-2/70 p-6 sm:p-7">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
                  aria-hidden="true"
                />
                <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-2">
                  How the Ravenry works
                </p>
                <GemDivider className="mt-4 !justify-start" width="w-10" />

                <ol className="mt-6 space-y-5">
                  {[
                    {
                      icon: Send,
                      title: 'Send your question',
                      body: 'Pick a category, write your question, and add your email only if you want a reply.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'The Council reviews it',
                      body: 'Core organisers read every question. Nothing is published until an official answers it.',
                    },
                    {
                      icon: MessageCircleQuestion,
                      title: 'The answer goes public',
                      body: 'Your answer appears on this board so every visitor with the same doubt is helped too.',
                    },
                  ].map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <li key={step.title} className="flex gap-3.5">
                        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-ink text-gold-2">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-crimson text-[8px] font-bold text-white">
                            {index + 1}
                          </span>
                        </span>
                        <div className="min-w-0">
                          <p className="font-cinzel text-[12px] font-bold uppercase tracking-[0.12em] text-bone">
                            {step.title}
                          </p>
                          <p className="mt-1 text-[12px] leading-relaxed text-bone-dim">{step.body}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-7 border-t border-iron/60 pt-5">
                  <p className="flex items-center gap-2 font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-2">
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    In a hurry?
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-bone-dim">
                    The home-page FAQ already answers the most common questions about passes, dates and venues.
                  </p>
                  <a
                    href="/description"
                    className="mt-3 inline-flex items-center gap-2 border border-iron/80 bg-ink/60 px-3 py-2 font-cinzel text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-2 transition-colors hover:border-gold/60 hover:text-white"
                  >
                    Read the Fest Chronicle
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </aside>
            </Reveal>
          </div>
        </section>

        {/* ---------------- YOUR RAVENS ---------------- */}
        {myQuestions.length > 0 && (
          <section aria-labelledby="qna-mine-title" className="scroll-mt-28">
            <div className="border-b border-iron/70 pb-5">
              <p className="flex items-center gap-2 font-cinzel text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-2">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                Saved on this device
              </p>
              <h2 id="qna-mine-title" className="mt-2 font-cinzel text-2xl font-bold text-white sm:text-3xl">
                Your Ravens
              </h2>
              <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-bone-dim">
                Follow the questions you sent from this browser. A question is private until an organiser
                answers it — then it is published on the board below. No account needed. If you left an
                email, the committee can also reply to you directly.
              </p>
            </div>

            <ul className="mt-5 space-y-3">
              {myQuestions.map((mine) => {
                const answered = myAnsweredIds.has(mine.id);
                const unknown = Boolean(loadError);
                return (
                  <li
                    key={mine.id}
                    className={`rounded-xl border p-4 sm:p-5 ${
                      answered ? 'border-gold/40 bg-ink-2/70' : 'border-iron/80 bg-ink-2/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded border border-iron/80 bg-ink px-2 py-0.5 font-cinzel text-[9px] font-semibold uppercase tracking-[0.16em] text-ash">
                            Ref {qnaRef(mine.id)}
                          </span>
                          <span className="rounded-full border border-iron/80 bg-ink px-2 py-0.5 font-cinzel text-[8.5px] font-semibold uppercase tracking-[0.16em] text-gold-2">
                            {mine.category}
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.14em] text-ash">
                            {formatQnaDate(mine.created_at)}
                          </span>
                        </div>
                        <p className="mt-2 font-cinzel text-[14px] font-bold leading-snug text-bone">
                          {mine.question}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {loading ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-iron bg-ink px-2.5 py-1 font-cinzel text-[9px] uppercase tracking-[0.14em] text-bone-dim">
                            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                            Checking
                          </span>
                        ) : unknown ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-iron bg-ink px-2.5 py-1 font-cinzel text-[9px] uppercase tracking-[0.14em] text-bone-dim">
                            Status unavailable
                          </span>
                        ) : answered ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2f6b57] bg-[#0c2a22]/80 px-2.5 py-1 font-cinzel text-[9px] font-semibold uppercase tracking-[0.14em] text-[#9fe7c4]">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Answered
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-ink px-2.5 py-1 font-cinzel text-[9px] font-semibold uppercase tracking-[0.14em] text-gold-2">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            Waiting for an answer
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => stopTracking(mine.id)}
                          aria-label="Stop tracking this question on this device"
                          title="Stop tracking"
                          className="rounded-md border border-iron p-1.5 text-ash transition-colors hover:border-[#8a5a5a] hover:text-[#f0b9b9]"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {answered && (
                      <div className="mt-3 border-t border-iron/60 pt-3">
                        <button
                          type="button"
                          onClick={() => readMyAnswer(mine.id)}
                          className="inline-flex items-center gap-2 font-cinzel text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-2 transition-colors hover:text-white"
                        >
                          Read the Council’s answer
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* ---------------- ANSWERS ---------------- */}
        <section id="answers" aria-labelledby="qna-answers-title" className="scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-iron/70 pb-5">
            <div className="min-w-0">
              <p className="flex items-center gap-2 font-cinzel text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-2">
                <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
                The Answered Scrolls
              </p>
              <h2 id="qna-answers-title" className="mt-2 font-cinzel text-2xl font-bold text-white sm:text-3xl">
                {qna.boardTitle}
              </h2>
              {qna.boardIntro && (
                <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-bone-dim">{qna.boardIntro}</p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden font-cinzel text-[10px] uppercase tracking-[0.18em] text-ash sm:inline">
                {items.length} {items.length === 1 ? 'answer' : 'answers'}
              </span>
              <button
                type="button"
                onClick={() => setRefreshToken((t) => t + 1)}
                disabled={loading}
                aria-label="Refresh answers"
                title="Refresh answers"
                className="inline-flex items-center gap-2 rounded-lg border border-iron bg-ink-2/70 px-3 py-2 font-cinzel text-[10px] font-semibold uppercase tracking-[0.16em] text-bone-dim transition-colors hover:border-gold/50 hover:text-gold-2 disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
                Refresh
              </button>
            </div>
          </div>

          {/* search + filters */}
          <div className="mt-6 space-y-4">
            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ash" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search answers — registration, venue, rules…"
                aria-label="Search answers"
                className={`${fieldClass} pl-10`}
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter answers by category">
              {categories.map((cat) => {
                const active = category === cat;
                const count =
                  cat === 'All' ? items.length : items.filter((i) => i.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full border px-3 py-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? 'border-gold/70 bg-crimson/40 text-gold-2'
                        : 'border-iron bg-ink-2/60 text-bone-dim hover:border-gold/50 hover:text-bone'
                    }`}
                  >
                    {cat}
                    <span className="ml-1.5 text-[9px] opacity-70">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* list */}
          <div className="mt-8">
            {loading && (
              <div className="frost-card flex flex-col items-center justify-center gap-3 p-12 text-bone-dim">
                <Loader2 className="h-6 w-6 animate-spin text-gold-2" aria-hidden="true" />
                <p className="font-cinzel text-[11px] uppercase tracking-[0.22em]">Consulting the scrolls…</p>
              </div>
            )}

            {!loading && loadError && (
              <div className="rounded-xl border border-[#5a2c2c] bg-[#2a1414]/70 p-6 text-left">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#f0b9b9]" aria-hidden="true" />
                  <div>
                    <p className="font-cinzel text-sm font-bold text-[#f0b9b9]">The board could not be reached</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#e6c3c3]">{loadError}</p>
                    <button
                      type="button"
                      onClick={() => setRefreshToken((t) => t + 1)}
                      className="mt-3 inline-flex items-center gap-2 border border-[#7a4444] px-3 py-1.5 font-cinzel text-[10px] uppercase tracking-[0.16em] text-[#f0b9b9] hover:bg-[#3a1d1d]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" /> Try again
                    </button>
                  </div>
                </div>
              </div>
            )}

            {!loading && !loadError && items.length === 0 && (
              <div className="frost-card p-10 text-center sm:p-14">
                <MessageCircleQuestion className="mx-auto h-9 w-9 text-gold/70" aria-hidden="true" />
                <p className="mx-auto mt-4 max-w-md font-garamond text-lg italic leading-relaxed text-bone">
                  {qna.emptyState}
                </p>
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="mt-6 inline-flex items-center gap-2 border border-gold/40 px-4 py-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-2 transition-colors hover:border-gold hover:text-white"
                >
                  Be the first to ask
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {!loading && !loadError && items.length > 0 && filtered.length === 0 && (
              <div className="rounded-xl border border-iron/70 bg-ink-2/50 p-8 text-center">
                <Search className="mx-auto h-7 w-7 text-ash" aria-hidden="true" />
                <p className="mt-3 text-sm text-bone-dim">
                  No answer matches “{search || category}”. Try a different search, or ask the Council directly.
                </p>
                <button
                  type="button"
                  onClick={() => { setSearch(''); setCategory('All'); }}
                  className="mt-4 inline-flex items-center gap-2 border border-iron px-3 py-2 font-cinzel text-[10px] uppercase tracking-[0.16em] text-gold-2 hover:border-gold/50"
                >
                  Clear filters
                </button>
              </div>
            )}

            {!loading && !loadError && filtered.length > 0 && (
              <div className="space-y-3.5">
                {filtered.map((item, index) => {
                  const open = openIds.has(item.id);
                  return (
                    <Reveal key={item.id} direction="up" delay={Math.min(index * 45, 220)}>
                      <article
                        id={`qna-answer-${item.id}`}
                        className={`group scroll-mt-28 overflow-hidden rounded-xl border bg-ink-2/70 transition-colors ${
                          open ? 'border-gold/45' : 'border-iron/80 hover:border-iron'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleOpen(item.id)}
                          aria-expanded={open}
                          className="flex w-full items-start gap-3.5 px-5 py-4 text-left sm:px-6 sm:py-5"
                        >
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                              open
                                ? 'border-gold/60 bg-crimson/30 text-gold-2'
                                : 'border-iron bg-ink text-bone-dim group-hover:text-gold-2'
                            }`}
                          >
                            <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full border border-iron/80 bg-ink px-2 py-0.5 font-cinzel text-[8.5px] font-semibold uppercase tracking-[0.16em] text-gold-2">
                                {item.category}
                              </span>
                              {item.is_pinned && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-[#8a6a2a]/70 bg-[#3a2a0e]/60 px-2 py-0.5 font-cinzel text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#f4da9c]">
                                  <Pin className="h-2.5 w-2.5" aria-hidden="true" /> Pinned
                                </span>
                              )}
                              {item.asker_name && (
                                <span className="text-[10px] uppercase tracking-[0.14em] text-ash">
                                  asked by {item.asker_name}
                                </span>
                              )}
                            </span>
                            <span className="mt-1.5 block font-cinzel text-[15px] font-bold leading-snug text-bone sm:text-base">
                              {item.question}
                            </span>
                          </span>
                          <ChevronDown
                            className={`mt-1 h-4 w-4 shrink-0 text-gold/80 transition-transform duration-300 ${
                              open ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <div
                          className="grid transition-[grid-template-rows] duration-300 ease-out"
                          style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                        >
                          <div className="overflow-hidden">
                            <div className="border-t border-iron/60 px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pl-[4.7rem]">
                              <div className="border-l-2 border-gold/50 pl-4">
                                <p className="font-cinzel text-[9px] font-semibold uppercase tracking-[0.26em] text-gold-2">
                                  The Council answers
                                </p>
                                <p className="mt-2 whitespace-pre-line text-[13.5px] leading-relaxed text-bone">
                                  {item.answer}
                                </p>
                                <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] uppercase tracking-[0.14em] text-ash">
                                  <ShieldCheck className="h-3.5 w-3.5 text-gold/80" aria-hidden="true" />
                                  <span>{item.answered_by_name || 'Core Organising Committee'}</span>
                                  {item.answered_at && (
                                    <>
                                      <span className="text-iron" aria-hidden="true">•</span>
                                      <span>{formatQnaDate(item.answered_at)}</span>
                                    </>
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>

          {/* bottom CTA */}
          <Reveal direction="up" className="mt-12">
            <div className="relative overflow-hidden rounded-xl border border-gold/30 bg-gradient-to-r from-ink-2 via-ink-2 to-crimson/20 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 font-cinzel text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-2">
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Still confused?
                  </p>
                  <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-bone-dim">
                    If your question is not on the board yet, send it to the Council — it takes less than a minute.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button onClick={scrollToForm}>Ask the Council</Button>
                  <Button
                    variant="secondary"
                    onClick={() => (onNavigate ? onNavigate('description') : (window.location.href = '/description'))}
                  >
                    Browse the FAQ
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
};

export default QnA;
