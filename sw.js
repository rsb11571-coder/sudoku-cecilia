const CACHE = 'cecilia-pwa-v1.1';
const FILES = ['./','./index.html','./style.css','./engine.js','./app.js','./pwa.js','./manifest.webmanifest','./assets/logo.png','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('cecilia-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 const req = e.request;
 if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
 e.respondWith((async () => {
   const cache = await caches.open(CACHE);
   if (req.mode === 'navigate') {
     try { const res = await fetch(req); if (res.ok) return res; } catch (_) {}
     return (await cache.match('./index.html')) || Response.error();
   }
   return (await cache.match(req)) || fetch(req);
 })());
});
