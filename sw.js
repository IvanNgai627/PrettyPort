/* PrettyPort PP v1.8.1 service worker.
   Architecture: catalogue.js is text + logos only (small, network-first so
   new versions/products show up on next open). Product cutout photos live in
   per-brand chunks photos/<brand-slug>.js, loaded lazily by the app only
   when that brand is viewed, then runtime-cached here cache-first so visited
   brands work offline. The whole database can grow to thousands of products
   without the first download growing. */
var CACHE = "prettyport-v1.8.1";
var SHELL = [
  "./",
  "index.html",
  "catalogue.js",
  "manifest.webmanifest",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
      return Promise.all(SHELL.map(function (path) {
        return fetch(path, { cache: "no-cache" }).then(function (res) {
          if (res.ok) return c.put(path, res);
        }).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("message", function (e) {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
function isAppFile(url) {
  return url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/catalogue.js");
}
function isPhotoChunk(url) {
  return /\/photos\/[a-z0-9\-]+\.js$/.test(url.pathname);
}
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (e.request.mode === "navigate" || isAppFile(url)) {
    e.respondWith(
      fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { return c.put(e.request, copy); })
            .catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match("index.html");
        });
      })
    );
    return;
  }
  /* Photo chunks: cache-first, but match the FULL versioned URL
     (photos/mac.js?v=1.8.1). ignoreSearch here was the v1.8 bug: it
     served a stale unversioned chunk from an old cache, so newly
     expanded brands showed blank thumbnails. Exact match means a new
     app version always fetches fresh chunks; activate (above) purges
     every older cache. Icons/manifest keep ignoreSearch. */
  var matchOpts = isPhotoChunk(url) ? {} : { ignoreSearch: true };
  e.respondWith(
    caches.match(e.request, matchOpts).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { return c.put(e.request, copy); })
            .catch(function () {});
        }
        return res;
      });
    })
  );
});
