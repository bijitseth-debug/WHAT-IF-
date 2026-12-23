const C='whatif-v4',A=['./','index.html','css/style.css','js/calc.js','js/storage.js','js/templates.js','js/app.js','manifest.json','icon-192.png','icon-512.png'];
// Raise C on every release. LocalStorage is never touched here.
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('whatif-')&&x!==C).map(x=>caches.delete(x)))));
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(C).then(async c=>await c.match(e.request)||fetch(e.request).catch(()=>e.request.mode==='navigate'?c.match('index.html'):Response.error())))};
