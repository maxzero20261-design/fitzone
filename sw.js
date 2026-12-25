var C="coach-v39",F=["./","index.html","p1.js","p2.js","p3.js","p4.js","manifest.json","icon-192.png","icon-512.png","en.js","apple-touch-icon.png","icon-maskable-192.png","icon-maskable-512.png","fonts/reem-kufi-arabic-700-normal.woff2","fonts/reem-kufi-latin-700-normal.woff2","fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2","fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2","fonts/ibm-plex-sans-arabic-latin-400-normal.woff2","fonts/ibm-plex-sans-arabic-latin-600-normal.woff2"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.add(u).catch(function(){})}))}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){
var net=fetch(r).then(function(n){if(n&&n.ok)c.put(r,n.clone());return n}).catch(function(){return hit||c.match("index.html")});
return hit||net})}))});
