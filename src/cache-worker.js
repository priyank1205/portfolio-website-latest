// Only serve exact, build-versioned asset URLs from storage. HTML and arbitrary
// requests continue through the browser. No install-time media downloads.
const urls=new Set(/*ASSETS*/[]);
const name='priyank-portfolio-v1';
const current=url=>{
 const u=new URL(url);
 return u.origin===self.location.origin&&urls.has(u.pathname+u.search);
};
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(name);
  const old=(await cache.keys()).filter(req=>!current(req.url));
  await Promise.all(old.map(req=>cache.delete(req)));
  await self.clients.claim();
 })().catch(()=>{}));
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.mode==='navigate'||req.headers.has('range')||!current(req.url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(name).catch(()=>null);
  if(!cache)return fetch(req);
  if(!['reload','no-cache','no-store'].includes(req.cache)){
   const hit=await cache.match(req).catch(()=>null);
   if(hit)return hit;
  }
  const response=await fetch(req);
  if(response.status===200&&!response.redirected&&req.cache!=='no-store'&&
     !/no-store|private/.test(response.headers.get('cache-control')||'')&&
     !/text\/html/.test(response.headers.get('content-type')||'')){
   event.waitUntil(cache.put(req,response.clone()).catch(()=>{}));
  }
  return response;
 })());
});
