// App shell works offline. The live menu is kept by the app itself. Orders and accounts always go to the network.
const V='bee-9f54f1d023',SHELL=["./","app.css","app.js","fonts/anybody-r.woff2","fonts/anybody.woff2","fonts/instrument-r.woff2","fonts/instrument.woff2","index.html","js/chunk-YX7IGQRU.js","img/burger3d.webp","icons/icon-192.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='bee-photos').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(u.pathname.includes('/storage/v1/object/public/photos/')){e.respondWith(caches.open('bee-photos').then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x})));return}
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put('./',y));return x}).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x})))});
self.addEventListener('notificationclick',e=>{e.notification.close();const h=e.notification.data?.url||'';e.waitUntil(self.clients.matchAll({type:'window'}).then(w=>w[0]?w[0].focus().then(c=>c.navigate(self.registration.scope+h)):self.clients.openWindow(self.registration.scope+h)))});
