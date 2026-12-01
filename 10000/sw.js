// LINA 10 000 - garde le jeu en mémoire pour jouer hors ligne
// A CHAQUE MISE A JOUR : changer VERSION
const VERSION = "1.0.0";
const CACHE = "lina10000-" + VERSION;
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icone-192.png", "./icone-512.png",
               "./icone-maskable-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, {cache: "reload"})))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("lina10000-") && k !== CACHE)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// en ligne : version à jour ; hors ligne : version en mémoire
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
