var CACHE = "ai-atelier-v57";
var SHELL = ["./", "index.html", "images.js?v=57", "scenes-c3.js?v=57", "scene-m3.js?v=57", "scene-c5.js?v=57", "scene-g2.js?v=57", "manifest.webmanifest", "icon.svg", "icon-192.svg", "icon-512.svg"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  // 加密快照走 network-first，離線時才用上次快取的密文
  if (url.pathname.endsWith("usage.enc.json")) {
    e.respondWith(
      fetch(e.request).then(function (r) {
        var cp = r.clone();
        caches.open(CACHE).then(function (c) { c.put("usage.enc.json", cp); });
        return r;
      }).catch(function () { return caches.match("usage.enc.json"); })
    );
    return;
  }

  // App shell：network-first 更新快取，離線用快取開啟
  e.respondWith(
    fetch(e.request).then(function (r) {
      var cp = r.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, cp); });
      return r;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true })
        .then(function (m) { return m || caches.match("index.html"); });
    })
  );
});
