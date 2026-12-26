// 앱 파일을 저장해 두어 인터넷 없이도 열리게 한다. 기록 자체는 여기서 다루지 않는다.
const C='tennis-v24',FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tennis-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const mine=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mine&&!font)return;
  const net=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r});
  if(font)e.respondWith(caches.match(q).then(r=>r||net()));
  else e.respondWith(net().catch(async()=>(await caches.match(q))||(q.mode==='navigate'?await caches.match('./index.html'):null)||Response.error()));
});
