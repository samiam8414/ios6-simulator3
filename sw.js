// Bump VERSION every time you upload a changed file.
const PREFIX='ios6-',VERSION=PREFIX+'v22';
const FILES=['./','manifest.webmanifest','apple-touch-icon.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();
 e.waitUntil(caches.open(VERSION).then(async c=>{await c.add(new Request('./',{cache:'reload'}));
  await Promise.allSettled(FILES.slice(1).map(f=>c.add(f)))}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
 .then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==VERSION).map(n=>caches.delete(n))))
 .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.headers.has('range'))return;
 e.respondWith(caches.open(VERSION).then(async c=>{
  const hit=await c.match(r)||(r.mode==='navigate'&&await c.match('./'));
  if(hit)return hit;
  const res=await fetch(r);
  if(res.status===200)c.put(r,res.clone());
  return res;
 }))});
