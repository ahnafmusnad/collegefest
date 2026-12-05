import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const code = await readFile('public/qna-push-sw.js', 'utf8');

test('push shows a generic notification and click opens the local Q&A', async () => {
  const handlers = {};
  let notification;
  let opened;
  const self = {
    location: { origin: 'https://example.com' },
    addEventListener: (name, handler) => { handlers[name] = handler; },
    registration: { showNotification: async (title, options) => { notification = { title, options }; } },
    clients: { matchAll: async () => [], openWindow: async url => { opened = url; } },
  };
  vm.runInNewContext(code, { self, URL });
  let pending;
  handlers.push({ waitUntil: promise => { pending = promise; } });
  await pending;
  assert.equal(notification.title, 'Your question has been answered');
  assert.doesNotMatch(notification.options.body, /private/i);
  let closed = false;
  handlers.notificationclick({ notification: { data: notification.options.data, close: () => { closed = true; } }, waitUntil: promise => { pending = promise; } });
  await pending;
  assert.equal(closed, true);
  assert.equal(opened, 'https://example.com/qna');
});
