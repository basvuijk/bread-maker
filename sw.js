/* Keeps a complete copy of the app. A new version is fetched as a whole and used from the next start */
const PREFIX = 'bread-maker-', NAME = PREFIX + '965ea74a3e';
const FILES = ["./", "app.js", "recipes.js", "icons.js", "offline.js", "gsf.woff2", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(NAME)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((k) => Promise.all(k.filter((n) => n.startsWith(PREFIX) && n !== NAME).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(NAME)
    .then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }))
    .then((hit) => hit || fetch(e.request)));
});
