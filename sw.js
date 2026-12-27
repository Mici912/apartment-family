/* the newest version when there is internet, the saved one when there is not */
const V='apartment-70316e8531',FILES=['./','bg.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('apartment-')&&n!==V&&n!=='apartment-fonts').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)){e.respondWith(caches.open('apartment-fonts').then(async c=>{const h=await c.match(q);if(h)return h;const a=await fetch(q);if(a.ok)c.put(q,a.clone());return a}));return}
 if(u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;const key=q.mode==='navigate'?'./':q;
 e.respondWith((async()=>{const c=await caches.open(V);const net=fetch(q.mode==='navigate'?'./':q,{cache:'no-cache'}).then(a=>{if(a.ok)c.put(key,a.clone());return a});net.catch(()=>{});
  const old=await c.match(key);if(!old)return net;return Promise.race([net.then(a=>a.ok?a:old).catch(()=>old),new Promise(d=>setTimeout(()=>d(old),4000))])})())});
