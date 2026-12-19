// LIFE CITY service worker (generated at build)
const CACHE = 'lifecity-e7c3008043';
const FILES = ["./","index.html","manifest.webmanifest","favicon.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","assets/index-BvbLz5So.js","assets/city-DA_usGca.js","assets/dom-CXLY7YsP.js","assets/dreamMark-hroRghky.js","assets/drive-DR4OIatB.js","assets/household-D6y9BngA.js","assets/interior-jQD3ckJM.js","assets/jsQR-BTSm4W8n.js","assets/latin-600-B_LotR2g.js","assets/latin-700-BFRATCEX.js","assets/learn-CYlyOU8r.js","assets/missions-Cjtxj_iV.js","assets/models-CBOXZ0sj.js","assets/parentPhone-CKgIzmch.js","assets/preload-helper-DNo80Wpa.js","assets/quiz-r7MWKJGj.js","assets/rewards-CgKx48ya.js","assets/rng-CbEBnyjK.js","assets/rolldown-runtime-WkwZ5CU-.js","assets/speech-D7YZvUQ3.js","assets/three.core-B3vAIZv_.js","assets/three.module-Bbp-7wr5.js","assets/tower-B6KtHAlq.js","assets/tower-BGR9Gsbe.js","assets/typing-Cs2zP0Fv.js","assets/voyage-BJPimcDE.js","assets/walk--jOpL1rK.js","assets/walk-BLjl1g_n.js","assets/walk-DAml2EYp.js","assets/work-W9kBLM_b.js","assets/barlow-semi-condensed-latin-500-normal-CFOoVYFH.woff","assets/barlow-semi-condensed-latin-500-normal-G0uxJNrM.woff2","assets/barlow-semi-condensed-latin-600-normal-BkLiAYu4.woff2","assets/barlow-semi-condensed-latin-600-normal-DyOfdMBA.woff","assets/barlow-semi-condensed-latin-700-normal-BMyZXq_9.woff","assets/barlow-semi-condensed-latin-700-normal-BpqDG8I9.woff2","assets/index-D5fYxwmc.css","assets/latin-600-BXaZLg60.css","assets/latin-700-BmxMvEX0.css","assets/tower-CZCmo_xC.css"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('lifecity-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // the page: network first so a new version arrives; the saved copy when offline
    e.respondWith(fetch(r).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('index.html', copy)); return res; }).catch(() => caches.match('index.html', { ignoreVary: true })));
    return;
  }
  e.respondWith(caches.match(r, { ignoreVary: true }).then((hit) => hit || fetch(r)));
});
