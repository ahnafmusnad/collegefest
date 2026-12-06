import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function setup() {
  const html = readFileSync('index.html', 'utf8');
  const script = html.match(/<script>\s*(\(function \(\) \{[\s\S]*?)<\/script>/)[1];
  const shell = { style: {} }, heading = {}, message = {}, actions = { style: {} };
  const entry = { src: 'https://example.org/assets/index.js' };
  let mounted = false, handler;
  const elements = { root: { contains: node => !mounted && node === shell }, 'browser-support-shell': shell, 'support-heading': heading, 'support-message': message, 'static-action-buttons': actions };
  const document = { getElementById: id => elements[id] || null, querySelectorAll: () => [entry] };
  const window = { location: { href: 'https://example.org/', host: 'example.org', pathname: '/', search: '', protocol: 'https:' }, addEventListener: (name, cb, capture) => { assert.equal(name, 'error'); assert.equal(capture, true); handler = cb; } };
  vm.runInNewContext(script, { window, document, navigator: { userAgent: 'Chrome' }, sessionStorage: { getItem: () => null }, setTimeout });
  return { shell, heading, entry, handler, mount: () => { mounted = true; } };
}

test('only application entry failures before startup show the fallback', () => {
  const app = setup();
  app.handler({ filename: 'chrome-extension://extension/content.js', target: {} });
  assert.notEqual(app.shell.style.display, 'flex');
  app.handler({ target: { src: 'https://example.org/images/missing.png' } });
  assert.notEqual(app.shell.style.display, 'flex');
  app.handler({ target: app.entry });
  assert.equal(app.shell.style.display, 'flex');
  assert.equal(app.heading.textContent, 'Unable to load the website');
});

test('entry errors after startup do not show the fallback', () => {
  const app = setup();
  app.mount();
  app.handler({ filename: app.entry.src });
  assert.notEqual(app.shell.style.display, 'flex');
});

test('in-app browsers see the website, not the shell, while JS starts fine', () => {
  const html = readFileSync('index.html', 'utf8');
  const script = html.match(/<script>\s*(\(function \(\) \{[\s\S]*?)<\/script>/)[1];
  const shell = { style: {} }, heading = {}, message = {}, actions = { style: {} };
  const entry = { src: 'https://example.org/assets/index.js' };
  const document = { getElementById: id => ({ root: { contains: node => node === shell }, 'browser-support-shell': shell, 'support-heading': heading, 'support-message': message, 'static-action-buttons': actions }[id] || null), querySelectorAll: () => [entry] };
  const window = { location: { href: 'https://example.org/', host: 'example.org', pathname: '/', search: '', protocol: 'https:' }, addEventListener: () => {} };
  const uas = ['Mozilla/5.0 (iPhone) Instagram 300.0', 'Mozilla/5.0 (Linux; Android 13; wv) Chrome/120', 'Mozilla/5.0 Chrome/120 Safari/537.36'];
  for (const ua of uas) {
    shell.style = {};
    vm.runInNewContext(script, { window, document, navigator: { userAgent: ua }, sessionStorage: { getItem: () => null }, setTimeout });
    assert.notEqual(shell.style.display, 'flex', `${ua} should not see the shell`);
  }
});
