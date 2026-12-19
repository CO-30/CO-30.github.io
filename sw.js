// LIFE CITY service worker (generated at build)
const CACHE = 'lifecity-5f936dc72d';
const FILES = ["./","index.html","manifest.webmanifest","favicon.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","assets/index-y5G9jvEs.js","assets/city-BlfLdRYO.js","assets/dom-CXLY7YsP.js","assets/dreamMark-DyZeclwz.js","assets/drive-CMy-lRhB.js","assets/household-CLcC7rWF.js","assets/interior-CICVTfQw.js","assets/jsQR-BTSm4W8n.js","assets/latin-600-B_LotR2g.js","assets/latin-700-BFRATCEX.js","assets/learn-DFEjr8Cc.js","assets/missions-BmJjQxLX.js","assets/models-B7sF9ZVv.js","assets/parentPhone-Bs3FVt-B.js","assets/preload-helper-DNo80Wpa.js","assets/quiz-Dvci1VFl.js","assets/rewards-S0HmIxa7.js","assets/rng-CbEBnyjK.js","assets/rolldown-runtime-WkwZ5CU-.js","assets/speech-D7YZvUQ3.js","assets/three.core-DcPFMrlo.js","assets/three.module-9ua2iaWM.js","assets/tower--J0asQRD.js","assets/tower-KlB2Lnwn.js","assets/typing-hWeC3y-r.js","assets/voyage-qM7h0rUC.js","assets/walk-CVHphu0I.js","assets/walk-w7CjyuUC.js","assets/walk-x0MI6sfx.js","assets/work-vGRET0_0.js","assets/barlow-semi-condensed-latin-500-normal-CFOoVYFH.woff","assets/barlow-semi-condensed-latin-500-normal-G0uxJNrM.woff2","assets/barlow-semi-condensed-latin-600-normal-BkLiAYu4.woff2","assets/barlow-semi-condensed-latin-600-normal-DyOfdMBA.woff","assets/barlow-semi-condensed-latin-700-normal-BMyZXq_9.woff","assets/barlow-semi-condensed-latin-700-normal-BpqDG8I9.woff2","assets/index-iLVoLwT-.css","assets/latin-600-BXaZLg60.css","assets/latin-700-BmxMvEX0.css","assets/tower-CZCmo_xC.css"];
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
