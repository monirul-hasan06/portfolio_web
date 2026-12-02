const CACHE = 'monirul-portfolio-v17-offline-navigation';
const CORE = [
  '/',
  '/index.html',
  '/assets/css/styles.css',
  '/assets/js/app.js',
  '/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
  '/assets/fonts/sora-latin-wght-normal.woff2',
  '/assets/images/profile.webp',
  '/assets/images/og-image.svg',
  '/assets/images/previews/preview-frame.svg',
  '/assets/images/favicon.svg',
  '/assets/images/favicon.png',
  '/assets/images/apple-touch-icon.png',
  '/assets/images/icon-maskable.svg',
  '/assets/docs/Monirul-Hasan-Mithu-CV.pdf'
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => {
      if (event.request.mode === 'navigate') return caches.match('/index.html');
      return Response.error();
    }))
  );
});
