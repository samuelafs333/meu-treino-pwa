const CACHE_NAME = 'meu-treino-v4';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon.png',
  './img/a1.jpg',
  './img/a2.jpg',
  './img/a3.jpg',
  './img/a4.jpg',
  './img/a5.jpg',
  './img/a6.svg',
  './img/b1.jpg',
  './img/b2.jpg',
  './img/b3.jpg',
  './img/b4.jpg',
  './img/b5.jpg',
  './img/b6.jpg',
  './img/b7.svg',
  './img/c0.jpg',
  './img/c1.jpg',
  './img/c2.jpg',
  './img/c3.svg',
  './img/c4.svg',
  './img/d1.svg',
  './img/d2.svg',
  './img/d3.svg',
  './img/d5.svg',
  './img/e1.svg',
  './img/e2.svg',
  './img/e3.svg',
  './img/e4.svg',
  './img/e5.svg',
  './img/e6.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
