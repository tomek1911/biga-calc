// Keeps the planner working offline. Online, the newest page is always fetched first.
const CACHE='biga-v1',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
// other sites on the same github.io address keep their caches
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('biga-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(key,r)=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(key,c))}return r};
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>keep('./',r)).catch(()=>caches.match('./')));
  else if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(x=>keep(q,x))));
});
