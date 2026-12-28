const C='np-v15',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','../fonts/eb-garamond-600.woff2','../fonts/eb-garamond-400Regular_Italic.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
if(e.request.mode==='navigate'){/* con Internet mostra sempre la pagina più recente, senza rete quella salvata */
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok&&/\/APP\/(index\.html)?$/.test(new URL(e.request.url).pathname)){const k=r.clone();caches.open(C).then(c=>c.put('index.html',k))}return r}).catch(()=>caches.match('index.html')));return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))))});
