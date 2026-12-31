// Lets browsers install the game. Keeps no game files, so an installed app always runs the newest build.
const offline='<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>골프가 좋아</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;text-align:center;background:#08272c;color:#fff;font:18px/1.6 -apple-system,sans-serif"><div><p>인터넷에 연결되어 있지 않아요.</p><button onclick="location.reload()" style="font:inherit;font-weight:700;padding:14px 26px;border:0;border-radius:14px;background:#c8f663;color:#0c3337">다시 시도</button></div>'
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response(offline,{headers:{'content-type':'text/html; charset=utf-8'}})))
})
