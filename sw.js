const CACHE = 'palestra', FILE = ['./', 'index.html', 'locale.js', 'xlsx.full.min.js', 'figtree.woff2', 'manifest.webmanifest', 'icona-180.png', 'icona-192.png', 'icona-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
/* Risponde dalla cache e intanto la aggiorna: una versione nuova si vede alla seconda apertura. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const salvata = await c.match(e.request);
    const rete = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!salvata) return rete;
    e.waitUntil(rete.catch(() => {}));
    return salvata;
  }));
});
