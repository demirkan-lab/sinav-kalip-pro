var CACHE = "sinav-kalip-v2.3.0";
var ASSETS = [
  "./",
  "./index.html",
  "./css/style.css?v=2.3.0",
  "./js/data.js",
  "./js/data/ehliyet.js",
  "./js/data/kpss.js",
  "./js/data/yks.js",
  "./js/data/src.js",
  "./js/data/yabanci.js",
  "./js/data/lgs.js",
  "./js/data/hijyen.js",
  "./js/data/acikogretim.js",
  "./js/data/ingilizce.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./privacy-policy.html",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS).catch(function () {});
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE) return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put("./index.html", copy); });
        return response;
      }).catch(function () {
        return caches.match("./index.html");
      })
    );
    return;
  }
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        return response;
      }).catch(function () {
        return new Response("", { status: 503, statusText: "Offline" });
      });
    })
  );
});
