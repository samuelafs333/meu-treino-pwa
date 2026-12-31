const CACHE_NAME = 'meu-treino-v16';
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
  './img/a6.jpg',
  './img/b1.jpg',
  './img/b3.jpg',
  './img/b4.jpg',
  './img/b5.jpg',
  './img/b7.jpg',
  './img/c3.jpg',
  './img/c4.jpg',
  './img/d2.jpg',
  './img/d5.jpg',
  './img/e2.jpg',
  './img/e3.jpg',
  './img/e4.jpg',
  './img/e5.jpg',
  './img/m_supino_reto.jpg',
  './img/m_elev_lateral.jpg',
  './img/m_rosca_maquina.jpg',
  './img/m_antebraco_inversa.jpg',
  './img/m_desenv_maquina.jpg',
  './img/m_triceps_maquina.jpg',
  './img/m_rosca_martelo_polia.jpg',
  './img/m_rosca_punho_polia.jpg'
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
