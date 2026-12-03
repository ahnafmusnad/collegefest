import React, { useEffect, useRef, useState } from 'react';
import { Bird, Check, Compass, Copy, ExternalLink, Globe, MoreHorizontal, Sparkles } from 'lucide-react';
import {
  attemptAutoRedirect,
  buildEscapeLinks,
  detectInAppBrowser,
  type EscapeLinks,
  type InAppBrowserInfo,
} from '../utils/browserGate';

/**
 * THE GATES — Instagram, Facebook, Messenger, etc. open shared links inside
 * their own sandboxed WebViews, which break 3D canvas rendering, gradient
 * clips, and sound.
 *
 * This component:
 *   1. Immediately triggers an automatic redirect out of the in-app browser
 *      on mount (Android Chrome intent or iOS native external browser).
 *   2. Displays an immediate, thematic Game-of-Thrones style proclamation
 *      wall with direct, verified one-tap escape buttons (Chrome, Safari,
 *      Default Browser, Firefox).
 *   3. Provides clipboard copy fallback with visual confirmation.
 */
export const InAppBrowserGate: React.FC = () => {
  const [env, setEnv] = useState<InAppBrowserInfo | null>(null);
  const [links, setLinks] = useState<EscapeLinks | null>(null);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('cdcc_inapp_dismissed') === '1') {
        return;
      }
    } catch {}

    const info = detectInAppBrowser();
    if (!info.isInAppBrowser) return;

    const escapeLinks = buildEscapeLinks(info.platform, info.appName);
    setEnv(info);
    setLinks(escapeLinks);

    // Step 1: try to send the visitor to their DEFAULT browser right away.
    attemptAutoRedirect(info, escapeLinks);

    // Step 2: show "The Gates" as the fallback. If the switch worked, the
    // page goes hidden (app switched) and the card never needs to appear.
    let gateTimer: number | undefined;
    const showGate = () => setVisible(true);
    const onVisibility = () => {
      window.clearTimeout(gateTimer);
      // Back on this page without leaving: the switch didn't happen, show the gates.
      if (document.visibilityState === 'visible') {
        gateTimer = window.setTimeout(showGate, 1500);
      }
    };
    gateTimer = window.setTimeout(showGate, 1500);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearTimeout(gateTimer);
      window.clearTimeout(copyTimerRef.current);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const handleCopy = async () => {
    const url = links?.pageUrl || window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback for older or sandboxed WebViews
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        /* no-op */
      }
      ta.remove();
    }
    setCopied(true);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
  };

  const handleLaunch = (_e: React.MouseEvent<HTMLAnchorElement>, targetUrl: string) => {
    // Explicitly set window.location.href on user gesture
    // because some WebViews filter custom schemes on plain anchor clicks
    try {
      window.location.href = targetUrl;
    } catch {
      // fallback to normal link navigation
    }
  };

  if (!visible || !env || !links) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4"
      role="dialog"
      aria-label="Open this page in a real browser"
    >
      {/* ---------- backdrop: frosted night over the realm ---------- */}
      <div className="gate-fade absolute inset-0 bg-[#020a0b]/95 backdrop-blur-[6px]" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_36%,rgba(23,104,110,0.32),transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* ---------- the proclamation ---------- */}
      <div className="gate-card corner-frame relative w-full max-w-lg border border-iron/80 bg-ink-2/95 px-6 py-8 text-center sm:px-10 shadow-2xl">
        <span className="corner tl" aria-hidden="true" />
        <span className="corner tr" aria-hidden="true" />
        <span className="corner bl" aria-hidden="true" />
        <span className="corner br" aria-hidden="true" />

        {/* Raven sigil */}
        <div
          className="gate-sigil mx-auto mb-4 flex h-16 w-16 rotate-45 items-center justify-center border border-crimson-2/60 bg-ink/90 shadow-[0_0_25px_rgba(23,104,110,0.4)]"
          aria-hidden="true"
        >
          <Bird className="h-7 w-7 -rotate-45 text-mint" />
        </div>

        <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.42em] text-[#5bc9d6]">
          A Raven Brings Word
        </p>
        <h2 className="font-got mt-2 text-2xl tracking-wider text-white sm:text-3xl">
          Open The Gates
        </h2>
        <p className="font-garamond mx-auto mt-3 max-w-sm text-sm sm:text-base leading-relaxed text-bone">
          {env.appName ? (
            <>
              You are viewing the realm inside <strong className="text-white font-semibold">{env.appName}&rsquo;s</strong>{' '}
              built-in browser.
            </>
          ) : (
            <>You are viewing the realm inside an in-app browser.</>
          )}{' '}
          These narrow windows muffle the realm&rsquo;s banners and animations. Please open this scroll in your device&rsquo;s official browser.
        </p>

        {/* ---------- escape routes ---------- */}
        <div className="mt-6 grid gap-3">
          {env.platform === 'android' ? (
            <>
              <a
                className="btn w-full"
                href={links.chrome}
                onClick={(e) => handleLaunch(e, links.chrome)}
              >
                <span className="btn__label">
                  <span data-text="Open in Chrome">Open in Chrome</span>
                </span>
                <Globe className="btn__icon" aria-hidden="true" />
              </a>

              {links.defaultBrowser && (
                <a
                  className="btn btn--secondary w-full"
                  href={links.defaultBrowser}
                  onClick={(e) => handleLaunch(e, links.defaultBrowser!)}
                >
                  <span className="btn__label">
                    <span data-text="Open in Default Browser">Open in Default Browser</span>
                  </span>
                  <Compass className="btn__icon" aria-hidden="true" />
                </a>
              )}

              <a
                className="btn btn--secondary w-full opacity-85 hover:opacity-100"
                href={links.firefox}
                onClick={(e) => handleLaunch(e, links.firefox)}
              >
                <span className="btn__label">
                  <span data-text="Open in Firefox">Open in Firefox</span>
                </span>
                <Compass className="btn__icon" aria-hidden="true" />
              </a>
            </>
          ) : env.platform === 'ios' ? (
            <>
              <a
                className="btn w-full"
                href={links.safari || links.pageUrl}
                onClick={(e) => handleLaunch(e, links.safari || links.pageUrl)}
              >
                <span className="btn__label">
                  <span data-text="Open in Safari">Open in Safari</span>
                </span>
                <Compass className="btn__icon" aria-hidden="true" />
              </a>

              <a
                className="btn btn--secondary w-full"
                href={links.chrome}
                onClick={(e) => handleLaunch(e, links.chrome)}
              >
                <span className="btn__label">
                  <span data-text="Open in Chrome">Open in Chrome</span>
                </span>
                <Globe className="btn__icon" aria-hidden="true" />
              </a>

              {/* iOS In-App Menu Tip */}
              <div className="rounded border border-mint/20 bg-mint/5 px-3 py-2 text-left">
                <p className="flex items-center gap-2 font-cinzel text-[11px] font-semibold tracking-wider text-mint">
                  <MoreHorizontal className="h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  Direct In-App Escape:
                </p>
                <p className="font-garamond text-xs text-bone/90 mt-1 leading-snug">
                  Tap the <strong className="text-white">•••</strong> icon at the top-right corner of {env.appName || 'the app'} and choose <strong className="text-white">&ldquo;Open in external browser&rdquo;</strong> (or &ldquo;Open in Safari&rdquo;).
                </p>
              </div>
            </>
          ) : (
            <>
              <a
                className="btn w-full"
                href={links.chrome}
                onClick={(e) => handleLaunch(e, links.chrome)}
              >
                <span className="btn__label">
                  <span data-text="Open in Chrome">Open in Chrome</span>
                </span>
                <Globe className="btn__icon" aria-hidden="true" />
              </a>

              <a
                className="btn btn--secondary w-full"
                href={links.firefox}
                onClick={(e) => handleLaunch(e, links.firefox)}
              >
                <span className="btn__label">
                  <span data-text="Open in Firefox">Open in Firefox</span>
                </span>
                <Compass className="btn__icon" aria-hidden="true" />
              </a>
            </>
          )}

          {/* Copy link fallback button */}
          <button type="button" className="gate-ghost w-full" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="gate-ghost-icon text-mint" aria-hidden="true" />
                <span>Link Copied — Paste It in Your Browser</span>
              </>
            ) : (
              <>
                <Copy className="gate-ghost-icon" aria-hidden="true" />
                <span>Copy the Scroll&rsquo;s Link</span>
              </>
            )}
          </button>

          {/* Continue in this browser anyway (for visitors whose in-app browser renders properly) */}
          <button
            type="button"
            className="mt-1 block w-full text-center font-cinzel text-[11px] uppercase tracking-[0.16em] text-ash/80 hover:text-mint transition py-1.5 cursor-pointer underline underline-offset-4"
            onClick={() => {
              setVisible(false);
              try {
                sessionStorage.setItem('cdcc_inapp_dismissed', '1');
              } catch {}
            }}
          >
            Continue to website in this browser anyway &rarr;
          </button>
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 font-cinzel text-[10px] uppercase tracking-[0.22em] text-ash">
          {env.platform === 'ios' ? (
            <>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              Copy link and paste into Safari for the full festival experience
            </>
          ) : (
            <>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              Copy link and paste into Chrome or Firefox for the full festival experience
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default InAppBrowserGate;
