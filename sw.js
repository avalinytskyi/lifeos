const cacheName='atelier-'+self.registration.scope+'-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png']))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!['','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].some(f=>e.request.url===self.registration.scope+f))return;
 e.respondWith((async()=>{const c=await caches.open(cacheName);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch{return await c.match(e.request)||Response.error()}})())
});
