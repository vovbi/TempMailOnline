const CACHE = "tempmail-v2";
const ASSETS = ["/", "/index.html", "/manifest.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.url.includes("1secmail")) return; // API не кэшируем
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).then(resp => {
    if (e.request.method === "GET" && resp.ok) { const copy = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return resp;
  }).catch(() => cached)));
});