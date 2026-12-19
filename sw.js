// Lets Chrome install the studio shortcut as an app (no Chrome badge on the icon). It caches nothing:
// every request goes to the network as usual.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
