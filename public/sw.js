// Retire the legacy Vite portfolio service worker. It used to intercept every
// same-origin request and could keep mobile browsers on an outdated app shell.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await caches.delete('zunoon-portfolio-v1');
    await self.registration.unregister();
  })());
});
