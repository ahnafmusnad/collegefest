/**
 * Exercises src/lib/visibility.ts — the shared "is this on screen?" watcher
 * behind every scroll-reveal and count-up on the site.
 *
 *   node scripts/visibility.test.mjs
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

let failures = 0;
const check = (label, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const dom = new JSDOM('<!doctype html><div id="el"></div>', {
  url: 'https://carnavaldacc.site/',
  pretendToBeVisual: true, // gives us requestAnimationFrame
});
const { window } = dom;
globalThis.window = window;
globalThis.document = window.document;
// The module uses the browser globals directly, as it does in the page.
globalThis.requestAnimationFrame = window.requestAnimationFrame.bind(window);
globalThis.cancelAnimationFrame = window.cancelAnimationFrame.bind(window);

/** Element whose rect we control: `top` is its distance from the viewport top. */
function makeElement(top, height = 100) {
  const el = window.document.getElementById('el');
  el.getBoundingClientRect = () => ({
    top,
    bottom: top + height,
    left: 0,
    right: 300,
    width: 300,
    height,
    x: 0,
    y: top,
  });
  return el;
}

/** A fake IntersectionObserver whose behaviour each test decides. */
function installObserver(behaviour) {
  const instances = [];
  class FakeIntersectionObserver {
    constructor(callback, options) {
      this.callback = callback;
      this.options = options;
      this.observed = [];
      this.disconnected = false;
      instances.push(this);
    }
    observe(target) {
      this.observed.push(target);
      behaviour?.(this);
    }
    disconnect() {
      this.disconnected = true;
    }
    trigger(entries) {
      this.callback(entries, this);
    }
  }
  globalThis.IntersectionObserver = FakeIntersectionObserver;
  window.IntersectionObserver = FakeIntersectionObserver;
  return instances;
}

const intersecting = (target) => ({ isIntersecting: true, target });

const { watchVisibility } = await import(path.join(root, 'src/lib/visibility.ts'));

console.log('visibility watcher\n');

// 1. Working observer: the callback gets the entry, the fallback stays quiet.
{
  let observer;
  const instances = installObserver((instance) => {
    observer = instance;
  });
  const el = makeElement(5000); // far below the fold
  const seen = [];
  const stop = watchVisibility(el, { threshold: 0.15, bottomInset: 40, fallbackDelayMs: 20 }, (entry) =>
    seen.push(entry)
  );
  check('observer options mirror the call', observer.options.threshold === 0.15 && observer.options.rootMargin === '0px 0px -40px 0px', JSON.stringify(observer.options));
  check('nothing fires while below the fold', seen.length === 0);
  observer.trigger([intersecting(el)]);
  check('observer entry is passed through', seen.length === 1 && seen[0]?.isIntersecting === true);
  check('observer is disconnected after firing', observer.disconnected === true);
  await sleep(60);
  check('fallback never fires after the observer did', seen.length === 1);
  stop();
  void instances;
}

// 2. Observer exists but stays silent while the element is on screen.
{
  installObserver(() => {});
  const el = makeElement(100); // on screen
  const seen = [];
  const stop = watchVisibility(el, { threshold: 0.15, fallbackDelayMs: 20 }, (entry) => seen.push(entry));
  check('silent observer: nothing before the grace period', seen.length === 0);
  await sleep(60);
  check('silent observer: fallback reveals on-screen content', seen.length === 1 && seen[0] === null);
  stop();
}

// 3. Silent observer, element below the fold: revealed when scrolled to.
{
  installObserver(() => {});
  const el = makeElement(5000);
  const seen = [];
  const stop = watchVisibility(el, { threshold: 0.15, fallbackDelayMs: 20 }, (entry) => seen.push(entry));
  await sleep(60);
  check('off-screen content stays hidden', seen.length === 0);
  el.getBoundingClientRect = () => ({ top: 200, bottom: 300, left: 0, right: 300, width: 300, height: 100, x: 0, y: 200 });
  window.dispatchEvent(new window.Event('scroll'));
  await sleep(50); // rAF + frame
  check('scrolling into view reveals it', seen.length === 1 && seen[0] === null);
  stop();
}

// 4. No IntersectionObserver at all (old WebView).
{
  delete globalThis.IntersectionObserver;
  delete window.IntersectionObserver;
  const el = makeElement(300);
  const seen = [];
  const stop = watchVisibility(el, { threshold: 0.4 }, (entry) => seen.push(entry));
  check('no observer: on-screen element is revealed immediately', seen.length === 1 && seen[0] === null);
  stop();
}
{
  delete globalThis.IntersectionObserver;
  delete window.IntersectionObserver;
  const el = makeElement(5000);
  const seen = [];
  const stop = watchVisibility(el, { threshold: 0.4, fallbackDelayMs: 20 }, (entry) => seen.push(entry));
  check('no observer: off-screen element waits', seen.length === 0);
  el.getBoundingClientRect = () => ({ top: 400, bottom: 500, left: 0, right: 300, width: 300, height: 100, x: 0, y: 400 });
  await sleep(2150); // the slow poll catches a layout shift with no scroll
  check('no observer: poll catches a layout shift', seen.length === 1);
  stop();
}

// 5. Threshold + bottom inset are honoured by the geometry check.
{
  delete globalThis.IntersectionObserver;
  // Viewport is 768 tall; with a 40px bottom inset the window ends at 728, so
  // an element at top 700 shows 28 of its 100px — under a 40% threshold.
  const el = makeElement(700, 100);
  const seen = [];
  const stop = watchVisibility(el, { threshold: 0.4, bottomInset: 40, fallbackDelayMs: 10 }, (entry) => seen.push(entry));
  await sleep(30);
  check('bottom inset + threshold respected (28% visible → hidden)', seen.length === 0);
  el.getBoundingClientRect = () => ({ top: 600, bottom: 700, left: 0, right: 300, width: 300, height: 100, x: 0, y: 600 });
  window.dispatchEvent(new window.Event('resize'));
  await sleep(50);
  check('resize re-checks', seen.length === 1);
  stop();
}

// 6. display:none (zero rect) is never "on screen".
{
  delete globalThis.IntersectionObserver;
  const el = makeElement(0, 0);
  el.getBoundingClientRect = () => ({ top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0, x: 0, y: 0 });
  const seen = [];
  const stop = watchVisibility(el, { threshold: 0.15, fallbackDelayMs: 10 }, (entry) => seen.push(entry));
  await sleep(40);
  check('hidden element is not revealed', seen.length === 0);
  stop();
}

// 7. Cleanup: nothing fires after stop(), even when the observer reports late.
{
  let observer;
  installObserver((instance) => {
    observer = instance;
  });
  const el = makeElement(5000);
  const seen = [];
  const stop = watchVisibility(el, { threshold: 0.15, fallbackDelayMs: 20 }, (entry) => seen.push(entry));
  stop();
  observer.trigger([intersecting(el)]);
  await sleep(60);
  check('no callback after cleanup', seen.length === 0);
}

console.log(failures === 0 ? '\nAll visibility-watcher checks passed.' : `\n${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
