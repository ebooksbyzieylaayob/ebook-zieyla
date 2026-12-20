self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};try{d=e.data.json()}catch(_){d={body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'eBooks by Zieyla Ayob',{body:d.body||'Ada promo terbaru. Lihat sekarang!',icon:'/icon-192.png',badge:'/favicon.png',tag:d.tag||'promo',renotify:true,data:{url:d.url||'/#promo'}}))});
self.addEventListener('notificationclick',e=>{
  e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'/#promo',self.location.origin).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if(c.url.startsWith(self.location.origin)&&'focus' in c){try{c.postMessage({url:u})}catch(_){}try{c.navigate&&c.navigate(u)}catch(_){}return c.focus()}}
    return self.clients.openWindow(u)}))});
