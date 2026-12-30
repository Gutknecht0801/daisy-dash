const CACHE='daisy-dash-v3-20261230';
const FILES=['./','./index.html','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./favicon-32.png',
'./assets/run_01.png','./assets/run_02.png','./assets/run_03.png','./assets/run_04.png','./assets/run_05.png',
'./assets/jump_01.png','./assets/jump_02.png','./assets/jump_03.png',
'./assets/crouch_01.png','./assets/crouch_02.png','./assets/crouch_03.png','./assets/crouch_04.png',
'./assets/mellow-guitar.mp3','./assets/cute-jump.wav','./assets/dedication-transparent.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('daisy-dash-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 // Prefer fresh navigation so existing Home Screen installs see updates.
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const clone=r.clone();caches.open(CACHE).then(c=>c.put('./index.html',clone));}return r;}).catch(()=>caches.match('./index.html')));return;}
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}))));
});
