/* Ombor va savdo hisobi — offline ishlash uchun */
var KESH = "ombor-savdo-v4";
var FAYLLAR = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-maskable.png"];

self.addEventListener("install", function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(KESH).then(function(c){ return c.addAll(FAYLLAR); }).catch(function(){}));
});

self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.map(function(x){ if(x !== KESH) return caches.delete(x); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener("fetch", function(e){
  var u = e.request.url;
  // sinxron so'rovlari hech qachon keshlanmaydi
  if(u.indexOf("script.google.com") >= 0 || u.indexOf("script.googleusercontent.com") >= 0 || e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function(r){
      var nusxa = r.clone();
      caches.open(KESH).then(function(c){ c.put(e.request, nusxa); }).catch(function(){});
      return r;
    }).catch(function(){ return caches.match(e.request).then(function(r){ return r || caches.match("./index.html"); }); })
  );
});
