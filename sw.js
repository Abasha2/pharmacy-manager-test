// Notifications only. This worker never answers page requests, so it can never serve an old copy of the page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = null; try { d = e.data ? e.data.json() : null; } catch (x) { /* unreadable: the general line below */ }
  let items = d && Array.isArray(d.items) ? d.items.slice(0, 3) : [];
  if (!items.length) items = [{ title: 'Manager', body: '', tag: 'pm', tab: 'today' }];     // iOS: every push must show something
  const jobs = items.map((it) => self.registration.showNotification(String(it.title || 'Manager'), { body: String(it.body || ''), tag: String(it.tag || 'pm'), renotify: true,
    icon: 'icon-192.png', badge: 'icon-192.png', data: { tab: String(it.tab || 'today') } }));
  if (d && Number.isInteger(d.badge) && self.navigator && 'setAppBadge' in self.navigator) jobs.push((d.badge ? self.navigator.setAppBadge(d.badge) : self.navigator.clearAppBadge()).catch(() => {}));
  e.waitUntil(Promise.all(jobs));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const tab = (e.notification.data && /^[a-z]{1,12}$/.test(e.notification.data.tab) && e.notification.data.tab) || 'today';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    const w = ws.find((c) => c.url.startsWith(self.registration.scope));
    if (!w) return self.clients.openWindow('./#' + tab);
    w.postMessage({ go: tab });
    return w.focus().catch(() => self.clients.openWindow('./#' + tab));
  }));
});
