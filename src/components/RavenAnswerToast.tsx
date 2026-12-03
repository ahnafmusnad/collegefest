import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Bird, X } from 'lucide-react';
import { useContent } from '../content/ContentContext';
import {
  fetchNewAnsweredRavens,
  markRavensNotified,
  type AnsweredRaven,
} from '../lib/qna';

const AUTO_DISMISS_MS = 12000;
const LEAVE_MS = 280;

interface RavenAnswerToastProps {
  /** Jump to the published answer on /qna. */
  onView: (id: string) => void;
  /** Wait for the opening loader to clear before announcing anything. */
  ready?: boolean;
}

/**
 * A raven returns when an answered question from this browser is found.
 * The visitor needs no account: the tracker is local to this device, so
 * this only appears on the browser that asked.
 *
 * Reliability notes (these were the cause of "the raven never came"):
 *   • The in-flight guard is per effect run, not a shared ref — a re-run
 *     while a previous check was still awaiting (e.g. React StrictMode's
 *     double mount in development) used to cancel the notification for good.
 *   • Answers are marked notified only when the toast is actually
 *     dismissed (auto-dismiss, ✕, or "View answer"). If the visitor never
 *     saw it — looked away, closed the tab — the raven keeps returning
 *     instead of being silently spent.
 *   • Checks run on focus, on visibilitychange, AND on pageshow, so coming
 *     back to the tab (or to the page from the back/forward cache) always
 *     re-triggers the lookup.
 */
export const RavenAnswerToast: React.FC<RavenAnswerToastProps> = ({ onView, ready = true }) => {
  const { content } = useContent();
  const enabled = Boolean(content.qna?.enabled);
  const [ravens, setRavens] = useState<AnsweredRaven[]>([]);
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);
  /** Answers currently on screen — marked notified when the toast is dismissed. */
  const pendingNotifyRef = useRef<string[]>([]);
  /** Mirror of `open` so a re-check never re-triggers while the toast shows. */
  const openRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    closeTimer.current = null;
    leaveTimer.current = null;
  }, []);

  const dismiss = useCallback(() => {
    clearTimers();
    // The visitor has now seen (and closed) this announcement — spend the
    // raven so it does not return for the same answers.
    if (pendingNotifyRef.current.length > 0) {
      markRavensNotified(pendingNotifyRef.current);
      pendingNotifyRef.current = [];
    }
    setLeaving(true);
    leaveTimer.current = window.setTimeout(() => {
      setOpen(false);
      setLeaving(false);
      openRef.current = false;
    }, LEAVE_MS);
  }, [clearTimers]);

  useEffect(() => {
    if (!enabled || !ready) return;

    let alive = true;
    // Per-run in-flight guard: concurrent triggers from this run (focus +
    // visibilitychange bursts) collapse into one fetch, but a NEW effect
    // run is never blocked by an older run's pending fetch.
    let inFlight = false;

    const check = async () => {
      if (!alive || inFlight || openRef.current) return;
      inFlight = true;
      try {
        const result = await fetchNewAnsweredRavens();
        if (!alive || !result.ok || !result.data || result.data.length === 0) return;

        pendingNotifyRef.current = result.data.map((item) => item.id);
        setRavens(result.data);
        setLeaving(false);
        openRef.current = true;
        setOpen(true);
        clearTimers();
        closeTimer.current = window.setTimeout(dismiss, AUTO_DISMISS_MS);
      } finally {
        inFlight = false;
      }
    };

    const onVisible = () => {
      if (document.visibilityState === 'visible') void check();
    };

    void check();
    window.addEventListener('focus', onVisible);
    // bfcache restore — "leave the web, come back" via back/forward
    window.addEventListener('pageshow', onVisible);
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      alive = false;
      window.removeEventListener('focus', onVisible);
      window.removeEventListener('pageshow', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
      // NB: timers are deliberately NOT cleared here. If the effect merely
      // re-runs (content/ready flip) while the toast is open, wiping the
      // auto-dismiss timer would strand it on screen forever. Stray timers
      // firing after a real unmount are harmless no-ops in React 18+.
    };
  }, [enabled, ready, clearTimers, dismiss]);

  if (!open || ravens.length === 0) return null;

  const first = ravens[0];
  const multiple = ravens.length > 1;

  return (
    <aside
      key={ravens.map((item) => item.id).join('-')}
      className={`raven-toast ${leaving ? 'raven-toast--out' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="raven-toast__seal" aria-hidden="true">
        <Bird className="h-5 w-5" />
      </span>

      <div className="raven-toast__copy">
        <div className="raven-toast__head">
          <p className="raven-toast__eyebrow">A raven returns</p>
          <button
            type="button"
            className="raven-toast__close"
            onClick={dismiss}
            aria-label="Dismiss this notification"
            title="Dismiss"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
        <p className="raven-toast__title">
          {multiple
            ? `${ravens.length} of your questions have been answered`
            : 'Your question has been answered'}
        </p>
        <p className="raven-toast__question">&ldquo;{first.question}&rdquo;</p>
        <button
          type="button"
          className="raven-toast__action"
          onClick={() => {
            dismiss();
            onView(first.id);
          }}
        >
          {multiple ? 'View answers' : 'View answer'}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <span className="raven-toast__timer" aria-hidden="true" />
    </aside>
  );
};

export default RavenAnswerToast;