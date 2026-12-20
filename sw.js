// Rubric Builder service worker (Task 43: offline support).
// Keeps a copy of the page and the templates on the device after the first
// online visit, so Rubric Builder opens again without internet.
// Bump CACHE_NAME whenever index.html or templates.js changes in a way
// offline users must get; old caches are deleted on activate.
var CACHE_NAME = 'rubric-builder-v43';
var ASSETS = ['./', './index.html', './templates.js'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        return name === CACHE_NAME ? null : caches.delete(name);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    // Page loads: newest version first when online, saved copy when offline.
    event.respondWith(
      fetch(request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put('./index.html', copy);
        });
        return response;
      }).catch(function () {
        return caches.match('./index.html', { ignoreSearch: true })
          .then(function (cached) { return cached || caches.match('./'); });
      })
    );
    return;
  }

  // Other files (templates.js): saved copy first, refreshed in the background.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
