/* Prati lako – service worker: aplikacija i OCR rade bez interneta */
const V = 'pratilako-v2';
const SHELL = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png',
  './vendor/zxing/zxing.min.js'
];
const OCR = [
  './vendor/ocr/tesseract.min.js', './vendor/ocr/worker.min.js',
  './vendor/ocr/core/tesseract-core-lstm.wasm.js',
  './vendor/ocr/core/tesseract-core-simd-lstm.wasm.js',
  './vendor/ocr/core/tesseract-core-relaxedsimd-lstm.wasm.js',
  './vendor/ocr/lang/hrv.traineddata.gz', './vendor/ocr/lang/eng.traineddata.gz'
];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    await c.addAll(SHELL);
    // OCR datoteke su veće – ne ruše instalaciju ako nešto zapne
    await Promise.allSettled(OCR.map(u => c.add(u)));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // stranica: prvo mreža (da stigne nova verzija), inače spremljena
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => {
      const cp = res.clone(); caches.open(V).then(c => c.put('./index.html', cp)); return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  if (u.origin === location.origin) {
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
      return res;
    })));
    return;
  }
  // Google fontovi: spremi kopiju za rad bez interneta
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(r).then(hit => {
      const net = fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; }).catch(() => hit);
      return hit || net;
    }));
  }
  // ostalo (Open Food Facts) ide normalno na mrežu
});
