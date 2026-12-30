// Only the static blog. Range requests for videos always go to the server.
const cacheName='mono-blog:5e796d18f00ee87b';
const pages=new Set(["/rubik.woff2","/style.css","/player.js","/","/15.3.0/","/motion.webp","/motion-detail.webp","/15.2.0/","/attachments.webp","/attachments-detail.webp","/15.1.0/","/feedback.webp","/feedback-detail.webp","/15.0.0/","/welcome.webp","/welcome-detail.webp","/14.11.0/","/colors.webp","/colors-detail.webp","/14.10.0/","/versions.webp","/versions-detail.webp","/14.9.1/","/palette.webp","/palette-detail.webp","/14.9.0/","/paper.webp","/paper-detail.webp","/14.8.0/","/shot.webp","/shot-detail.webp","/14.7.0/","/projects.webp","/projects-detail.webp","/14.6.0/","/print.webp","/print-detail.webp","/14.5.0/","/base.webp","/base-detail.webp","/feed.xml","/sitemap.xml","/mono.svg","/robots.txt"]);
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys()){
    if(name.startsWith('mono-blog:')&&name!==cacheName)await caches.delete(name);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(url.origin!==location.origin || url.search || request.method!=='GET'||!pages.has(url.pathname))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    try{
      const response=await fetch(request,{cache:'no-cache'});
      if(response.ok)await cache.put(request,response.clone()).catch(()=>{});
      return response;
    } catch(error){
      const copy=await cache.match(request);
      if(copy)return copy;
      throw error;
    }
  })());
});
