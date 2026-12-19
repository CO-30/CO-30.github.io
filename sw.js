// LIFE CITY service worker (generated at build)
const CACHE = 'lifecity-7adfa13d67';
const FILES = ["./","index.html","manifest.webmanifest","favicon.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","assets/index-I-cifn71.js","assets/ambience-9UxE5U6N.js","assets/city-B2WOSZ8b.js","assets/craft-atfzQrLM.js","assets/defineProperty-BbfpZ9Tg.js","assets/dom-Do500bCa.js","assets/dreamMark-V7bte9dX.js","assets/drive-DAt9gwHB.js","assets/grain-BlOtEmqy.js","assets/household-CZaDJ6uE.js","assets/interior-CL6rfZxL.js","assets/jsQR-D28phs_i.js","assets/latin-600-B_LotR2g.js","assets/latin-700-BFRATCEX.js","assets/learn-ByL_PRwf.js","assets/light-ChvQ4P9U.js","assets/missions-YUON8jXQ.js","assets/models-Dh0RYKbz.js","assets/nature-D7K2qoZz.js","assets/nature-MuzPbdUq.js","assets/parentPhone-CY1MmBi-.js","assets/park-DzG-RicF.js","assets/plants-BFQ4fBNU.js","assets/preload-helper-B6ClMHni.js","assets/quiz-C6Es3acs.js","assets/rewards-BoFu0nZk.js","assets/rng-CbEBnyjK.js","assets/rolldown-runtime-XKyaHtl9.js","assets/speech-d0Ab6ydt.js","assets/three.module-Cg0qd42p.js","assets/tower-Bm19TpQS.js","assets/tower-BsnBOBIN.js","assets/typing-C5jflcjo.js","assets/voyage-DbZOKXIY.js","assets/walk-BMnuHbGV.js","assets/walk-DDAf66Bp.js","assets/walk-Dtsq2TzO.js","assets/wallet-DeYzKt4R.js","assets/work-BsHlWerF.js","assets/barlow-semi-condensed-latin-500-normal-CFOoVYFH.woff","assets/barlow-semi-condensed-latin-500-normal-G0uxJNrM.woff2","assets/barlow-semi-condensed-latin-600-normal-BkLiAYu4.woff2","assets/barlow-semi-condensed-latin-600-normal-DyOfdMBA.woff","assets/barlow-semi-condensed-latin-700-normal-BMyZXq_9.woff","assets/barlow-semi-condensed-latin-700-normal-BpqDG8I9.woff2","assets/index-BjymR5b_.css","assets/latin-600-BXaZLg60.css","assets/latin-700-BmxMvEX0.css","assets/tower-CZCmo_xC.css"];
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
