/* Service worker : "réseau d'abord".
   - En ligne : le site est toujours rechargé depuis GitHub, donc chaque modification
     apparaît à l'ouverture suivante, sans aucune mise à jour à faire.
   - Hors ligne : la dernière version vue est servie depuis le cache.
   Ce fichier n'a presque jamais besoin d'être modifié. */
const CACHE = "qsc-v2";
const SHELL = ["./", "index.html", "manifest.json", "icons/icon-192.png", "saison1.jpg", "icons/icon-512.png"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}));
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(r, { cache: "no-cache" });   // contourne le cache HTTP de GitHub
      if (res && res.ok) { const c = await caches.open(CACHE); c.put(r, res.clone()); }
      return res;
    } catch (err) {
      const hit = await caches.match(r, { ignoreSearch: true });
      return hit || (r.mode === "navigate" ? await caches.match("index.html") : Response.error());
    }
  })());
});
