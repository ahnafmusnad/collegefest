const RETRY_PARAM = '__cdcc_retry';
const RETRY_GUARD_MS = 60_000;

/**
 * Reload the document to recover from stale hashed assets (a page that was
 * loaded before the latest deploy can never fetch the chunks it asks for).
 *
 * Guarded so it can never loop: never twice for the same URL, and never more
 * than once a minute — `window.name` survives a reload even where storage is
 * blocked. Mirrors the inline watchdog in index.html.
 *
 * @returns true when a reload was started.
 */
export function reloadOnceForStaleAssets(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (new RegExp(`[?&]${RETRY_PARAM}=`).test(window.location.search)) return false;

    const now = Date.now();
    const last = Number(/cdcc-retry=(\d+)/.exec(window.name || '')?.[1] ?? 0);
    if (now - last < RETRY_GUARD_MS) return false;

    window.name = `cdcc-retry=${now}`;
    const base = window.location.href.split('#')[0];
    window.location.replace(`${base}${base.includes('?') ? '&' : '?'}${RETRY_PARAM}=${now}`);
    return true;
  } catch {
    return false;
  }
}
