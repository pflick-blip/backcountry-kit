// Offline cache. Bump CACHE when you change any file so phones pick up the update.
const CACHE = 'backcountry-kit-v7';
const FILES = ['./', './index.html', './knots.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './knots-img/bowline-steps.png', './knots-img/bowline.svg', './knots-img/clinch.jpg', './knots-img/clove.svg', './knots-img/dfisher.svg', './knots-img/fig8.jpg', './knots-img/halfhitches.svg', './knots-img/palomar-steps.jpg', './knots-img/prusik.jpg', './knots-img/slip.svg', './knots-img/surgeonloop.svg', './knots-img/tautline-steps.jpg', './knots-img/tautline.jpg', './knots-img/timber.png', './knots-img/trucker.jpg', './knots-img/uni-steps.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Stale-while-revalidate: always answer instantly from the cache (works with zero signal),
// and quietly refresh the cached copy when a connection is available, so edits arrive on the next open.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(cache => cache.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(res => { if (res && res.ok && new URL(e.request.url).origin === location.origin) cache.put(e.request, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return net.then(res => res || (e.request.mode === 'navigate' ? cache.match('./index.html') : Response.error()));
  })));
});
