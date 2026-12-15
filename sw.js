const CACHE="chess-mentor-v29";
const ASSETS=["./","./index.html","./online.html","./profile.html","./global-chat-widget.js","./settings-widget.js","./manifest.webmanifest","./icon.svg","./stockfish-worker.js","./stockfish-19-lite-single.js","./stockfish-19-lite-single.wasm"];

self.addEventListener("install",event=>{
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
});

self.addEventListener("activate",event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;

  const url=new URL(request.url);
  if(url.origin!==location.origin)return;

  const isPage=request.mode==="navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/");
  const isChatScript=url.pathname.endsWith("/global-chat-widget.js");

  // Always try the current chat script first. This prevents an old Firebase
  // configuration from remaining stuck in the service-worker cache.
  if(isPage || isChatScript){
    event.respondWith((async()=>{
      try{
        const freshRequest=new Request(request,{cache:"no-store"});
        const response=await fetch(freshRequest);
        if(response.ok){
          const cache=await caches.open(CACHE);
          await cache.put(request,response.clone());
        }
        return response;
      }catch(error){
        const cached=await caches.match(request);
        if(cached)return cached;
        return new Response("Нет подключения к интернету.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
      }
    })());
    return;
  }

  event.respondWith(
    caches.match(request).then(cached=>{
      if(cached)return cached;
      return fetch(request).then(response=>{
        if(response.ok){
          const copy=response.clone();
          caches.open(CACHE).then(cache=>cache.put(request,copy));
        }
        return response;
      });
    })
  );
});
