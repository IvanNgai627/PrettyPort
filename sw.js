/* PrettyPort PP v1.1 service worker — cache-first app shell */
var CACHE = "prettyport-v1.1.0";
var SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  "brands/chanel.png",
  "brands/dior.png",
  "brands/louis-vuitton.png",
  "brands/make-up-for-ever.png",
  "brands/ysl-beauty.png",
  "brands/lancome.png",
  "brands/mac.png",
  "brands/nars.png",
  "brands/estee-lauder.png",
  "brands/clinique.png",
  "brands/shiseido.png",
  "brands/sk-ii.png",
  "brands/canmake.png",
  "brands/romand.png",
  "brands/etude.png",
  "brands/3ce.png",
  "brands/charlotte-tilbury.png",
  "brands/rare-beauty.png"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); })
    .then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { return c.put(e.request, copy); })
            .catch(function () {});
        }
        return res;
      }).catch(function () {
        if (e.request.mode === "navigate") return caches.match("index.html");
        return Response.error();
      });
    })
  );
});
