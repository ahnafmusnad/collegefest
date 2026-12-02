/**
 * Q&A BOARD — data access
 * -----------------------
 * Visitors ask questions and the core organisers answer them from the
 * Admin Console. The questions live in the `qna_questions` table and the
 * (private) contact email in `qna_contacts` — see supabase/qna.sql.
 *
 * Security model:
 *   • anyone may INSERT a question (always created as `pending`, unanswered)
 *   • anyone may READ only `answered` rows — the asker's email is stored in
 *     a separate table that has no public read policy, so it never leaks
 *   • only signed-in committee accounts may read everything, answer, hide,
 *     pin or delete
 *
 * When Supabase is not configured the board runs in PREVIEW mode: questions
 * are kept in this browser's localStorage so the flow can be demonstrated
 * without a database. Nothing is sent anywhere.
 */
import { supabase, isSupabaseConfigured } from './supabase';

export type QnaStatus = 'pending' | 'answered' | 'hidden';

/** A question as published to visitors (no private fields). */
export interface PublicQnaItem {
  id: string;
  created_at: string;
  question: string;
  category: string;
  asker_name: string | null;
  answer: string;
  answered_at: string | null;
  answered_by_name: string | null;
  is_pinned: boolean;
}

/** A question as the committee sees it in the admin inbox. */
export interface AdminQnaItem {
  id: string;
  created_at: string;
  question: string;
  category: string;
  asker_name: string | null;
  asker_email: string | null;
  status: QnaStatus;
  answer: string | null;
  answered_at: string | null;
  answered_by_name: string | null;
  is_pinned: boolean;
  /** True when this row only exists in this browser (preview mode). */
  local?: boolean;
}

/** A question this browser asked — used to show its status without an account. */
export interface MyQnaQuestion {
  id: string;
  question: string;
  category: string;
  created_at: string;
}

export interface QnaResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  preview?: boolean;
}

const LOCAL_KEY = 'cdcc_qna_preview_v1';
const THROTTLE_KEY = 'cdcc_qna_submissions_v1';
const MY_QUESTIONS_KEY = 'cdcc_qna_my_questions_v1';

const MIN_QUESTION = 10;
const MAX_QUESTION = 1200;

/** Friendly text for the most common database errors. */
const explainError = (err: unknown): string => {
  const e = err as { message?: string; code?: string } | null;
  const message = e?.message ?? '';
  if (
    e?.code === '42P01' ||
    /relation .*qna_/i.test(message) ||
    /could not find the (table|relation)/i.test(message)
  ) {
    return 'The Q&A board is not set up yet. Ask the site owner to run supabase/qna.sql in the Supabase SQL editor, then try again.';
  }
  if (/row-level security|permission denied/i.test(message)) {
    return 'The Q&A board rejected that request. If you are an organiser, make sure you are signed in to the admin console.';
  }
  if (/duplicate key|unique constraint/i.test(message)) {
    return 'That question was already saved. Please try again.';
  }
  return message || 'Something went wrong. Please try again in a moment.';
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export const newId = (): string => {
  try {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
  } catch {
    /* fall through */
  }
  // RFC4122-ish fallback for older browsers
  const rnd = () => Math.floor(Math.random() * 0xffff).toString(16).padStart(4, '0');
  return `${rnd()}${rnd()}-${rnd()}-4${rnd().slice(1)}-a${rnd().slice(1)}-${rnd()}${rnd()}${rnd()}`;
};

const isValidEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

const readLocal = (): AdminQnaItem[] => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return seedLocal();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AdminQnaItem[]) : seedLocal();
  } catch {
    return seedLocal();
  }
};

const writeLocal = (items: AdminQnaItem[]): void => {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  } catch {
    /* preview storage is best-effort */
  }
};

/** Two example answers so the preview build still shows a living board. */
const seedLocal = (): AdminQnaItem[] => {
  const now = Date.now();
  const seed: AdminQnaItem[] = [
    {
      id: 'preview-q-1',
      created_at: new Date(now - 1000 * 60 * 60 * 26).toISOString(),
      question: 'Is registration on Tickify open yet, and do I need a pass to watch the segments?',
      category: 'Registration',
      asker_name: 'A visitor from Chattogram',
      asker_email: null,
      status: 'answered',
      answer:
        'Official Tickify registration opens soon — the “Register Now” button in the navigation bar turns on the moment it does. Group Segment pre-registration is already live on the Segments page. Watching the public segments on campus is free; only competitors need a pass.',
      answered_at: new Date(now - 1000 * 60 * 60 * 20).toISOString(),
      answered_by_name: 'Core Organising Committee',
      is_pinned: true,
      local: true,
    },
    {
      id: 'preview-q-2',
      created_at: new Date(now - 1000 * 60 * 60 * 9).toISOString(),
      question: 'Can students from other colleges take part in the solo segments?',
      category: 'Segments & Rules',
      asker_name: null,
      asker_email: null,
      status: 'answered',
      answer:
        'Yes. Carnaval is a national festival — college and university students from any institution may enter the solo and group segments. Bring your student ID for verification at the registration desk.',
      answered_at: new Date(now - 1000 * 60 * 60 * 7).toISOString(),
      answered_by_name: 'Core Organising Committee',
      is_pinned: false,
      local: true,
    },
  ];
  writeLocal(seed);
  return seed;
};

