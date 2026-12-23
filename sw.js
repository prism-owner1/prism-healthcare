self.addEventListener('install', function (event) { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { body: event.data ? event.data.text() : '' }; }
  var title = data.title || 'Prism Physiotherapy';
  var options = { body: data.body || 'You have a new update.', tag: data.tag || 'prism-notification', renotify: true, data: { url: data.url || './pms.html#appointments' } };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('message', function (event) {
  var data = event.data || {};
  if (data.type !== 'SHOW_NOTIFICATION') return;
  event.waitUntil(self.registration.showNotification(data.title || 'Prism Physiotherapy', {
    body: data.body || '', tag: data.tag || 'prism-notification', renotify: true, data: { url: data.url || './pms.html#appointments' }
  }));
});
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var target = (event.notification.data && event.notification.data.url) || './pms.html#appointments';
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clients) {
    for (var i = 0; i < clients.length; i++) {
      if ('focus' in clients[i]) {
        if ('navigate' in clients[i]) clients[i].navigate(target);
        return clients[i].focus();
      }
    }
    if (self.clients.openWindow) return self.clients.openWindow(target);
  }));
});
