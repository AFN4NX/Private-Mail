/* PrivateMail Service Worker — static shell only; never cache private mail/API data. */
'use strict';
const VERSION = 'privatemail-shell-v79';
const ASSETS = [
  '/assets/orbit-borders.css?v=5','/assets/card-motion.js?v=1',
  '/assets/animated-icons.css?v=5','/assets/animated-icons.js?v=9',
  '/assets/compact-builder.css?v=14','/assets/confirmation-robot.css?v=1',
  '/assets/confirmation-robot.js?v=2','/assets/login.css?v=4','/assets/login.js?v=3',
  '/assets/migration.css?v=1','/assets/address-cards.css?v=9',
  '/assets/settings.css?v=11','/assets/settings.js?v=4','/assets/tokens.css?v=10',
  '/assets/app.css?v=15','/assets/mobile.css?v=11','/assets/magic-nav.css?v=15',
  '/assets/features.css?v=26','/assets/app.js?v=24','/assets/features.js?v=32',
  '/assets/navigation.js?v=13','/assets/pwa.js?v=16',
  '/assets/icons/icon-192.png','/assets/icons/icon-512.png',
  '/assets/icons/icon-maskable.png','/assets/icons/apple-touch-icon.png',
  '/offline.html'
];
const ALLOWED = new Set(ASSETS);
const SHELL_PREFIX = 'privatemail-shell-';

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith(SHELL_PREFIX) && key !== VERSION).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // API responses may contain private email, session, and account data: network only.
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }
  if (request.method !== 'GET') return;

  // Never cache authenticated HTML pages or navigation responses.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request, { cache: 'no-store' }).catch(() => caches.match('/offline.html')));
    return;
  }

  const cacheKey = url.pathname + url.search;
  const isFont = url.pathname.startsWith('/assets/fonts/') && /\.(?:woff2?|ttf|otf)$/i.test(url.pathname);
  if (!ALLOWED.has(cacheKey) && !isFont) return;

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = await cache.match(request);
    const refresh = fetch(request, { cache: 'no-cache' }).then(response => {
      if (response && response.ok && !response.redirected) cache.put(request, response.clone()).catch(() => {});
      return response;
    }).catch(() => null);

    if (cached) {
      event.waitUntil(refresh.then(() => undefined));
      return cached;
    }
    const response = await refresh;
    return response || Response.error();
  })());
});
