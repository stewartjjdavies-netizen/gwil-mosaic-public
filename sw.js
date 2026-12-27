// Scope and cache names are specific to this project on the shared GitHub Pages origin.
const root = new URL(self.registration.scope);
const prefix = 'gwil-mosaic-public:' + root.pathname + ':';
const cacheName = prefix + 'v39';
const home = new URL('index.html', root).href;
const assets = ['studio.webmanifest','tiles-180.png','tiles-192.png','tiles-512.png','tiles-maskable.png','quest.js','palette.js'].map(file=>new URL(file,root).href);

async function getStudio(){
  const response=await fetch(home,{cache:'no-cache'});
  if(!response.ok || response.redirected || !(response.headers.get('content-type')||'').includes('text/html'))throw Error('Studio unavailable');
  const text=await response.clone().text();
  if(!text.includes('src="./quest.js"') || !text.includes('public445-shelf-v1') || !text.includes('<!-- studio-complete -->'))throw Error('Incomplete studio');
  return response
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const studio=await getStudio();
  const cache=await caches.open(cacheName);
  await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
  await cache.put(home,studio);
  await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cacheName);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==root.origin)return;
  url.search='';url.hash='';
  if(request.mode==='navigate'&&(url.href===root.href || url.href===home)){
    // Serve the saved copy immediately on slow or disconnected networks.
    // A successful fresh fetch also updates the fallback for future launches.
    const fresh=getStudio();
    event.waitUntil(fresh.then(async r=>{const copy=r.clone();await (await caches.open(cacheName)).put(home,copy)}).catch(()=>{}));
    event.respondWith((async()=>{
      const saved=await caches.match(home,{cacheName});
      if(!saved)return fresh;
      return Promise.race([fresh.catch(()=>saved),new Promise(resolve=>setTimeout(()=>resolve(saved),1200))])
    })());
  }else if(url.href===assets[0]){
    // Allow installed apps to see manifest updates, even with an existing offline copy.
    event.respondWith((async()=>{
      const cache=await caches.open(cacheName);
      try{
        const response=await fetch(request,{cache:'no-cache'});
        if(response.ok&&!response.redirected){
          await cache.put(url.href,response.clone()).catch(()=>{});
          return response
        }
        return (await cache.match(url.href))||response
      }catch(error){
        const saved=await cache.match(url.href);
        if(saved)return saved;
        throw error
      }
    })());
  }else if(assets.includes(url.href)){
    event.respondWith(caches.match(url.href,{cacheName}).then(hit=>hit||fetch(request)))
  }
});
