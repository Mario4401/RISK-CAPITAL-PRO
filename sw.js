const CACHE_NAME="risk-capital-pro-v4";
const FILES=["./","./index.html","./css/style.css","./js/storage.js","./js/calculations.js","./js/sync.js","./js/construction.js","./js/calculator.js","./js/checklist.js","./js/journal.js","./js/stats.js","./js/app.js","./manifest.json","./assets/logo.svg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
