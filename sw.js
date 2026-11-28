/* Cups runs online. Leave network requests to the browser, including cross-origin admin requests. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
