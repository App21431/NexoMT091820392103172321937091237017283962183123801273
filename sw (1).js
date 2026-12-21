/* =====================================================================
   NexoMT — Service Worker
   Navegación: red primero, caché como respaldo.
   Recursos: caché primero, red como respaldo.
   Al cambiar archivos, subir VERSION para propagar la actualización.
   ===================================================================== */

var VERSION = 'nexomt-v0.4.6';
var CACHE = VERSION;

var PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/nexomt-favicon-32.png',
  'icons/nexomt-apple-touch.png',
  'icons/nexomt-192.png',
  'icons/nexomt-384.png',
  'icons/nexomt-512.png',
  'icons/nexomt-maskable-512.png',
  'covers/lengua-1.jpg',
  'covers/lengua-2.jpg',
  'covers/ingles-a1plus.jpg',
  'covers/precalculo-1.jpg',
  'covers/precalculo-2.jpg',
  'covers/ciencia-1.jpg',
  'covers/ciudadania-1.jpg',
  'covers/sec36-el-aleph.jpg',
  'covers/sec36-el-libro-de-arena.jpg',
  'covers/sec36-la-gallina-degollada.jpg',
  'covers/sec36-el-espejo-africano.jpg',
  'covers/sec36-mi-planta-de-naranja-lima.jpg',
  'covers/sec36-los-ojos-del-perro-siberiano.jpg',
  'covers/sec36-1984.jpg',
  'covers/sec36-la-metamorfosis.png',
  'covers/sec36-el-eternauta.jpg',
  'covers/lic-jc-collection.svg',
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE) return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        return response;
      }).catch(function () {
        return caches.match(request).then(function (hit) {
          return hit || caches.match('index.html');
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(function (hit) {
      if (hit) return hit;
      return fetch(request).then(function (response) {
        if (response && response.status === 200 && response.type === 'basic') {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      });
    })
  );
});
