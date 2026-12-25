var C="coach-v47",F=["./","index.html","app.js","m3d-app.js","manifest.json","icon-192.png","icon-512.png","en.js","apple-touch-icon.png","icon-maskable-192.png","icon-maskable-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.add(u).catch(function(){})}))}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){
var net=fetch(r).then(function(n){if(n&&n.ok)c.put(r,n.clone());return n}).catch(function(){return hit||c.match("index.html")});
return hit||net})}))});
