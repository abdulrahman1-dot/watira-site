// Watira's laptop version installed as an app (from the Microsoft Store, or Edge's «Install»).
// Pages always come from the network, so a new release shows at once. Only when there is no connection does the
// saved «no internet» page show, instead of the browser's own error. Nothing else is cached or touched.
const PAGE = 'offline.html';
const STORE = 'watira-offline-1';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(STORE).then((c) => c.add(PAGE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== STORE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => caches.match(PAGE)));
});
