const build = "c13e5b7a211e";
const cacheName = "chrono-" + build;
const assetRoot='/assets/'+build+'/';
const pages = ["/", "/play", "/timeline", "/updates.html", "/challenge.html", "/d4c.html", "/bizarre.html"];
const files = ["/stand-cinema.js", "/stand-cinema.css","/bizarre-engine.mjs", "/bizarre-ui.mjs", "/bizarre.css", "/d4c-engine.mjs", "/d4c-chess.mjs", "/d4c-ui.mjs", "/d4c-bot.mjs", "/d4c.css", "/boot.js", "/connection.js", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/rift-cover.webp", "/rift-trials-art.webp", "/arena-cover.webp", ...['client.js','timeline.js','platform.js','bot.js','style.css','timeline.css','time-scene.js','feedback.js','home.js','update-center.js','challenge.js'].map(x=>assetRoot+x)];
for(const key of ['ger','heaven','kira','d4c','platinum','crimson','tusk','moon','diamond'])files.push('/stand-art/'+key+'.png');
for(const side of ['w','b'])for(const kind of 'KQRBNP')files.push('/'+side+kind+'.png');
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 try{
  const shells=await Promise.all(pages.map(path=>fetch(path,{cache:'no-store'})));
  if(shells.some(page=>!page.ok||page.headers.get('x-chrono-build')!==build))throw Error('Shell version changed');
  await cache.addAll(files);
  await Promise.all(pages.map((path,i)=>cache.put(path,shells[i])));
  await self.skipWaiting();
 }catch(error){await caches.delete(cacheName);throw error;}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const previous=(await caches.keys()).filter(k=>k.startsWith('chrono-')&&k!==cacheName);
 await Promise.all(previous.slice(0,-2).map(k=>caches.delete(k)));await self.clients.claim();
})()));
function shellPath(url){const path=url.pathname;if(path==='/index.html'||path==='/join'||path==='/'&&url.searchParams.has('room'))return '/play';if(path==='/timeline.html')return '/timeline';if(path==='/modes.html')return '/';return path;}
async function cachedPage(url){const path=shellPath(url);try{const current=await caches.open(cacheName);const page=await current.match(path);if(page)return page;const old=(await caches.keys()).filter(x=>x.startsWith('chrono-')&&x!==cacheName).reverse();for(const name of old){const cached=await (await caches.open(name)).match(path);if(cached)return cached;}}catch{}return undefined;}
async function navigate(request,url){try{const page=await fetch(request,{cache:'no-store',signal:AbortSignal.timeout(4500)});if(page.status!==403&&page.status!==429&&page.status<500)return page;return await cachedPage(url)||page;}catch{return await cachedPage(url)||Response.error();}}
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url);if(request.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith('/api/')||url.pathname.startsWith('/downloads/')||url.pathname.startsWith('/desktop-updates/'))return;
 if(request.mode==='navigate'){event.respondWith(navigate(request,url));return;}
 if(url.pathname.startsWith('/assets/')){event.respondWith(caches.match(request).then(async cached=>cached||fetch(request)));return;}
 if(!files.includes(url.pathname))return;
 event.respondWith((async()=>{try{const response=await fetch(request,{signal:AbortSignal.timeout(3500)});if(response.ok)return response;return await caches.match(request)||response;}catch{return await caches.match(request)||Response.error();}})());
});
