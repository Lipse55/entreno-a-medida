// Siempre busca la versión nueva; si no hay internet, usa la última guardada.
const C='entreno-2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('entreno-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!/^https?:$/.test(u.protocol))return;
  const put=r=>{if(r&&(r.ok||r.type==='opaque')){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{})}return r};
  if(u.href.includes('@mediapipe/pose'))e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(put)));
  else e.respondWith(fetch(e.request,{cache:'no-cache'}).then(put).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
