/* ==========================================================================
   منصة الميكنة الزراعية — Service Worker (العمل بدون إنترنت)
   غيّر VERSION مع كل نشر عشان الملفات الجديدة تتحمّل والكاش القديم يتمسح.
   ========================================================================== */
var VERSION = 'mz-2026-12-25-v13';
var CACHE = 'mechanization-' + VERSION;

var PRECACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './i18n.js',
  './i18n-en.js',
  './data.js',
  './review.js',
  './diagrams.js',
  './diagrams/fig1.webp',
  './diagrams/fig2.webp',
  './diagrams/crop-care-harvest.svg',
  './diagrams/field-capacity-idea.svg',
  './diagrams/hitching.svg',
  './diagrams/implements-classification.svg',
  './diagrams/power-flow.svg',
  './diagrams/primary-tillage.svg',
  './diagrams/secondary-tillage.svg',
  './diagrams/select-power-steps.svg',
  './diagrams/sowing-planting.svg',
  './diagrams/steam-tractor.svg',
  './diagrams/structure-drive.svg',
  './diagrams/tractor-types.svg',
  './diagrams/transmission-2wd.svg',
  './diagrams/transmission-4wd.svg',
  './diagrams/worked-example.svg'
];

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    var c = await caches.open(CACHE);
    await c.addAll(PRECACHE.map(function (u) { return new Request(u, { cache: 'reload' }); }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) {
      return k === CACHE ? Promise.resolve() : caches.delete(k);
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* صفحات: من الشبكة لو موجودة، ومن الكاش لو مفيش نت */
  if (req.mode === 'navigate') {
    e.respondWith((async function () {
      try {
        var fresh = await fetch(req);
        var c1 = await caches.open(CACHE);
        c1.put('./index.html', fresh.clone());
        return fresh;
      } catch (err) {
        var c2 = await caches.open(CACHE);
        return (await c2.match('./index.html')) || (await c2.match('./')) || Response.error();
      }
    })());
    return;
  }

  /* الملفات: من الكاش الأول، والتحديث في الخلفية */
  e.respondWith((async function () {
    var c = await caches.open(CACHE);
    var hit = await c.match(req, { ignoreSearch: true });
    if (hit) {
      fetch(req).then(function (r) { if (r && r.ok) c.put(req, r.clone()); }).catch(function () {});
      return hit;
    }
    try {
      var r2 = await fetch(req);
      if (r2 && r2.ok) c.put(req, r2.clone());
      return r2;
    } catch (err2) {
      return new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});
