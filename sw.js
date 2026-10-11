/* Slate Calc service worker.
   Install: copy every file of the app into a cache so it runs with no connection.
   Fetch:   ask the network first (revalidating, so a new version is picked up as soon as you are online) and fall back to the cached copy
            when the network fails or takes longer than 4 seconds. Every successful response refreshes the cache.
   To force a clean cache after an update, change CACHE below (for example 'slate-calc-v26'). */
const CACHE='slate-calc-v29';
const ASSETS=[
 "./",
 "fonts/LICENSE-IBM-Plex.txt",
 "fonts/fonts.css",
 "fonts/ibm-plex-mono-latin-400-normal.woff2",
 "fonts/ibm-plex-mono-latin-500-normal.woff2",
 "fonts/ibm-plex-mono-latin-600-normal.woff2",
 "fonts/ibm-plex-mono-latin-ext-400-normal.woff2",
 "fonts/ibm-plex-mono-latin-ext-500-normal.woff2",
 "fonts/ibm-plex-mono-latin-ext-600-normal.woff2",
 "fonts/ibm-plex-sans-greek-400-normal.woff2",
 "fonts/ibm-plex-sans-greek-500-normal.woff2",
 "fonts/ibm-plex-sans-greek-600-normal.woff2",
 "fonts/ibm-plex-sans-latin-400-normal.woff2",
 "fonts/ibm-plex-sans-latin-500-normal.woff2",
 "fonts/ibm-plex-sans-latin-600-normal.woff2",
 "fonts/ibm-plex-sans-latin-ext-400-normal.woff2",
 "fonts/ibm-plex-sans-latin-ext-500-normal.woff2",
 "fonts/ibm-plex-sans-latin-ext-600-normal.woff2",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "index.html",
 "manifest.json"
];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin) return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const res=await Promise.race([
        fetch(req.url,{cache:'no-cache'}),
        new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),4000))
      ]);
      if(res&&res.ok) cache.put(req,res.clone());
      return res;
    }catch(err){
      const hit=await cache.match(req,{ignoreSearch:true});
      if(hit) return hit;
      if(req.mode==='navigate'){ const home=await cache.match('./')||await cache.match('index.html'); if(home) return home; }
      return Response.error();
    }
  })());
});
