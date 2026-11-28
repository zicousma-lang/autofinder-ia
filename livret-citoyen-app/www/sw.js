var C = "livret-citoyen-v1";
var FILES = ["./", "index.html", "css/styles.css", "js/app.js", "js/figures.js", "js/capacitor.js", "manifest.webmanifest", "img/icon-192.png", "img/icon-512.png",
  "data/p1.js", "data/p2.js", "data/p3.js", "data/p4a.js", "data/p4b.js", "data/p4c.js", "data/p5a.js", "data/p5b.js", "data/p6.js"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== C; }).map(function (x) { return caches.delete(x); })); })); });
self.addEventListener("fetch", function (e) { e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request); })); });
