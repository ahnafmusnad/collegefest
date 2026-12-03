/**
 * Exercises the inline boot watchdog from index.html in a fake DOM.
 *
 *   node scripts/boot-watchdog.test.mjs               # source index.html
 *   node scripts/boot-watchdog.test.mjs dist/index.html   # built output
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.resolve(root, process.argv[2] ?? 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
console.log(`boot watchdog — ${path.relative(root, htmlPath)}\n`);

const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
if (inlineScripts.length !== 1) throw new Error(`expected 1 inline <script>, found ${inlineScripts.length}`);
const source = inlineScripts[0];

// ES5-only syntax check: parse with the oldest grammar we can ask for.
new Function(source);

let failures = 0;
const check = (label, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
};

const ANDROID_UA =
  'Mozilla/5.0 (Linux; Android 9; SM-J400F) AppleWebKit/537.36 Chrome/83.0.4103.101 Mobile Safari/537.36 Instagram 250.0.0.21.109';

/**
 * jsdom's `window.location` cannot be redefined, so the watchdog gets a proxy
 * that swaps in a fake location (and a writable `name`).
 */
function boot({ userAgent = ANDROID_UA, source: src = source, timeoutMs } = {}) {
  const dom = new JSDOM(html, { url: 'https://carnavaldacc.site/clubs' });
  const { window } = dom;
  const calls = [];
  const location = {
    href: 'https://carnavaldacc.site/clubs',
    search: '',
    host: 'carnavaldacc.site',
    pathname: '/clubs',
    protocol: 'https:',
    replace: (url) => calls.push(['replace', url]),
    reload: () => calls.push(['reload']),
  };
  const name = { value: '' };
  const proxied = new Proxy(window, {
    get(target, prop) {
      if (prop === 'location') return location;
      if (prop === 'name') return name.value;
      const value = Reflect.get(target, prop);
      return typeof value === 'function' ? value.bind(target) : value;
    },
    set(target, prop, value) {
      if (prop === 'name') { name.value = value; return true; }
      return Reflect.set(target, prop, value);
    },
  });
  Object.defineProperty(window.navigator, 'userAgent', { value: userAgent, configurable: true });
  const code = timeoutMs ? src.replace('var BOOT_TIMEOUT_MS = 12000;', `var BOOT_TIMEOUT_MS = ${timeoutMs};`) : src;
  // `new Function` has no DOM globals of its own, so hand the script the ones
  // it reaches for (a browser resolves them on `window`).
  const run = new Function(
    'window', 'document', 'navigator', 'MutationObserver', 'Event', 'setTimeout', 'clearTimeout', code
  );
  run(
    proxied, window.document, window.navigator, window.MutationObserver, window.Event,
    window.setTimeout.bind(window), window.clearTimeout.bind(window)
  );
  return { window: proxied, document: window.document, calls, location, name };
}

// 1. Normal hand-over: React commits → splash fades and is removed.
{
  const { window, document } = boot();
  const splash = document.getElementById('cdcc-boot');
  check('splash starts visible', !splash.className.includes('is-ready') && !splash.className.includes('is-failed'));
  window.__cdccBootReady();
  check('explicit signal marks splash ready', splash.className.includes('is-ready'));
  check('splash still in DOM during fade', document.getElementById('cdcc-boot') !== null);
  await new Promise((r) => setTimeout(r, 800));
  check('splash removed after fade', document.getElementById('cdcc-boot') === null);
}

// 2. MutationObserver catch-all: anything appearing in #root hands over.
{
  const { window, document } = boot();
  const splash = document.getElementById('cdcc-boot');
  document.getElementById('root').appendChild(document.createElement('div'));
  await new Promise((r) => setTimeout(r, 20));
  check('content in #root hands over (MutationObserver)', splash.className.includes('is-ready'));
}

