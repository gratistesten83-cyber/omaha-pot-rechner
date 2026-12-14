// Temporary retirement worker: no caching or fetch interception.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    try {
      for (const key of await caches.keys()) {
        if (/^omaha-pwa-\d+\.\d+\.\d+$/.test(key)) await caches.delete(key);
      }
    } finally {
      await self.registration.unregister();
    }
  })());
});