/** Simple client-side anti-spam: one question per 45s, max 6 per hour. */
const checkThrottle = (): string | null => {
  try {
    const raw = localStorage.getItem(THROTTLE_KEY);
    const stamps: number[] = raw ? JSON.parse(raw) : [];
    const now = Date.now();
    const hour = stamps.filter((t) => now - t < 1000 * 60 * 60);
    if (hour.some((t) => now - t < 1000 * 45)) {
      const wait = Math.ceil((1000 * 45 - (now - Math.max(...hour))) / 1000);
      return `Please wait ${wait}s before sending another raven.`;
    }
    if (hour.length >= 6) {
      return 'You have sent several questions in the last hour. Please wait a little before sending another.';
    }
  } catch {
    /* no throttle in private mode */
  }
  return null;
};

const recordSubmission = (): void => {
  try {
    const raw = localStorage.getItem(THROTTLE_KEY);
    const stamps: number[] = raw ? JSON.parse(raw) : [];
    const now = Date.now();
    const next = [...stamps.filter((t) => now - t < 1000 * 60 * 60), now];
    localStorage.setItem(THROTTLE_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
};

/** Questions asked from this browser, newest first. */
export function readMyQuestions(): MyQnaQuestion[] {
  try {
    const raw = localStorage.getItem(MY_QUESTIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as MyQnaQuestion[]) : [];
  } catch {
    return [];
  }
}

const rememberMyQuestion = (item: MyQnaQuestion): void => {
  try {
    const existing = readMyQuestions().filter((q) => q.id !== item.id);
    localStorage.setItem(MY_QUESTIONS_KEY, JSON.stringify([item, ...existing].slice(0, 25)));
  } catch {
    /* best effort — tracking is a convenience, not a requirement */
  }
};

/** Stop tracking one question on this device. */
export function forgetMyQuestion(id: string): void {
  try {
    const next = readMyQuestions().filter((q) => q.id !== id);
    localStorage.setItem(MY_QUESTIONS_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

/** Short, human-friendly reference shown after asking, e.g. "A1B2C3D4". */
export const qnaRef = (id: string): string =>
  id.replace(/-/g, '').slice(0, 8).toUpperCase() || '—';

const PUBLIC_COLUMNS =
  'id, created_at, question, category, asker_name, answer, answered_at, answered_by_name, is_pinned';
const ADMIN_COLUMNS =
  'id, created_at, question, category, asker_name, status, answer, answered_at, answered_by_name, is_pinned';

/* ------------------------------------------------------------------ */
/* Public reads                                                        */
/* ------------------------------------------------------------------ */

export async function fetchPublishedQna(): Promise<QnaResult<PublicQnaItem[]>> {
  if (!isSupabaseConfigured || !supabase) {
    const items = readLocal()
      .filter((q) => q.status === 'answered' && q.answer && q.answer.trim())
      .sort(
        (a, b) =>
          Number(b.is_pinned) - Number(a.is_pinned) ||
          new Date(b.answered_at ?? b.created_at).getTime() -
            new Date(a.answered_at ?? a.created_at).getTime()
      )
      .map(({ id, created_at, question, category, asker_name, answer, answered_at, answered_by_name, is_pinned }) => ({
        id,
        created_at,
        question,
        category,
        asker_name,
        answer: answer ?? '',
        answered_at,
        answered_by_name,
        is_pinned,
      }));
    return { ok: true, data: items, preview: true };
  }

  try {
    const { data, error } = await supabase
      .from('qna_questions')
      .select(PUBLIC_COLUMNS)
      .eq('status', 'answered')
      .order('is_pinned', { ascending: false })
      .order('answered_at', { ascending: false })
      .limit(300);
    if (error) throw error;
    return { ok: true, data: (data ?? []) as PublicQnaItem[] };
  } catch (err) {
    console.error('[cdcc] Could not load Q&A:', err);
    return { ok: false, data: [], error: explainError(err) };
  }
}

/* ------------------------------------------------------------------ */
/* Public write                                                        */
/* ------------------------------------------------------------------ */

export interface AskQuestionInput {
  question: string;
  category: string;
  name?: string;
  email?: string;
  /** Honeypot — bots fill this, humans never see it. */
  trap?: string;
}

export async function askQuestion(
  input: AskQuestionInput
): Promise<QnaResult<{ preview: boolean; id: string }>> {
  const question = input.question.trim();
  const name = (input.name ?? '').trim().slice(0, 80);
  const email = (input.email ?? '').trim().slice(0, 200);
  const category = (input.category ?? '').trim() || 'General';

  if (input.trap) {
    // Silently accept for bots — nothing is stored.
    return { ok: true, data: { preview: !isSupabaseConfigured, id: '' } };
  }
  if (question.length < MIN_QUESTION) {
    return { ok: false, error: `Please write at least ${MIN_QUESTION} characters so the Council can help.` };
  }
  if (question.length > MAX_QUESTION) {
    return { ok: false, error: `Please keep your question under ${MAX_QUESTION} characters.` };
  }
  if (email && !isValidEmail(email)) {
    return { ok: false, error: 'That email address does not look right. Leave it empty if you prefer.' };
  }
  const throttled = checkThrottle();
  if (throttled) return { ok: false, error: throttled };

  if (!isSupabaseConfigured || !supabase) {
    const items = readLocal();
    const id = newId();
    const item: AdminQnaItem = {
      id,
      created_at: new Date().toISOString(),
      question,
      category,
      asker_name: name || null,
      asker_email: email || null,
      status: 'pending',
      answer: null,
      answered_at: null,
      answered_by_name: null,
      is_pinned: false,
      local: true,
    };
    writeLocal([item, ...items]);
    rememberMyQuestion({
      id,
      question,
      category,
      created_at: item.created_at,
    });
    recordSubmission();
    return { ok: true, data: { preview: true, id }, preview: true };
  }

  const id = newId();
  const createdAt = new Date().toISOString();
  try {
    const { error } = await supabase.from('qna_questions').insert({
      id,
      question,
      category,
      asker_name: name || null,
      status: 'pending',
    });
    if (error) throw error;

    // Private contact row — best effort: the question is already saved.
    if (email) {
      const { error: contactError } = await supabase
        .from('qna_contacts')
        .insert({ question_id: id, email });
      if (contactError) {
        console.warn('[cdcc] Q&A contact email was not saved:', contactError.message);
      }
    }
    rememberMyQuestion({ id, question, category, created_at: createdAt });
    recordSubmission();
    return { ok: true, data: { preview: false, id } };
  } catch (err) {
    console.error('[cdcc] Could not submit Q&A question:', err);
    return { ok: false, error: explainError(err) };
  }
}

/* ------------------------------------------------------------------ */
/* Admin                                                               */
/* ------------------------------------------------------------------ */

export async function fetchAllQna(): Promise<QnaResult<AdminQnaItem[]>> {
  if (!isSupabaseConfigured || !supabase) {
    const items = [...readLocal()].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    return { ok: true, data: items, preview: true };
  }

  try {
    const { data, error } = await supabase
      .from('qna_questions')
      .select(ADMIN_COLUMNS)
      .order('created_at', { ascending: false })
      .limit(500);
    if (error) throw error;

    const rows = (data ?? []) as Omit<AdminQnaItem, 'asker_email'>[];
    const ids = rows.map((r) => r.id);
    const emails: Record<string, string | null> = {};
    // Chunk the ids so the request URL stays well inside PostgREST limits.
    for (let i = 0; i < ids.length; i += 100) {
      const chunk = ids.slice(i, i + 100);
      const { data: contacts } = await supabase
        .from('qna_contacts')
        .select('question_id, email')
        .in('question_id', chunk);
      (contacts ?? []).forEach((c: { question_id: string; email: string | null }) => {
        emails[c.question_id] = c.email;
      });
    }
    return {
      ok: true,
      data: rows.map((r) => ({ ...r, asker_email: emails[r.id] ?? null })),
    };
  } catch (err) {
    console.error('[cdcc] Could not load the Q&A inbox:', err);
    return { ok: false, data: [], error: explainError(err) };
  }
}

export interface AnswerInput {
  answer: string;
  answeredByName?: string;
  pin?: boolean;
}

const patchLocal = (id: string, fn: (q: AdminQnaItem) => AdminQnaItem): void => {
  writeLocal(readLocal().map((q) => (q.id === id ? fn(q) : q)));
};

export async function publishAnswer(id: string, input: AnswerInput): Promise<QnaResult<null>> {
  const answer = input.answer.trim();
  if (answer.length < 2) return { ok: false, error: 'Write an answer before publishing.' };

  if (!isSupabaseConfigured || !supabase) {
    patchLocal(id, (q) => ({
      ...q,
      answer,
      status: 'answered',
      answered_at: new Date().toISOString(),
      answered_by_name: (input.answeredByName ?? '').trim() || 'Core Organising Committee',
      is_pinned: Boolean(input.pin),
    }));
    return { ok: true, data: null, preview: true };
  }

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    const { error } = await supabase
      .from('qna_questions')
      .update({
        answer,
        status: 'answered',
        answered_at: new Date().toISOString(),
        answered_by: session?.user?.id ?? null,
        answered_by_name: (input.answeredByName ?? '').trim() || 'Core Organising Committee',
        is_pinned: Boolean(input.pin),
      })
      .eq('id', id);
    if (error) throw error;
    return { ok: true, data: null };
  } catch (err) {
    console.error('[cdcc] Could not publish Q&A answer:', err);
    return { ok: false, error: explainError(err) };
  }
}

export interface NotifyOutcome {
  sent: boolean;
  reason?:
    | 'not-answered'
    | 'no-email'
    | 'already-sent'
    | 'not-configured'
    | 'opted-out'
    | 'not-found'
    | 'error';
  message?: string;
}

/**
 * Ask the qna-notify Edge Function to email the asker that their answer is
 * published. Optional: if the function/secrets are not deployed the admin
 * console simply falls back to the manual “Email answer” button.
 */
export async function notifyAsker(
  questionId: string,
  opts?: { resend?: boolean }
): Promise<QnaResult<NotifyOutcome>> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      error: 'Automatic email needs Supabase. In preview mode use “Email answer” to reply manually.',
      preview: true,
    };
  }
  try {
    const { data, error } = await supabase.functions.invoke('qna-notify', {
      body: { questionId, resend: Boolean(opts?.resend) },
    });
    if (error) {
      const context = (error as { context?: Response }).context;
      if (context?.status === 404) {
        return {
          ok: false,
          error:
            'Automatic email is not set up yet. Deploy the qna-notify function (see ADMIN_GUIDE) or use “Email answer”.',
        };
      }
      if (context && typeof context.json === 'function') {
        try {
          const body = (await context.json()) as { message?: string; error?: string };
          if (body?.message || body?.error) {
            return { ok: false, error: String(body.message ?? body.error) };
          }
        } catch {
          /* fall through to the generic message */
        }
      }
      throw error;
    }
    if (data?.error) return { ok: false, error: String(data.error) };
    return { ok: true, data: data as NotifyOutcome };
  } catch (err) {
    console.error('[cdcc] Could not send the Q&A notification email:', err);
    return {
      ok: false,
      error: 'Could not reach the email service. Use “Email answer” to reply manually.',
    };
  }
}

export async function setQuestionStatus(id: string, status: QnaStatus): Promise<QnaResult<null>> {
  if (!isSupabaseConfigured || !supabase) {
    patchLocal(id, (q) => ({ ...q, status }));
    return { ok: true, data: null, preview: true };
  }
  try {
    const { error } = await supabase.from('qna_questions').update({ status }).eq('id', id);
    if (error) throw error;
    return { ok: true, data: null };
  } catch (err) {
    return { ok: false, error: explainError(err) };
  }
}

export async function setPinned(id: string, pinned: boolean): Promise<QnaResult<null>> {
  if (!isSupabaseConfigured || !supabase) {
    patchLocal(id, (q) => ({ ...q, is_pinned: pinned }));
    return { ok: true, data: null, preview: true };
  }
  try {
    const { error } = await supabase
      .from('qna_questions')
      .update({ is_pinned: pinned })
      .eq('id', id);
    if (error) throw error;
    return { ok: true, data: null };
  } catch (err) {
    return { ok: false, error: explainError(err) };
  }
}

export async function deleteQuestion(id: string): Promise<QnaResult<null>> {
  if (!isSupabaseConfigured || !supabase) {
    writeLocal(readLocal().filter((q) => q.id !== id));
    return { ok: true, data: null, preview: true };
  }
  try {
    const { error } = await supabase.from('qna_questions').delete().eq('id', id);
    if (error) throw error;
    return { ok: true, data: null };
  } catch (err) {
    return { ok: false, error: explainError(err) };
  }
}

/**
 * Live-refresh the admin inbox when a visitor asks or another organiser
 * answers. Returns an unsubscribe function. Public pages deliberately do
 * not subscribe: anonymous realtime would risk exposing pending questions.
 */
export function subscribeQna(onChange: () => void): () => void {
  if (!supabase) return () => undefined;
  const client = supabase;
  const channel = client
    .channel('cdcc-qna-admin')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'qna_questions' },
      () => onChange()
    )
    .subscribe();
  return () => {
    client.removeChannel(channel);
  };
}

/** Format an ISO timestamp for the board ("18 Nov 2026"). */
export const formatQnaDate = (iso: string | null): string => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};
