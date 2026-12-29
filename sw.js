// Selah offline support: try the network first, fall back to the saved copy
const C='selah-1',SHELL=['./','manifest.json','icon-192_1.png','icon-512_1.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!(u.origin===location.origin||/bible-api\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:u.origin===location.origin}).then(m=>m||Response.error())))});
