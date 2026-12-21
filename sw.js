// The page selects and verifies the HTML. The worker only serves that selection.
// Restrict navigation handling to this application, never other GitHub Pages projects.
const base = self.registration.scope;
const entry = new URL('index.html', base).href;
const store = 'EmbedHub:reader:' + base;

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.mode !== 'navigate' || req.method !== 'GET') return;
  const url = new URL(req.url);
  const address = url.origin + url.pathname;
  if (address !== base && address !== entry) return;
  event.respondWith((async () => {
    try {
      const cached = await caches.match(entry, {cacheName: store});
      if (cached) return cached;
    } catch { /* Storage unavailable. Use the normal website. */ }
    return fetch(req);
  })());
});
