/* PrettyPort PP v1.3 service worker.
   Reliable updating: the app page (index.html) and catalogue.js are
   network-first, so a new version shows up on the next open instead of
   being stuck behind the cache; the cached copy is the offline fallback.
   Icons/manifest stay cache-first. All brand logos and product photos are
   base64 data URIs inside catalogue.js, so there are no separate image
   files to cache. */
var CACHE = "prettyport-v1.3.0";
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
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; /* CDN etc: browser default */
  if (e.request.mode === "navigate" || isAppFile(url)) {
    /* Network-first: always try for the newest app, fall back to cache offline. */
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
  /* Everything else (icons, manifest): cache-first, then network. */
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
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
