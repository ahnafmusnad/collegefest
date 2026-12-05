/* This worker contains no question text or answer: notifications stay private. */
self.addEventListener('push', event => {
  event.waitUntil(self.registration.showNotification('Your question has been answered', {
    body: 'Open Carnaval to read the Council’s reply.',
    icon: '/carnaval-loader.webp',
    tag: 'cdcc-qna-answer',
    data: { url: '/qna' },
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const url = new URL(event.notification.data?.url || '/qna', self.location.origin).href;
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const existing = windows.find(client => new URL(client.url).origin === self.location.origin);
    if (existing) { await existing.navigate(url); return existing.focus(); }
    return self.clients.openWindow(url);
  })());
});
