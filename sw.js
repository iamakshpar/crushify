// Minimal service worker: lets Chrome install Crushify as an app so it appears in the Android share sheet.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
