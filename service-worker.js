const CACHE_NAME = 'penerbangan-417-v25';
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png',
  '/icons/logo.png',
  '/icons/favicon-32.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL.map(u => new Request(u, { cache: 'reload' })));
    // Cache library 3D saat online agar kunjungan berikutnya lebih tahan gangguan.
    const libraries = [
      'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
      'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js',
      'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/utils/SkeletonUtils.js'
    ];
    await Promise.all(libraries.map(async url => {
      try {
        const response = await fetch(url, { mode: 'cors' });
        if (response.ok) await cache.put(url, response.clone());
      } catch (_) { /* tetap izinkan instalasi jika CDN sedang tidak tersedia */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin || url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'cdn.jsdelivr.net') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const isPage = request.mode === 'navigate' || url.pathname.endsWith('.html');
      // Halaman game: ambil dari internet dulu supaya update langsung terpakai; cache hanya saat offline.
      if (isPage) {
        try {
          const fresh = await fetch(request.url, { cache: 'no-store' });
          if (fresh.ok) cache.put(request, fresh.clone());
          return fresh;
        } catch (_) {
          return (await cache.match(request)) || (await cache.match('/index.html')) || Response.error();
        }
      }
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && (response.ok || response.type === 'opaque')) cache.put(request, response.clone());
        return response;
      } catch (error) {
        if (request.mode === 'navigate') return (await cache.match('/index.html')) || Response.error();
        throw error;
      }
    })());
  }
});
