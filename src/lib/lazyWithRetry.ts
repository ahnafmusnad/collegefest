import { lazy, type ComponentType } from 'react';
import { reloadOnceForStaleAssets } from './reloadGuard';

/* eslint-disable @typescript-eslint/no-explicit-any */
type ModuleLoader<T extends ComponentType<any>> = () => Promise<{ default: T }>;

/** Backoff before the 2nd and 3rd attempt. */
const RETRY_DELAYS_MS = [600, 1800];

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * `React.lazy` with a safety net for the two ways a code-split route goes
 * missing — both common in Instagram/Facebook in-app browsers:
 *
 *  1. a flaky mobile connection drops the chunk request → retry twice;
 *  2. the document was loaded before the latest deploy, so the hashed chunk it
 *     asks for no longer exists → reload once to pick up the fresh HTML.
 *
 * If neither helps, the error reaches the page <ErrorBoundary>, which offers
 * Reload / Open-in-browser instead of a dead end.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  loader: ModuleLoader<T>,
  label: string
) {
  return lazy(async () => {
    let lastError: unknown;

    for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt += 1) {
      try {
        return await loader();
      } catch (error) {
        lastError = error;
        console.warn(`[cdcc] "${label}" failed to load (attempt ${attempt + 1})`, error);
        if (attempt < RETRY_DELAYS_MS.length) await wait(RETRY_DELAYS_MS[attempt]);
      }
    }

    if (reloadOnceForStaleAssets()) {
      // Keep Suspense on its fallback while the reload happens; if the
      // navigation is blocked, surface the error instead of hanging forever.
      await wait(4000);
    }

    throw lastError;
  });
}
