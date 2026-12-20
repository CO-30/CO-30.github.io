// LIFE CITY service worker (generated at build)
const CACHE = 'lifecity-7caa49b814';
const FILES = ["./","index.html","manifest.webmanifest","favicon.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","assets/index-E5roL0zE.js","assets/ambience--ugM0K-5.js","assets/city-bg_Ge-P_.js","assets/craft-atfzQrLM.js","assets/defineProperty-BbfpZ9Tg.js","assets/dom-Do500bCa.js","assets/dreamMark-CGJTGq1Z.js","assets/drive-BNIVkpjR.js","assets/grain-DgBNKMOZ.js","assets/household-YCbvh9UM.js","assets/interior-VKJK1YHA.js","assets/jsQR-D28phs_i.js","assets/latin-600-B_LotR2g.js","assets/latin-700-BFRATCEX.js","assets/learn-BtIl1yaE.js","assets/light-CmjlCk8l.js","assets/missions-Bd4jHuJH.js","assets/models-FzVybzh9.js","assets/nature-CRFsi7Ep.js","assets/nature-D7K2qoZz.js","assets/parentPhone-BXxA3evh.js","assets/park-BhpqrFHa.js","assets/plants-ATroWdoU.js","assets/preload-helper-Cbnutd40.js","assets/quiz-C7RracyQ.js","assets/rewards-DMSu0_wM.js","assets/rng-CbEBnyjK.js","assets/rolldown-runtime-XKyaHtl9.js","assets/speech-d0Ab6ydt.js","assets/three.module-kp8M5c_S.js","assets/tower-BdhPIoBn.js","assets/tower-CoJqctcr.js","assets/typing-CDHi_KSc.js","assets/voyage-BW3_nlFQ.js","assets/walk-BNLyds_y.js","assets/walk-CEBTPVO2.js","assets/walk-D2bDfjxp.js","assets/wallet-DeYzKt4R.js","assets/work-DAKYBWop.js","assets/barlow-semi-condensed-latin-500-normal-CFOoVYFH.woff","assets/barlow-semi-condensed-latin-500-normal-G0uxJNrM.woff2","assets/barlow-semi-condensed-latin-600-normal-BkLiAYu4.woff2","assets/barlow-semi-condensed-latin-600-normal-DyOfdMBA.woff","assets/barlow-semi-condensed-latin-700-normal-BMyZXq_9.woff","assets/barlow-semi-condensed-latin-700-normal-BpqDG8I9.woff2","assets/buildings-BP1OGyhV.webp","assets/index-CqhZumTy.css","assets/latin-600-BXaZLg60.css","assets/latin-700-BmxMvEX0.css","assets/tower-CZCmo_xC.css"];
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
