// LIFE CITY service worker (generated at build)
const CACHE = 'lifecity-eb08f87cbc';
const FILES = ["./","index.html","manifest.webmanifest","favicon.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","assets/index-DYQj4ByL.js","assets/ambience-BoP1Kwdv.js","assets/city-Ce7BKQk6.js","assets/craft-atfzQrLM.js","assets/defineProperty-BbfpZ9Tg.js","assets/dom-Do500bCa.js","assets/dreamMark-DURqbbSr.js","assets/drive-BNIVkpjR.js","assets/fireModels-BItJYnFt.js","assets/gomi-BUnjS-yt.js","assets/grain-DgBNKMOZ.js","assets/household-BT6kEj-Z.js","assets/interior-B54APMKI.js","assets/jsQR-D28phs_i.js","assets/latin-600-B_LotR2g.js","assets/latin-700-BFRATCEX.js","assets/learn-BkPWG_7D.js","assets/light-DhedKyrb.js","assets/missions-BXoTI5Bz.js","assets/models-Bp-7GjQ7.js","assets/nature-C9IDj6On.js","assets/nature-D7K2qoZz.js","assets/orient-BS9WymDc.js","assets/parentPhone-bnuA78GV.js","assets/park-BVHYJ6nq.js","assets/plants-ATroWdoU.js","assets/quiz-DQ5aAZzX.js","assets/rewards-SmibCFmn.js","assets/rng-CbEBnyjK.js","assets/rolldown-runtime-XKyaHtl9.js","assets/speech-d0Ab6ydt.js","assets/three.module-kp8M5c_S.js","assets/tower-BTtDi-dT.js","assets/tower-DwCgLugM.js","assets/typing-DjA3ankb.js","assets/voyage-CCnorej1.js","assets/walk-C_CdBlAd.js","assets/walk-D9qkqGJV.js","assets/walk-lgqyGiO2.js","assets/wallet-DeYzKt4R.js","assets/work-B176JXaW.js","assets/barlow-semi-condensed-latin-500-normal-CFOoVYFH.woff","assets/barlow-semi-condensed-latin-500-normal-G0uxJNrM.woff2","assets/barlow-semi-condensed-latin-600-normal-BkLiAYu4.woff2","assets/barlow-semi-condensed-latin-600-normal-DyOfdMBA.woff","assets/barlow-semi-condensed-latin-700-normal-BMyZXq_9.woff","assets/barlow-semi-condensed-latin-700-normal-BpqDG8I9.woff2","assets/buildings-BP1OGyhV.webp","assets/gomi-C-bRBdKh.css","assets/index-CqhZumTy.css","assets/latin-600-BXaZLg60.css","assets/latin-700-BmxMvEX0.css","assets/tower-CZCmo_xC.css"];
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
