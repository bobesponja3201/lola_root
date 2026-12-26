// Sube el número de versión cuando cambies algún archivo
const CACHE='lola-v2';
const ARCHIVOS=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(ks=>Promise.all(ks.filter(k=>k.startsWith('lola-')&&k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())));
// primero la red (para recibir cambios); sin conexión, la copia guardada
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copia=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copia)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
