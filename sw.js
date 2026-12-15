// Offline support. Bump VERSION whenever you change the files listed in SHELL or MEDIA.
// tools/check_questions.js checks that every photo and sound a question uses is in MEDIA.
const VERSION = 'v40';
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
  './questions/bank-13.js',
  './questions/bank-14.js',
  './questions/bank-15.js',
  './questions/bank-16.js',
  './questions/bank-17.js',
  './questions/bank-18.js',
  './questions/bank-19.js',
  './questions/bank-20.js',
  './questions/bank-21.js',
  './questions/bank-22.js',
  './questions/bank-23.js',
  './questions/bank-24.js',
  './questions/bank-25.js',
  './questions/bank-26.js',
  './questions/bank-27.js',
  './questions/bank-28.js',
  './questions/bank-29.js',
  './questions/bank-30.js',
  './questions/bank-31.js',
  './questions/bank-32.js',
  './questions-medmcqa.js',
  './config.js',
  './stats.js',
  './account.js',
  './dashboard.js',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/favicon-32.png'
];

// Photos and heart/lung sounds used by questions, saved for offline use.
const MEDIA = [
  './images/acanthosis-nigricans-armpit.jpg',
  './images/actinic-keratosis-biopsy.jpg',
  './images/aortic-dissection-cxr.jpg',
  './images/basal-cell-carcinoma-nose.jpg',
  './images/basophilic-stippling.jpg',
  './images/bullous-pemphigoid-arm.jpg',
  './images/complete-mole-ultrasound.jpg',
  './images/dermatitis-herpetiformis-buttocks.jpg',
  './images/falciparum-ring-forms.jpg',
  './images/gottron-papules.jpg',
  './images/horseshoe-kidney-ct.jpg',
  './images/melanoma-upper-back.jpg',
  './images/osteosarcoma-distal-femur.jpg',
  './images/paget-disease-pelvis.jpg',
  './images/pellagra-neck.jpg',
  './images/pemphigus-vulgaris-back.jpg',
  './images/pneumocystis-chest-xray.jpg',
  './images/promyelocyte-auer-rods.jpg',
  './images/pseudomembranous-colitis.jpg',
  './images/psoriasis-plaque-arm.jpg',
  './images/reed-sternberg-cell.jpg',
  './images/sarcoidosis-hilar-nodes.jpg',
  './images/spherocytes-smear.jpg',
  './images/tension-pneumothorax-right.jpg',
  './images/urate-crystal-polarized.jpg',
  './audio/aortic-regurgitation.mp3',
  './audio/aortic-stenosis.mp3',
  './audio/coarse-crackles.mp3',
  './audio/fine-crackles.mp3',
  './audio/friction-rub.mp3',
  './audio/hcm-murmur.mp3',
  './audio/holosystolic-murmur.mp3',
  './audio/pda-continuous.mp3',
  './audio/s3-gallop.mp3',
  './audio/stridor-wheeze.mp3',
  './audio/tetralogy-murmur.mp3',
  './audio/wheezes.mp3'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.concat(MEDIA))).then(() => self.skipWaiting()));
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
