// Offline support. Bump VERSION whenever you change the files listed in SHELL.
const VERSION = 'v12';
const CACHE = 'step1-' + VERSION;
const SHELL = [
  './',
  './index.html',
  './exhibits.js',
  './questions-original.js',
  './questions/bank-01.js',
  './questions/bank-02.js',
  './questions/bank-03.js',
  './questions/bank-04.js',
  './questions/bank-05.js',
  './questions/bank-06.js',
  './questions/bank-07.js',
  './questions/bank-08.js',
  './questions/bank-09.js',
  './questions/bank-10.js',
  './questions/bank-11.js',
  './questions/bank-12.js',
  './questions-medmcqa.js',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('step1-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // The page itself: try the network first so updates show up, fall back to the saved copy offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Same-site files and Google Fonts: use the saved copy right away, refresh it in the background.
  if (url.origin === location.origin || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(CACHE).then(c => c.match(req).then(hit => {
        const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
  }
});
