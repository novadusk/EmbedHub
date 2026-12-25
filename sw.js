// EmbedHub Service Worker
// 1. Serves the user-selected verified HTML snapshot when using the built-in updater.
// 2. Always bypasses /api/ and /__auth/ so self-hosted Cloudflare Pages sync & auth stay fresh.
const base = self.registration.scope;
const entry = new URL('index.html', base).href;
const store = 'EmbedHub:reader:' + base;

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/__auth/')) return;
  if (req.mode !== 'navigate') return;
  const address = url.origin + url.pathname;
  if (address !== base && address !== entry) return;
  event.respondWith((async () => {
    try {
      const cached = await caches.match(entry, { cacheName: store });
      if (cached) return cached;
    } catch { /* Storage unavailable. Fall back to network. */ }
    return fetch(req);
  })());
});
