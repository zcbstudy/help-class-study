const CACHE='zhinote-public-shell-v100';
const SHELL=['/','/apple-touch-icon.png','/icon-192.png','/icon-512.png','/manifest.webmanifest','/review.html','/review-banks.json','/review-images.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('zhinote-public-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!SHELL.includes(u.pathname))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(u.pathname,copy)).catch(()=>{})}return r}).catch(()=>caches.match(u.pathname).then(r=>r||Response.error())))});
