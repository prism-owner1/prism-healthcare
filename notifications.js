(function (global) {
  'use strict';
  var swPromise = null;
  function supported() { return 'Notification' in global; }
  function permission() { return supported() ? Notification.permission : 'unsupported'; }
  function registerSw() {
    if (!('serviceWorker' in navigator)) return Promise.resolve(null);
    if (!swPromise) swPromise = navigator.serviceWorker.register('sw.js').catch(function () { return null; });
    return swPromise;
  }
  function urlBase64ToUint8Array(base64String) {
    var padding = '='.repeat((4 - base64String.length % 4) % 4);
    var base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    var raw = atob(base64);
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function saveSubscription(subscription, meta) {
    meta = meta || {};
    try { localStorage.setItem('prism_push_subscription', JSON.stringify(subscription)); } catch (e) {}
    var payload = { action: 'savePushSubscription', subscription: subscription, role: meta.role || '', phone: meta.phone || '', patientId: meta.patientId || '', username: meta.username || '', userAgent: navigator.userAgent || '' };
    if (typeof global.syncToBackend === 'function' && meta.role === 'staff') return global.syncToBackend(payload).catch(function () { return null; });
    if (typeof meta.api === 'function') return meta.api(payload).catch(function () { return null; });
    return Promise.resolve(null);
  }
  function subscribe(meta) {
    return registerSw().then(function (reg) {
      if (!reg || !reg.pushManager) return null;
      return reg.pushManager.getSubscription().then(function (existing) {
        if (existing) return saveSubscription(existing.toJSON(), meta).then(function () { return existing; });
        var key = global.PRISM_VAPID_PUBLIC_KEY || '';
        if (!key) return null;
        return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(key) })
          .then(function (sub) { return saveSubscription(sub.toJSON(), meta).then(function () { return sub; }); });
      }).catch(function () { return null; });
    });
  }
  function enable(meta) {
    if (!supported()) return Promise.resolve('unsupported');
    return Notification.requestPermission().then(function (result) {
      if (result === 'granted') return registerSw().then(function () { return subscribe(meta || {}); }).then(function () { return result; });
      return result;
    }).catch(function () { return permission(); });
  }
  function show(title, body, url, tag, extra) {
    if (!supported() || Notification.permission !== 'granted') return Promise.resolve(false);
    extra = extra || {};
    var options = { body: body || '', tag: tag || 'prism-notification', renotify: true, requireInteraction: !!extra.requireInteraction, data: Object.assign({ url: url || location.href }, extra.data || {}) };
    if (extra.actions && extra.actions.length) {
      var max = (typeof Notification !== 'undefined' && Notification.maxActions) ? Notification.maxActions : extra.actions.length;
      options.actions = extra.actions.slice(0, Math.max(1, max));
    }
    return registerSw().then(function (reg) {
      if (reg && reg.showNotification) return reg.showNotification(title, options).then(function () { return true; });
      var n = new Notification(title, options);
      n.onclick = function () { global.focus(); if (url) location.href = url; n.close(); };
      return true;
    }).catch(function () {
      try {
        var n = new Notification(title, options);
        n.onclick = function () { global.focus(); if (url) location.href = url; n.close(); };
        return true;
      } catch (e) { return false; }
    });
  }
  function newItems(items, seenIds) {
    var seen = {};
    (seenIds || []).forEach(function (id) { seen[String(id)] = true; });
    return (items || []).filter(function (item) { return item && item.id && !seen[String(item.id)]; });
  }
  global.PrismNotify = { supported: supported, permission: permission, enable: enable, show: show, registerSw: registerSw, subscribe: subscribe, newItems: newItems };
  if (typeof module !== 'undefined' && module.exports) module.exports = global.PrismNotify;
})(typeof window !== 'undefined' ? window : globalThis);
