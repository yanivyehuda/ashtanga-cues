// DEV MODE service worker (remove before testers).
// GitHub Pages sends "Cache-Control: max-age=600"; this worker skips the
// browser cache for every same-origin GET so each reload gets the latest files.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req.url, { cache: 'no-store', credentials: 'same-origin' })
      .catch(() => fetch(req))
  );
});
