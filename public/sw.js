// CampusEats service worker, written by hand (Week 9).
const CACHE = 'campuseats-v1'
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/favicon.svg', '/icons/pwa-192x192.png', '/icons/pwa-512x512.png']

// 1. INSTALL: cache the static shell, then read index.html to find Vite's hashed /assets/... files.
self.addEventListener('install', (event) => {
 event.waitUntil(
  caches.open(CACHE).then(async (cache) => {
   await cache.addAll(SHELL)
   const html = await (await fetch('/index.html')).text()
   const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1])
   await cache.addAll(assets)
  }),
 )
 self.skipWaiting()
})

// 2. ACTIVATE: delete caches from old versions, then take control of open pages.
self.addEventListener('activate', (event) => {
 event.waitUntil(
  caches.keys()
   .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
   .then(() => self.clients.claim()),
 )
})

// 3. FETCH: every request from the page passes through here.
self.addEventListener('fetch', (event) => {
 const req = event.request
 const url = new URL(req.url)
 // Skip non-GET, other origins (Firebase) and /__/ paths.
 if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/__/')) return

 // Pages: network first, the cached index.html as fallback when offline.
 if (req.mode === 'navigate') {
  event.respondWith(fetch(req).catch(() => caches.match('/index.html', { ignoreVary: true })))
  return
 }

 // Other files: cache first, then the network (and keep a copy for next time).
 event.respondWith(
  caches.match(req, { ignoreVary: true }).then((cached) => {
   if (cached) return cached
   return fetch(req).then((response) => {
    const copy = response.clone()
    caches.open(CACHE).then((cache) => cache.put(req, copy))
    return response
   })
  }),
 )
})
