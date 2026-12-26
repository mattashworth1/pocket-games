// Keeps Rook & Rumble: Tank Riot on the phone so it opens without a connection. A new version of the game changes this file
// (the cache name below). The phone picks it up when the game is opened online, and a game opened moments ago reloads
// into it right away (Matt, Nov 29, 2026: updates should show the first time he opens the game).
const PREFIX = 'tank-riot-', CACHE = PREFIX + 'fcea3d9015a1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './icon-180.png'];
// cache: 'reload' so a copy the browser kept from an earlier visit is never taken for the new version
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  // drop this game's older copies only (the other games keep theirs)
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((hit) => hit || fetch(e.request)));
});
