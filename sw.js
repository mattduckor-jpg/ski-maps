// Keeps the list of mountains on the phone. Live status is fetched by the page and saved separately.
const PRE="skimap-home-",VERSION=PRE+"f89cf13f3e",FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "beaver-creek.jpg", "copper.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PRE)&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// only the home page: each mountain folder looks after itself
self.addEventListener("fetch",e=>{const u=new URL(e.request.url),p=new URL(self.registration.scope).pathname;if(e.request.method!=="GET"||u.origin!==location.origin||!u.pathname.startsWith(p))return;const f=u.pathname.slice(p.length);if(f.includes("/")||f&&f!=="index.html"&&!FILES.includes(f))return;
 e.respondWith(caches.open(VERSION).then(async c=>(await c.match(f&&f!=="index.html"?f:"./"))||fetch(e.request)))});
