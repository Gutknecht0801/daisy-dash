const CACHE='daisy-dash-v1';
const FILES=['./','./index.html','./manifest.webmanifest',
'./assets/run_01.png','./assets/run_02.png','./assets/run_03.png','./assets/run_04.png','./assets/run_05.png',
'./assets/jump_01.png','./assets/jump_02.png','./assets/jump_03.png',
'./assets/crouch_01.png','./assets/crouch_02.png','./assets/crouch_03.png','./assets/crouch_04.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;})));});
