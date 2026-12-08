// L'Oracolo della Bussola: tiene tutto in memoria per funzionare anche senza segnale
const CACHE='oracolo-v2';
const FILES=["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "copertina.jpg", "icona-192.png", "icona-512.png", "icona-maskable-512.png", "voce-chiusa-alta-1.mp3", "voce-chiusa-alta-2.mp3", "voce-chiusa-alta-3.mp3", "voce-chiusa-bassa-1.mp3", "voce-chiusa-bassa-2.mp3", "voce-chiusa-bassa-3.mp3", "voce-equilibrio-alta-1.mp3", "voce-equilibrio-alta-2.mp3", "voce-equilibrio-alta-3.mp3", "voce-equilibrio-bassa-1.mp3", "voce-equilibrio-bassa-2.mp3", "voce-equilibrio-bassa-3.mp3", "voce-persa-alta-1.mp3", "voce-persa-alta-2.mp3", "voce-persa-alta-3.mp3", "voce-persa-bassa-1.mp3", "voce-persa-bassa-2.mp3", "voce-persa-bassa-3.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    // i caratteri di Google Fonts vengono salvati alla prima apertura
    if(/fonts\.(googleapis|gstatic)\.com/.test(e.request.url)){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
    return res}).catch(()=>caches.match('index.html'))));
});
