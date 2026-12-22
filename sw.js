// App shell works offline. The live menu is kept by the app itself. Orders and accounts always go to the network.
const V='bee-29839acda3',SHELL=["./","app-39331041.css","app-OTOUMFKK.js","fonts/archivo-r.woff2","fonts/archivo.woff2","fonts/cooper-logo.woff2","index.html","js/chunk-P22RFZA7.js","img/open-1.webp?v=3fba8e74","img/open-2.webp?v=3fba8e74","img/open-3.webp?v=3fba8e74","img/open-4.webp?v=3fba8e74","img/open-5.webp?v=3fba8e74","img/burger3d.webp?v=3fba8e74","icons/icon-192.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='bee-photos').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(u.pathname.includes('/storage/v1/object/public/photos/')){e.respondWith(caches.open('bee-photos').then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x})));return}
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x})))});
self.addEventListener('notificationclick',e=>{e.notification.close();const h=e.notification.data?.url||'';e.waitUntil(self.clients.matchAll({type:'window'}).then(w=>w[0]?w[0].focus().then(c=>c.navigate(self.registration.scope+h)):self.clients.openWindow(self.registration.scope+h)))});
