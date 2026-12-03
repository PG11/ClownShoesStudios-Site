/*
 * Globs service worker: makes the game installable and playable offline
 * (online matches still need a connection). Pages are network-first, so a new
 * release shows up on the next visit; hashed build assets never change, so
 * they come straight from the cache once fetched. The page's "is there a new
 * version?" check (?fresh) always goes to the network.
 */
const CACHE = 'globs-v2';
const SHELL = ['./', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Leave other sites (the online game server) alone.
  if (url.origin !== self.location.origin) return;
  if (url.searchParams.has('fresh')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./', copy));
          return res;
        })
        .catch(() => caches.match('./')),
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const fresh = fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
      // Hashed assets never change: the cached copy is good. Anything else refreshes in the background.
      return hit ?? fresh;
    }),
  );
});
