self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('Sem conexão',{status:503})))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'DEJAD Conectados',body:e.data?e.data.text():''}}
e.waitUntil(self.registration.showNotification(d.title||'DEJAD Conectados',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:'dejad-aviso'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./')}))});
