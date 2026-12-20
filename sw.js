// LIFE CITY service worker (generated at build)
const CACHE = 'lifecity-53acd96863';
const FILES = ["./","index.html","manifest.webmanifest","favicon.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","assets/index-H5Fx0EYx.js","assets/ambience-DZ-4Rqog.js","assets/city-CbmrpfN5.js","assets/craft-atfzQrLM.js","assets/defineProperty-BbfpZ9Tg.js","assets/dom-Do500bCa.js","assets/dreamMark-CG2VGTWr.js","assets/drive-BNIVkpjR.js","assets/fireModels-CK2cF-9B.js","assets/gomi-JzJkCBzd.js","assets/grain-DgBNKMOZ.js","assets/household-DmDd27M1.js","assets/interior-Ct6vO-Jg.js","assets/jsQR-D28phs_i.js","assets/latin-600-B_LotR2g.js","assets/latin-700-BFRATCEX.js","assets/learn-1lPhIf8M.js","assets/light-ljPE503E.js","assets/missions-BQmlwxy8.js","assets/models-sbMvKRAr.js","assets/nature-CeJVHy2S.js","assets/nature-ZO3Kg620.js","assets/orient-BS9WymDc.js","assets/parentPhone-EAyt0NT5.js","assets/park-DUeuoisX.js","assets/plants-ATroWdoU.js","assets/quiz-C3a5348u.js","assets/rewards-ClxlCiTE.js","assets/rng-CbEBnyjK.js","assets/rolldown-runtime-XKyaHtl9.js","assets/speech-d0Ab6ydt.js","assets/three.module-kp8M5c_S.js","assets/tower-3uAOVYrf.js","assets/tower-Cam6UYZD.js","assets/typing-ChPFZFmO.js","assets/voyage-DDTZKMpQ.js","assets/walk-Cd9wsxdU.js","assets/walk-DYidmUY8.js","assets/walk-G4NbhQbx.js","assets/wallet-DeYzKt4R.js","assets/work-q3DNFZ7e.js","assets/barlow-semi-condensed-latin-500-normal-CFOoVYFH.woff","assets/barlow-semi-condensed-latin-500-normal-G0uxJNrM.woff2","assets/barlow-semi-condensed-latin-600-normal-BkLiAYu4.woff2","assets/barlow-semi-condensed-latin-600-normal-DyOfdMBA.woff","assets/barlow-semi-condensed-latin-700-normal-BMyZXq_9.woff","assets/barlow-semi-condensed-latin-700-normal-BpqDG8I9.woff2","assets/buildings-BP1OGyhV.webp","assets/gomi-C-bRBdKh.css","assets/index-CqhZumTy.css","assets/latin-600-BXaZLg60.css","assets/latin-700-BmxMvEX0.css","assets/tower-CZCmo_xC.css"];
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
