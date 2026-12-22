'use strict';
const base=self.registration.scope,prefix='physics-hub:'+base+':',version=prefix+'5.4.0';
const files=['index.html','PhysicsHub-Lab24.html','core.js','hub.css','world.js','motion.js','api.js','store.js','student.js','manifest.webmanifest','icon-192.png','icon-512.png'].map(path=>new URL(path,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(files.map(x=>new Request(x,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||e.request.headers.has('authorization'))return;
 const url=new URL(e.request.url);url.search='';url.hash='';
 const key=url.href===base?files[0]:url.href;
 if(!files.includes(key))return;
 e.respondWith(caches.open(version).then(async cache=>(await cache.match(key))||fetch(e.request)))
});
