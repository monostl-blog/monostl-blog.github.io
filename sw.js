// Only the static blog. Range requests for videos always go to the server.
const cacheName='mono-blog:21c7348ad5bb808c';
const pages=new Set(["/rubik.woff2","/style.css","/player.js","/","/23.1.0/","/business.webp","/business-detail.webp","/23.0.0/","/facets.webp","/facets-detail.webp","/22.0.0/","/dots.webp","/dots-detail.webp","/21.0.0/","/atelier.webp","/atelier-detail.webp","/20.12.0/","/tags.webp","/tags-detail.webp","/20.11.0/","/footprint.webp","/footprint-detail.webp","/20.10.0/","/samples.webp","/samples-detail.webp","/20.9.0/","/beds.webp","/beds-detail.webp","/20.8.2/","/manual.webp","/manual-detail.webp","/20.8.1/","/inks.webp","/inks-detail.webp","/20.8.0/","/portable.webp","/portable-detail.webp","/20.7.0/","/autopause.webp","/autopause-detail.webp","/20.6.0/","/autofit.webp","/autofit-detail.webp","/20.5.0/","/glyph.webp","/glyph-detail.webp","/20.4.0/","/letters.webp","/letters-detail.webp","/20.3.0/","/faint.webp","/faint-detail.webp","/20.2.0/","/autolayers.webp","/autolayers-detail.webp","/20.1.0/","/eyelet.webp","/eyelet-detail.webp","/20.0.0/","/workshop.webp","/workshop-detail.webp","/19.10.0/","/series.webp","/series-detail.webp","/19.9.0/","/batch.webp","/batch-detail.webp","/19.8.0/","/plainlook.webp","/plainlook-detail.webp","/19.7.0/","/ministyle.webp","/ministyle-detail.webp","/19.6.0/","/popkicks.webp","/popkicks-detail.webp","/19.5.0/","/poptab.webp","/poptab-detail.webp","/19.4.0/","/poptear.webp","/poptear-detail.webp","/19.3.0/","/popgift.webp","/popgift-detail.webp","/19.2.0/","/popstyle.webp","/popstyle-detail.webp","/19.1.0/","/popcloset.webp","/popcloset-detail.webp","/19.0.0/","/faces.webp","/faces-detail.webp","/18.9.0/","/looks.webp","/looks-detail.webp","/18.8.0/","/wardrobe.webp","/wardrobe-detail.webp","/18.7.0/","/strokeproof.webp","/strokeproof-detail.webp","/18.6.0/","/pop.webp","/pop-detail.webp","/18.5.0/","/people.webp","/people-detail.webp","/18.4.0/","/detailstrip.webp","/detailstrip-detail.webp","/18.3.0/","/toybox.webp","/toybox-detail.webp","/18.2.0/","/layerstyle.webp","/layerstyle-detail.webp","/18.1.0/","/facebrush.webp","/facebrush-detail.webp","/18.0.0/","/quickstart.webp","/quickstart-detail.webp","/17.2.0/","/stylestest.webp","/stylestest-detail.webp","/17.1.0/","/facetile.webp","/facetile-detail.webp","/17.0.0/","/printlive.webp","/printlive-detail.webp","/16.8.2/","/snowphone.webp","/snowphone-detail.webp","/16.8.1/","/paperbin.webp","/paperbin-detail.webp","/16.8.0/","/mobile.webp","/mobile-detail.webp","/16.7.0/","/spools.webp","/spools-detail.webp","/16.6.0/","/cutlive.webp","/cutlive-detail.webp","/16.5.0/","/feedbackthree.webp","/feedbackthree-detail.webp","/16.4.0/","/strap.webp","/strap-detail.webp","/16.3.0/","/paperpull.webp","/paperpull-detail.webp","/16.2.0/","/fitting.webp","/fitting-detail.webp","/16.1.0/","/bucket.webp","/bucket-detail.webp","/16.0.0/","/birth.webp","/birth-detail.webp","/15.8.0/","/tear.webp","/tear-detail.webp","/15.7.0/","/gauge.webp","/gauge-detail.webp","/15.6.0/","/receipts.webp","/receipts-detail.webp","/15.5.0/","/shapes.webp","/shapes-detail.webp","/15.4.0/","/pins.webp","/pins-detail.webp","/15.3.0/","/motion.webp","/motion-detail.webp","/15.2.0/","/attachments.webp","/attachments-detail.webp","/15.1.0/","/feedback.webp","/feedback-detail.webp","/15.0.0/","/welcome.webp","/welcome-detail.webp","/14.11.0/","/colors.webp","/colors-detail.webp","/14.10.0/","/versions.webp","/versions-detail.webp","/14.9.1/","/palette.webp","/palette-detail.webp","/14.9.0/","/paper.webp","/paper-detail.webp","/14.8.0/","/shot.webp","/shot-detail.webp","/14.7.0/","/projects.webp","/projects-detail.webp","/14.6.0/","/print.webp","/print-detail.webp","/14.5.0/","/base.webp","/base-detail.webp","/feed.xml","/sitemap.xml","/mono.svg","/robots.txt"]);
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
