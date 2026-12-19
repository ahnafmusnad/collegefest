/**
 * THE ADMIN CONSOLE — /admin
 * --------------------------
 * A friendly, committee-grade editor for every piece of content on the site.
 * Nothing here requires knowing React, Git or the codebase: every section is
 * a labelled form, every field has plain-English help text, and changes go
 * live only when "Save & Publish" is pressed.
 *
 * Auth: Supabase email/password accounts created by the site owner
 * (Authentication → Users). Row Level Security enforces read/write rules —
 * see supabase/schema.sql. If Supabase env vars are absent, the console runs
 * in "Preview mode": fully functional, but saves stay in this browser only.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CalendarDays,
  Share2,
  Castle,
  Swords,
  Coins,
  Users,
  Star,
  HelpCircle,
  Compass,
  Image as ImageIcon,
  Palette,
  Save,
  CheckCircle2,
  LogOut,
  ExternalLink,
  Megaphone,
  Loader2,
  AlertTriangle,
  MessageCircleQuestion,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useContent } from '../content/ContentContext';
import type { SiteContent } from '../content/defaultContent';
import FestivalSection from './sections/FestivalSection';
import QnASection from './sections/QnASection';
import GuestsSection from './sections/GuestsSection';
import SocialsSection from './sections/SocialsSection';
import HousesSection from './sections/HousesSection';
import SegmentsSection from './sections/SegmentsSection';
import AdjudicatorsSection from './sections/AdjudicatorsSection';
import ScheduleSection from './sections/ScheduleSection';
import SponsorsSection from './sections/SponsorsSection';
import CouncilSection from './sections/CouncilSection';
import FaqsSection from './sections/FaqsSection';
import RealmMapSection from './sections/RealmMapSection';
import HeroesSection from './sections/HeroesSection';
import ThemeSection from './sections/ThemeSection';
import PublishSection from './sections/PublishSection';

type SectionKey =
  | 'basics'
  | 'qna'
  | 'guests'
  | 'socials'
  | 'houses'
  | 'segments'
  | 'adjudicators'
  | 'schedule'
  | 'sponsors'
  | 'council'
  | 'faqs'
  | 'map'
  | 'heroes'
  | 'theme'
  | 'publish';

const SECTIONS: { key: SectionKey; label: string; icon: React.ElementType }[] = [
  { key: 'basics', label: 'Festival Basics', icon: Megaphone },
  { key: 'qna', label: 'Q&A Inbox', icon: MessageCircleQuestion },
  { key: 'guests', label: 'Special Guests', icon: Star },
  { key: 'socials', label: 'Social Links', icon: Share2 },
  { key: 'houses', label: 'The Four Houses', icon: Castle },
  { key: 'segments', label: 'Segments & Trials', icon: Swords },
  { key: 'adjudicators', label: 'Core Adjudicators', icon: Users },
  { key: 'schedule', label: 'Schedule & Arenas', icon: CalendarDays },
  { key: 'sponsors', label: 'Sponsors & Brands', icon: Coins },
  { key: 'council', label: 'Small Council', icon: Users },
  { key: 'faqs', label: 'FAQs & Sorting Quiz', icon: HelpCircle },
  { key: 'map', label: 'Realm Map', icon: Compass },
  { key: 'heroes', label: 'Page Headers', icon: ImageIcon },
  { key: 'theme', label: 'Theme & Colors', icon: Palette },
  { key: 'publish', label: 'Save & Publish', icon: Save },
];

export default function AdminApp() {
  const [sessionChecked, setSessionChecked] = useState(!isSupabaseConfigured);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSignedIn(Boolean(data.session));
      setSessionChecked(true);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session));
      setSessionChecked(true);
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (isSupabaseConfigured && !sessionChecked) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center text-bone">
        <Loader2 className="h-6 w-6 animate-spin text-gold-2" />
      </div>
    );
  }
  if (isSupabaseConfigured && !signedIn) {
    return <LoginScreen />;
  }
  return <AdminConsole />;
}

/* ------------------------------------------------------------------ */
/* Login                                                               */
/* ------------------------------------------------------------------ */

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setBusy(false);
    if (err) setError(err.message);
  };

  return (
    <div className="min-h-screen bg-ink text-bone flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(23,104,110,0.5), transparent 60%)' }}
      />
      <form onSubmit={signIn} className="relative w-full max-w-md rounded-2xl border border-iron bg-ink-2/90 p-6 sm:p-8 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur">
        <div className="mb-6 flex flex-col items-center text-center">
          <img src="/images/college-crest.webp" alt="Chittagong College crest" className="h-16 w-auto" />
          <p className="mt-3 text-[10px] font-cinzel uppercase tracking-[0.4em] text-[#5bc9d6]">Carnaval da Chittagong College</p>
          <h1 className="mt-1 font-cinzel text-2xl font-black text-gold-2">Admin Console</h1>
          <p className="mt-2 text-[12px] leading-snug text-bone-dim">
            Committee sign-in. Ask the site owner (whoever manages the Supabase project) to create
            your account if you don’t have one yet.
          </p>
        </div>

        <label className="mb-3 block">
          <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-bone-dim">Email</span>
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-iron bg-ink px-3 py-2.5 text-sm text-bone outline-none focus:border-crimson-2"
            placeholder="you@example.com" />
        </label>
        <label className="mb-4 block">
          <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-bone-dim">Password</span>
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-iron bg-ink px-3 py-2.5 text-sm text-bone outline-none focus:border-crimson-2"
            placeholder="••••••••" />
        </label>

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-[#5a2c2c] bg-[#2a1414] px-3 py-2 text-[12px] leading-snug text-[#f0b9b9]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button type="submit" disabled={busy}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-gold/50 bg-gradient-to-b from-[#caa64f] to-[#8f7134] px-5 py-3 font-cinzel text-[13px] font-black uppercase tracking-[0.2em] text-[#221a08] transition-all hover:brightness-110 disabled:opacity-60">
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
          {busy ? 'Signing in…' : 'Enter the Console'}
        </button>
        <a href="/" className="mt-4 block text-center text-[11px] uppercase tracking-[0.2em] text-ash transition-colors hover:text-gold-2">
          ← Back to the festival site
        </a>
      </form>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Console                                                             */
/* ------------------------------------------------------------------ */

const AdminConsole: React.FC = () => {
  const { content, publishContent, remoteStatus } = useContent();
  const [draft, setDraft] = useState<SiteContent>(content);
  const [section, setSection] = useState<SectionKey>('basics');
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const dirtyRef = useRef(false);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 4500);
  }, []);

  // Pull in fresh published content whenever it arrives and nothing is being edited.
  useEffect(() => {
    if (!dirtyRef.current) setDraft(content);
  }, [content]);

  // Warn before closing the tab with unsaved work.
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  const patch = useCallback((fn: (d: SiteContent) => void) => {
    setDraft((prev) => {
      const next = structuredClone(prev);
      fn(next);
      return next;
    });
    dirtyRef.current = true;
    setDirty(true);
  }, []);

  const handleSave = useCallback(async () => {
    setBusy(true);
    const result = await publishContent(draft);
    setBusy(false);
    if (result.ok) {
      dirtyRef.current = false;
      setDirty(false);
      showToast(
        result.preview
          ? 'Saved in this browser (preview mode). Configure Supabase to publish for everyone.'
          : 'Published! Your changes are live on the site.'
      );
    } else {
      showToast(`Save failed — ${result.error ?? 'unknown error'}`);
    }
  }, [draft, publishContent, showToast]);

  const handleDiscard = useCallback(() => {
    setDraft(content);
    dirtyRef.current = false;
    setDirty(false);
    showToast('Changes discarded.');
  }, [content, showToast]);

  const handleImport = useCallback((doc: SiteContent, opts?: { markDirty?: boolean }) => {
    setDraft(doc);
    const shouldMarkDirty = opts?.markDirty ?? true;
    dirtyRef.current = shouldMarkDirty;
    setDirty(shouldMarkDirty);
  }, []);

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
  };

  const sectionProps = { draft, patch };

  return (
    <div className="min-h-screen bg-ink text-bone flex flex-col md:flex-row font-sans">
      {/* ---------------- sidebar ---------------- */}
      <aside className="shrink-0 border-b border-iron bg-ink-2 md:border-b-0 md:border-r md:w-64 md:min-h-screen flex md:flex-col">
        <div className="hidden md:flex flex-col items-center gap-1 border-b border-iron px-4 py-5 text-center">
          <img src="/images/college-crest.webp" alt="" className="h-12 w-auto" />
          <p className="mt-1 text-[9px] font-cinzel uppercase tracking-[0.4em] text-[#5bc9d6]">Carnaval</p>
          <p className="font-cinzel text-sm font-black text-gold-2 leading-tight">Admin Console</p>
          <button
            type="button"
            onClick={() => setSection('basics')}
            title="Click to switch registration portal status"
            className={`mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide transition-colors ${
              draft.meta.registrationOpen
                ? 'border-[#5bc9d6]/50 bg-[#17686e]/25 text-[#8ce8f2] hover:bg-[#17686e]/40'
                : 'border-[#d4a459]/50 bg-[#4a2b10]/40 text-[#f4da9c] hover:bg-[#4a2b10]/65'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                draft.meta.registrationOpen ? 'bg-[#5bc9d6]' : 'bg-[#f4da9c]'
              }`}
              aria-hidden="true"
            />
            {draft.meta.registrationOpen ? 'Registration: Open' : 'Portal: Not Opened'}
          </button>
        </div>

        <nav className="flex md:flex-col overflow-x-auto md:overflow-y-auto md:overflow-x-hidden flex-1 py-2 md:py-3 px-2 gap-1" aria-label="Admin sections">
          {SECTIONS.map(({ key, label, icon: Icon }) => {
            const active = section === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSection(key)}
                aria-current={active ? 'page' : undefined}
                className={`flex shrink-0 md:w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-[11px] md:text-[12px] font-semibold tracking-wide transition-colors whitespace-nowrap md:whitespace-normal ${
                  active
                    ? 'border-gold/50 bg-crimson/50 text-gold-2'
                    : 'border-transparent text-bone-dim hover:bg-ink-3 hover:text-bone'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex md:flex-col items-center md:items-stretch gap-2 border-l md:border-l-0 md:border-t border-iron px-3 py-2 md:p-3">
          <a href="/" className="inline-flex items-center gap-2 rounded-lg border border-iron px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone-dim hover:text-gold-2 transition-colors">
            <ExternalLink className="h-4 w-4" /> <span className="hidden md:inline">View site</span>
          </a>
          {isSupabaseConfigured && (
            <button type="button" onClick={signOut}
              className="inline-flex items-center gap-2 rounded-lg border border-iron px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone-dim hover:text-[#f0b9b9] transition-colors">
              <LogOut className="h-4 w-4" /> <span className="hidden md:inline">Sign out</span>
            </button>
          )}
        </div>
      </aside>

      {/* ---------------- content ---------------- */}
      <main className="flex-1 min-w-0 pb-24 md:pb-20">
        {/* preview-mode banner */}
        {!isSupabaseConfigured && (
          <div className="flex items-start gap-2 border-b border-[#6b4f1d] bg-[#241a08] px-4 py-2 text-[12px] leading-snug text-[#f0c987]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <strong>Preview mode.</strong> Supabase is not configured, so nothing you change here
              is visible to visitors — saves stay in this browser. See <code>ADMIN_GUIDE.md</code> to
              connect the live database.
            </span>
          </div>
        )}
        {remoteStatus === 'error' && (
          <div className="flex items-start gap-2 border-b border-[#5a2c2c] bg-[#2a1414] px-4 py-2 text-[12px] leading-snug text-[#f0b9b9]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Could not reach the database. The site shows its built-in content. Check your network and the Supabase project status, then reload.</span>
          </div>
        )}

        <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
          {section === 'basics' && <FestivalSection {...sectionProps} />}
          {section === 'qna' && <QnASection {...sectionProps} />}
          {section === 'guests' && <GuestsSection {...sectionProps} />}
          {section === 'socials' && <SocialsSection {...sectionProps} />}
          {section === 'houses' && <HousesSection {...sectionProps} />}
          {section === 'segments' && <SegmentsSection {...sectionProps} />}
          {section === 'adjudicators' && <AdjudicatorsSection {...sectionProps} />}
          {section === 'schedule' && <ScheduleSection {...sectionProps} />}
          {section === 'sponsors' && <SponsorsSection {...sectionProps} />}
          {section === 'council' && <CouncilSection {...sectionProps} />}
          {section === 'faqs' && <FaqsSection {...sectionProps} />}
          {section === 'map' && <RealmMapSection {...sectionProps} />}
          {section === 'heroes' && <HeroesSection {...sectionProps} />}
          {section === 'theme' && <ThemeSection {...sectionProps} />}
          {section === 'publish' && (
            <PublishSection
              {...sectionProps}
              dirty={dirty}
              busy={busy}
              onSave={handleSave}
              onDiscard={handleDiscard}
              onImport={handleImport}
              onToast={showToast}
            />
          )}
        </div>
      </main>

      {/* ---------------- sticky save bar ---------------- */}
      {dirty && (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gold/40 bg-ink-2/95 backdrop-blur px-4 py-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold text-gold-2">
            <AlertTriangle className="h-4 w-4" /> You have unpublished changes
          </span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={handleDiscard} disabled={busy}
              className="rounded-lg border border-iron px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-bone-dim hover:text-bone transition-colors disabled:opacity-50">
              Discard
            </button>
            <button type="button" onClick={handleSave} disabled={busy}
              className="inline-flex items-center gap-2 rounded-lg border border-gold/60 bg-gradient-to-b from-[#caa64f] to-[#8f7134] px-5 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#221a08] hover:brightness-110 transition-all disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
              {busy ? 'Publishing…' : 'Save & Publish'}
            </button>
          </div>
        </div>
      )}

      {/* ---------------- toast ---------------- */}
      {toast && (
        <div role="status" className="fixed bottom-20 md:bottom-6 right-4 z-50 max-w-sm rounded-xl border border-gold/40 bg-ink-2 px-4 py-3 text-[13px] leading-snug text-gold-2 shadow-[0_15px_50px_-10px_rgba(0,0,0,0.8)] animate-fadeIn">
          {toast}
        </div>
      )}
    </div>
  );
};
