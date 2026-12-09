const root = new URL(self.registration.scope);
const index = new URL('index.html', root);
const prefix = 'ufar-mobile:' + root.href + ':';
const cacheName = prefix + 'server-auth-20261209-v11';
const assets = ['index.html', 'app.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'style.css', 'academics.css', 'auth.css', 'academic-data.js', 'academics.js', 'verified-weights.js', 'masters-catalog.js', 'translations.js', 'page-navigation.js', 'curriculum.js', 'shared.js', 'auth.js?v=11', 'year-one-gpa.js', 'weighted-gpa-core.js', 'catalog-workbook.js', 'multi-year-gpa.js', 'course-planner.js', 'numeric-input.js', 'app.js', 'offline.js']
  .map(path => new URL(path, root).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, {cache: 'reload', credentials: 'omit'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const oldCaches = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== cacheName);
    await Promise.all(oldCaches.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== root.origin) return;
  const isEntry = url.pathname === root.pathname || url.pathname === index.pathname;
  if (request.mode === 'navigate' && isEntry) {
    event.respondWith((async () => {
      try {
        const online = await fetch(request);
        if (online.ok || online.status < 500) return online;
      } catch { /* Use the installed copy when disconnected. */ }
      const cache = await caches.open(cacheName);
      return await cache.match(index.href) || Response.error();
    })());
  } else if (assets.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return await cache.match(url.href) || fetch(request);
    })());
  }
});
