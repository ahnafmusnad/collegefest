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
 */
export const RavenAnswerToast: React.FC<RavenAnswerToastProps> = ({ onView, ready = true }) => {
  const { content } = useContent();
  const enabled = Boolean(content.qna?.enabled);
  const [ravens, setRavens] = useState<AnsweredRaven[]>([]);
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const checking = useRef(false);

  const clearTimers = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    closeTimer.current = null;
    leaveTimer.current = null;
  }, []);

  const dismiss = useCallback(() => {
    clearTimers();
    setLeaving(true);
    leaveTimer.current = window.setTimeout(() => {
      setOpen(false);
      setLeaving(false);
    }, LEAVE_MS);
  }, [clearTimers]);

  useEffect(() => {
    if (!enabled || !ready) return;

    let alive = true;

    const check = async () => {
      if (!alive || checking.current) return;
      checking.current = true;
      const result = await fetchNewAnsweredRavens();
      checking.current = false;
      if (!alive || !result.ok || !result.data || result.data.length === 0) return;

      // Mark before showing: if the visitor reloads, the same answer
      // should not make the raven return again.
      markRavensNotified(result.data.map((item) => item.id));
      setRavens(result.data);
      setLeaving(false);
      setOpen(true);
      clearTimers();
      closeTimer.current = window.setTimeout(dismiss, AUTO_DISMISS_MS);
    };

    const onVisible = () => {
      if (document.visibilityState === 'visible') void check();
    };

    void check();
    window.addEventListener('focus', onVisible);
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      alive = false;
      window.removeEventListener('focus', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
      clearTimers();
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
