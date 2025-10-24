// sw.js — silent auto-update
const APP_VERSION = "v1761309478";
const STATIC_CACHE = `londree-static-${APP_VERSION}`;
const PRECACHE_URLS = ["/","/index.html","/style.css","/rt-boost.js","/assets/logo.png"];

self.addEventListener("install", e=>{ e.waitUntil(caches.open(STATIC_CACHE).then(c=>c.addAll(PRECACHE_URLS))); self.skipWaiting(); });
self.addEventListener("activate", e=>{ e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k===STATIC_CACHE?null:caches.delete(k)))) ); self.clients.claim(); });

// HTML: stale-while-revalidate
self.addEventListener("fetch", (event)=>{
  const req = event.request;
  const isHTML = req.headers.get("accept")?.includes("text/html");
  if (isHTML) {
    event.respondWith(caches.match(req).then(cached=>{
      const fetcher = fetch(req).then(res=>{ caches.open(STATIC_CACHE).then(c=>c.put(req,res.clone())); return res; }).catch(()=>null);
      return cached || fetcher;
    }));
    return;
  }
  // assets: cache-first
  event.respondWith(caches.match(req).then(cached=> cached || fetch(req).then(res=>{ caches.open(STATIC_CACHE).then(c=>c.put(req,res.clone())); return res; })));
});
