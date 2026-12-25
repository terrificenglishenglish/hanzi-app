const CACHE='hanzi-app-202612250305';
const CORE=[
  './','./index.html','./manifest.webmanifest','./version.json','./pwa.js','./grammar.js','./focus.js','./current.js',
  './icons/apple-touch-icon.png','./icons/icon-192.png','./icons/icon-512.png',
  './vendor/hanzi-writer.min.js','./data/words.js','./data/texts.js','./data/chars.js','./data/strokes.js',
  ...'0123456789abcdef'.split('').map(x=>'./audio/a'+x+'.json')
];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('hanzi-app-')&&key!==CACHE).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).then(response=>{
      const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));return response;
    }).catch(()=>caches.match('./index.html')));
    return;
  }
  if(url.pathname.endsWith('/version.json')||url.pathname.endsWith('/pwa.js')){
    event.respondWith(fetch(request).then(response=>{
      const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(url.pathname.endsWith('/pwa.js')?'./pwa.js':'./version.json',copy));return response;
    }).catch(()=>caches.match(url.pathname.endsWith('/pwa.js')?'./pwa.js':'./version.json')));return;
  }
  event.respondWith(caches.match(request,{ignoreSearch:true}).then(cached=>cached||fetch(request).then(response=>{
    if(response.ok)caches.open(CACHE).then(cache=>cache.put(request,response.clone()));return response;
  })));
});
