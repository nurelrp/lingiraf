// Есть интернет – берём свежее и запоминаем. Нет – отдаём запомненное.
const CACHE = 'lingiraf';
const FILES = [
  './',
  'flutter_bootstrap.js',
  'main.dart.js',
  'manifest.json',
  'icons/Icon-192.png',
  'canvaskit/canvaskit.js',
  'canvaskit/canvaskit.wasm',
  'assets/AssetManifest.bin.json',
  'assets/FontManifest.json',
  'assets/fonts/MaterialIcons-Regular.otf',
  'assets/fonts/fallback/Roboto-Regular.ttf',
  'assets/assets/courses/en.json',
  'assets/assets/courses/ky.json',
  'assets/assets/courses/tr.json',
  'assets/assets/courses/ko.json',
  'assets/assets/courses/zh.json',
  'assets/assets/courses/en.ky.json',
  'assets/assets/courses/ky.en.json',
  'assets/assets/courses/tr.ky.json',
  'assets/assets/courses/tr.en.json',
  'assets/assets/courses/ko.ky.json',
  'assets/assets/courses/ko.en.json',
  'assets/assets/courses/zh.ky.json',
  'assets/assets/courses/zh.en.json',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});
self.addEventListener('activate', (event) => event.waitUntil(clients.claim()));
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(event.request);
      if (fresh.ok) event.waitUntil(cache.put(event.request, fresh.clone()));
      return fresh;
    } catch (error) {
      const saved = await cache.match(event.request, { ignoreSearch: true });
      if (saved) return saved;
      throw error;
    }
  })());
});