// 3. A script that never arrives → exactly one reload, then the escape hatch.
{
  const { window, document, calls, location } = boot();
  const splash = document.getElementById('cdcc-boot');
  const script = document.createElement('script');
  script.src = '/assets/index-abc.js';
  document.head.appendChild(script);
  script.dispatchEvent(new window.Event('error'));
  const replaced = calls.filter(([kind]) => kind === 'replace');
  check('failed script triggers one reload', replaced.length === 1, replaced[0]?.[1]);
  check('reload URL carries the retry marker', /[?&]__cdcc_retry=\d+$/.test(replaced[0]?.[1] ?? ''));
  check('reload URL keeps the path', replaced[0]?.[1].startsWith('https://carnavaldacc.site/clubs?'));

  // After that reload the marker is in the URL: no second reload, show the UI.
  location.href = replaced[0][1];
  location.search = `?__cdcc_retry=${Date.now()}`;
  const script2 = document.createElement('script');
  document.head.appendChild(script2);
  script2.dispatchEvent(new window.Event('error'));
  check('no reload loop on the retry URL', calls.filter(([k]) => k === 'replace').length === 1);
  check('escape hatch shown instead', splash.className.includes('is-failed'));
  const diag = document.getElementById('cdcc-boot__diag').textContent;
  check('diagnostics name the browser', /Chrome 83 · Android 9 · Instagram/.test(diag), diag);
  check('Android gets an Open-in-Chrome button', document.getElementById('cdcc-boot__open').style.display === 'inline-block');
  document.getElementById('cdcc-boot__open').onclick();
  check('Open in Chrome uses an intent:// URL', /^intent:\/\/carnavaldacc\.site\/clubs(\?[^#]*)?#Intent;scheme=https;package=com\.android\.chrome;S\.browser_fallback_url=/.test(location.href), location.href);
  document.getElementById('cdcc-boot__reload').onclick();
  check('Reload button reloads', calls.some(([k]) => k === 'reload'));
}

// 4. window.name guard: a failure right after a reload must not loop either.
{
  const { window, name, document, calls } = boot();
  name.value = `cdcc-retry=${Date.now()}`;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  document.head.appendChild(link);
  link.dispatchEvent(new window.Event('error'));
  check('window.name guard blocks a second reload', calls.length === 0);
  check('escape hatch shown after guarded failure', document.getElementById('cdcc-boot').className.includes('is-failed'));
}

// 5. iOS in-app browser gets the "Open in Safari" hint, no intent button.
{
  const { window, document } = boot({
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 15_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 250.0.0.21.109',
  });
  const link = document.createElement('link');
  document.head.appendChild(link);
  link.dispatchEvent(new window.Event('error'));
  check('iOS: no Open-in-Chrome button', document.getElementById('cdcc-boot__open').style.display === 'none');
  check('iOS: Safari hint', /Open in Safari/.test(document.getElementById('cdcc-boot__text').textContent));
}

// 6. Nothing loads at all: the timeout shows the escape hatch (shortened clock).
{
  const { document } = boot({ timeoutMs: 30 });
  const splash = document.getElementById('cdcc-boot');
  check('no failure before the timeout', !splash.className.includes('is-failed'));
  await new Promise((r) => setTimeout(r, 80));
  check('timeout shows the escape hatch', splash.className.includes('is-failed'));
  check('timeout message is explanatory', /12 seconds|didn/.test(document.getElementById('cdcc-boot__fail').textContent));
}

// 7. If the app rendered anyway, a late timeout must not cover it.
{
  const { document } = boot({ timeoutMs: 30 });
  // e.g. React committed without the signal ever reaching the watchdog.
  document.getElementById('root').innerHTML = '<div>app</div>';
  await new Promise((r) => setTimeout(r, 80));
  const splash = document.getElementById('cdcc-boot');
  check('rendered app is never covered by the failure screen', !splash.className.includes('is-failed'));
  check('rendered app hands the splash over', splash.className.includes('is-ready'));
}

console.log(failures === 0 ? '\nAll boot-watchdog checks passed.' : `\n${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
