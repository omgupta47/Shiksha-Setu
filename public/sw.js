/* ==========================================================================
   SHIKSHA SETU - SERVICE WORKER FOR OFFLINE LEARNING & CACHE API
   Network First Strategy with Automatic Cache Busting
   ========================================================================== */

const CACHE_NAME = 'shiksha-setu-cache-v10';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './css/style.css',
  './js/api.js',
  './js/sync.js',
  './js/data.js',
  './js/language.js',
  './js/accessibility.js',
  './js/progress.js',
  './js/quiz.js',
  './js/builder.js',
  './js/app.js',
  './js/modules.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS_TO_CACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('shiksha-setu-cache-') && key !== CACHE_NAME)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  const path = request.mode === 'navigate' ? './index.html' : '.' + url.pathname;
  if (!ASSETS_TO_CACHE.includes(path)) return;
  event.respondWith(fetch(request).catch(async () =>
    (await (await caches.open(CACHE_NAME)).match(path)) || Response.error()));
});
