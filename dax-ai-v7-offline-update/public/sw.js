const CACHE = "dax-ai-v7-approved-interface-3";
const SHELL = ["/styles.css", "/offline.js", "/offline-tools.js", "/extra-tools.js", "/app.js", "/voice.js", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(SHELL);
    // Save the app page itself (only if signed in, so we never cache the login page as the app).
    try { const r = await fetch("/", { credentials: "same-origin" }); if (r.ok && !r.redirected) await c.put("/", r); } catch {}
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// The app opens from this device even if the server is asleep, down or the wifi has no internet:
// try the network briefly, then fall back to the saved copy. Updates are saved in the background.
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    const network = fetch(req).then(res => {
      if (res.ok && !res.redirected && url.pathname !== "/login") cache.put(req, res.clone());
      return res;
    });
    e.waitUntil(network.catch(() => {}));
    try {
      return await Promise.race([network, new Promise((_, rej) => setTimeout(() => rej(new Error("slow")), cached ? 2500 : 20000))]);
    } catch {
      return cached || (req.mode === "navigate" ? await cache.match("/") : null) || Response.error();
    }
  })());
});
