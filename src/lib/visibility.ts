/**
 * "Tell me when this element is on screen" — with a safety net.
 *
 * IntersectionObserver is the right tool, but inside Instagram/Facebook
 * in-app WebViews it is either missing (old Android System WebView, iOS < 12.2)
 * or, on a few of them, never reports an intersection. Anything that hides
 * content until the observer fires would then stay hidden forever — which is
 * exactly what "components are missed" looks like.
 *
 * So: use the observer when it works, and after a short grace period also
 * check the element's geometry on scroll / resize / a slow poll. A working
 * observer always wins (the callback gets its entry and the entrance
 * animation plays); the fallback only fires when the observer stayed silent
 * while the element was demonstrably in the viewport, and reports `null` so
 * the caller can show the content without an entrance.
 */

export interface WatchVisibilityOptions {
  /** Fraction of the element that must be visible, 0–1. */
  threshold?: number;
  /** Pixels shaved off the bottom of the viewport (mirrors IO `rootMargin`). */
  bottomInset?: number;
  /** How long to trust the observer alone before the geometry check starts. */
  fallbackDelayMs?: number;
}

/**
 * @param onVisible called at most once: with the observer entry when the
 *                  observer fired, or `null` when the fallback did.
 * @returns cleanup — call it on unmount.
 */
export function watchVisibility(
  el: Element,
  options: WatchVisibilityOptions,
  onVisible: (entry: IntersectionObserverEntry | null) => void
): () => void {
  const threshold = options.threshold ?? 0.15;
  const bottomInset = options.bottomInset ?? 0;
  const fallbackDelayMs = options.fallbackDelayMs ?? 2600;

  let done = false;
  let stopped = false;
  let observer: IntersectionObserver | null = null;
  let delayTimer: ReturnType<typeof setTimeout> | undefined;
  let pollTimer: ReturnType<typeof setInterval> | undefined;
  let raf = 0;

  /** Release every timer, listener and observer. Safe to call twice. */
  const release = () => {
    observer?.disconnect();
    observer = null;
    if (delayTimer !== undefined) clearTimeout(delayTimer);
    if (pollTimer !== undefined) clearInterval(pollTimer);
    if (raf) cancelAnimationFrame(raf);
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', onScrollOrResize, true);
      window.removeEventListener('resize', onScrollOrResize);
    }
  };

  const finish = (entry: IntersectionObserverEntry | null) => {
    if (done || stopped) return;
    done = true;
    release();
    onVisible(entry);
  };

  const isOnScreen = (): boolean => {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false; // display:none etc.
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    const visible = Math.min(rect.bottom, viewportHeight - bottomInset) - Math.max(rect.top, 0);
    return visible / rect.height >= threshold;
  };

  const check = () => {
    raf = 0;
    if (!done && !stopped && isOnScreen()) finish(null);
  };

  function onScrollOrResize() {
    if (raf) return;
    raf = requestAnimationFrame(check);
  }

  const startFallback = () => {
    if (done || stopped) return;
    check(); // already on screen while the observer stayed silent?
    window.addEventListener('scroll', onScrollOrResize, true);
    window.addEventListener('resize', onScrollOrResize);
    // Covers layout shifts that happen without any scrolling.
    pollTimer = setInterval(check, 2000);
  };

  if (typeof IntersectionObserver !== 'undefined') {
    try {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.find((candidate) => candidate.isIntersecting);
          if (entry) finish(entry);
        },
        { threshold, rootMargin: `0px 0px -${bottomInset}px 0px` }
      );
      observer.observe(el);
    } catch {
      observer = null;
    }
  }

  if (observer) {
    delayTimer = setTimeout(startFallback, fallbackDelayMs);
  } else {
    startFallback(); // no observer at all: geometry is all we have
  }

  return () => {
    stopped = true; // a callback already queued must not fire after unmount
    release();
  };
}
