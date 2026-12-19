
const prefix='tati:'+self.registration.scope+':'
const key=prefix+'9381b728ba6543'
const paths=["192.png","512.png","apple.png","bowl.webp","index.html","Inter-LICENSE.txt","logo.svg","manifest.webmanifest","mask.png","meals.webp","Third-party-licenses.txt","assets/index-ByWQZ3sa.js","assets/index-CO6Oz_kx.css","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2"]
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(paths))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys()) if(k.startsWith(prefix)&&k!==key) await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 const target=e.request.mode==='navigate'?'index.html':e.request
 e.respondWith(caches.open(key).then(async c=>(await c.match(target))||fetch(e.request)))
})
