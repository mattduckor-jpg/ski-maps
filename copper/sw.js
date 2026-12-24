// Keeps this map on the phone. Live status is fetched by the page and saved separately.
const PRE="skimap-copper-",VERSION=PRE+"b093369443",FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "mountain.webp", "classic.webp", "back.webp"];
self.addEventListener("install",e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PRE)&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(VERSION).then(async c=>(await c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true}))||fetch(e.request)))});
