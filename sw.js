// Service worker mínimo del Portal Nini: permite instalarlo como app. Siempre trae la versión publicada.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(clients.claim()));
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request).catch(() =>
    new Response('Sin conexión. Intentá de nuevo cuando tengas internet.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  ));
});
