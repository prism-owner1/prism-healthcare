self.addEventListener('install', function (event) { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
function prismOptions(data) {
  data = data || {};
  var options = {
    body: data.body || 'You have a new update.',
    tag: data.tag || 'prism-notification',
    renotify: true,
    requireInteraction: !!data.requireInteraction,
    data: {
      url: data.url || './pms.html#appointments',
      appointmentsUrl: data.appointmentsUrl || './pms.html#appointments',
      snoozeKey: data.snoozeKey || '',
      kind: data.kind || ''
    }
  };
  if (data.actions && data.actions.length) options.actions = data.actions;
  return options;
}
function prismStoreState(kind, key, value) {
  if (!key || !self.caches) return Promise.resolve(false);
  return self.caches.open('prism-notification-state').then(function (cache) {
    return cache.put(kind + '-' + encodeURIComponent(key), new Response(String(value), { headers: { 'Content-Type': 'text/plain' } }));
  }).then(function () { return true; }).catch(function () { return false; });
}
self.addEventListener('push', function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { body: event.data ? event.data.text() : '' }; }
  event.waitUntil(self.registration.showNotification(data.title || 'Prism Physiotherapy', prismOptions(data)));
});
self.addEventListener('message', function (event) {
  var data = event.data || {};
  if (data.type !== 'SHOW_NOTIFICATION') return;
  event.waitUntil(self.registration.showNotification(data.title || 'Prism Physiotherapy', prismOptions(data)));
});
self.addEventListener('notificationclose', function (event) {
  var data = event.notification.data || {};
  if (data.kind === 'upcoming-session' && data.snoozeKey) {
    event.waitUntil(prismStoreState('dismissed', data.snoozeKey, Date.now()));
  }
});
self.addEventListener('notificationclick', function (event) {
  var data = event.notification.data || {};
  var action = event.action || '';
  event.notification.close();
  if (action === 'snooze' && data.snoozeKey) {
    var until = Date.now() + 10 * 60 * 1000;
    event.waitUntil(prismStoreState('snooze', data.snoozeKey, until).then(function () {
      return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clients) {
        clients.forEach(function (client) {
          try { client.postMessage({ type: 'PRISM_NOTIFICATION_SNOOZE', key: data.snoozeKey, until: until }); } catch (e) {}
        });
      });
    }));
    return;
  }
  var target = action === 'appointments' ? (data.appointmentsUrl || './pms.html#appointments') : (data.url || './pms.html#appointments');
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
