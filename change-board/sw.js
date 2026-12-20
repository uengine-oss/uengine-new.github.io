// 옛 주소의 마지막 서비스 워커(dashboard-factory-url) — 스스로 등록을 풀고 새 주소로 넘긴다.
/* eslint-env serviceworker */
'use strict'
const NEW_BASE = "/factory/"
const OLD_PREFIX = "change-board-"
const OLD_BASE = new URL('./', self.location).pathname
self.addEventListener('install', () => { self.skipWaiting() })
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try { for (const k of await caches.keys()) if (k.startsWith(OLD_PREFIX)) await caches.delete(k) } catch (x) { /* 없음 */ }
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    try { await self.registration.unregister() } catch (x) { /* 없음 */ }
    for (const w of wins) {
      try {
        const u = new URL(w.url)
        if (u.origin !== self.location.origin || !u.pathname.startsWith(OLD_BASE)) continue
        await w.navigate(NEW_BASE + u.pathname.slice(OLD_BASE.length) + u.search + u.hash)
      } catch (x) { /* 못 넘기면 그 창은 넘김 페이지가 넘긴다 */ }
    }
  })())
})
// 가져오기는 가로채지 않는다 — 옛 껍데기를 더는 내주지 않는다.
