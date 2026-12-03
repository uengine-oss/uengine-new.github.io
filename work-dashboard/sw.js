// The dashboard's service worker (GitHub Pages build only — build-web.mjs writes it next to the page with its version filled in).
// It keeps the app shell (the page, its scripts, Code.gs, the manifest and icons) so the installed app opens even when the network
// is slow or gone, and nothing else: Google sign-in, the Sheets API, tokens and the sheet's data never pass through here (a request
// it does not answer goes to the network as if there were no worker). A new build has a new version: its install fills a new cache and
// its activate deletes the old ones.
/* eslint-env serviceworker */
'use strict'
const VERSION = 'fabb0a6d58d3'
const PREFIX = 'work-dashboard-'
const CACHE = PREFIX + VERSION
const SHELL = ["./","index.html","web.js","Code.gs","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"]
const BASE = new URL('./', self.location).pathname // /work-dashboard/

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((p) => new Request(p, { cache: 'reload' })))).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()))
})

function shellPath(url) {
  // the shell file this request is for, or '' — only this origin, only under this folder, only the files listed
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return ''
  const rel = url.pathname.slice(BASE.length) || './'
  return SHELL.indexOf(rel) >= 0 ? rel : rel === 'index.html' ? 'index.html' : ''
}

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const rel = shellPath(new URL(req.url))
  if (!rel) return // network only: Google sign-in, the Sheets API, anything else
  // network first (a fresh page when online), the cached shell when not
  e.respondWith(fetch(req).then((res) => {
    if (res && res.ok && res.type === 'basic') {
      const copy = res.clone()
      caches.open(CACHE).then((c) => c.put(rel === './' ? './' : rel, copy)).catch(() => {})
    }
    return res
  }).catch(() => caches.open(CACHE).then((c) => c.match(rel, { ignoreSearch: true }).then((hit) => hit || c.match('./')))))
})
