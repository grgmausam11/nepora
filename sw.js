self.addEventListener('install',e=>{e.waitUntil(caches.open('nepora-v1').then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon.svg'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.url.includes('raw.githubusercontent.com'))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
