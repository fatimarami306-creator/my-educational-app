const C="mudhakkira-v1",A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!="GET")return;
 if(q.mode=="navigate"){e.respondWith(fetch(q).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put("index.html",c));return r}).catch(()=>caches.match("index.html")));return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(q,c));return res})))});
