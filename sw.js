const C='mon-budget-v1',F=['./','icones/barres-marine-192.png','polices/titres.woff2','polices/texte.woff2'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* réseau d'abord, copie locale si pas de connexion ; ne touche à aucun autre site */
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||caches.match('./')));
});
