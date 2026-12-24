const C='lk-trener-v12',A='lk-trener-lyd2';
const FILES=['./','index.html','data.js','lk-data.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-180.png','logo.svg','audio/index.json','audio/stille.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==A).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 // lydklipp endrer seg aldri (navnet er en hash av teksten): hent fra cache først
 if(u.origin===location.origin&&/\/audio\/[0-9a-f]{8}\.mp3$/.test(u.pathname)){
  e.respondWith(caches.open(A).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
