const CACHE_NAME = 'justhold-v6';
const ASSETS = [
  '/',
  '/index.html',
  '/app.html',
  '/exercises-diagrams.js',
  '/ebook.pdf',
  '/privacy.html',
  '/manifest.json',
  '/icon-512.png',
  '/diagrams/hollow-body-hold.png',
  '/diagrams/back-lever.png',
  '/diagrams/l-sit.png',
  '/diagrams/strict-pull-up.png',
  '/diagrams/tuck-planche.png',
  '/diagrams/handstand-kick-up.png',
  '/diagrams/freestanding-handstand.png',
  '/diagrams/full-planche.png',
  '/diagrams/front-lever.png',
  '/diagrams/planche-push-ups.png',
  '/diagrams/planche-lean.png',
  '/diagrams/pseudo-planche-push-ups.png',
  '/diagrams/pike-push-ups.png',
  '/diagrams/support-hold.png',
  '/diagrams/handstand-push-up.png',
  '/diagrams/straddle-handstand-press.png',
  '/diagrams/australian-rows.png',
  '/diagrams/tuck-front-lever.png',
  '/diagrams/straddle-planche.png',
  '/diagrams/bar-muscle-up.png',
  '/diagrams/dead-hang-scapular-pull-ups.png',
  '/diagrams/arch-body-hold.png',
  '/diagrams/one-arm-handstand.png',
  '/diagrams/one-arm-pull-up.png',
  '/diagrams/90-degree-hspu.png',
  '/diagrams/maltese.png',
  '/diagrams/wall-walk.png',
  '/diagrams/advanced-tuck-planche.png',
  '/diagrams/half-lay-planche.png',
  '/diagrams/tuck-planche-push-ups.png',
  '/diagrams/tuck-to-straddle-planche.png',
  '/diagrams/l-sit-to-tuck-planche.png',
  '/diagrams/scapular-push-ups.png',
  '/diagrams/wrist-prep-leans.png',
  '/diagrams/wall-plank-protraction.png',
  '/diagrams/ring-maltese.png',
  '/diagrams/ring-maltese-iron-cross.png',
  '/diagrams/advanced-tuck-front-lever.png',
  '/diagrams/single-leg-front-lever.png',
  '/diagrams/half-lay-front-lever.png',
  '/diagrams/ice-cream-makers.png',
  '/diagrams/tuck-front-lever-rows.png',
  '/diagrams/archer-pull-ups.png',
  '/diagrams/explosive-chest-to-bar.png',
  '/diagrams/skin-the-cat.png',
  '/diagrams/hefesto.png',
  '/diagrams/chest-to-wall-handstand.png',
  '/diagrams/wall-handstand-shoulder-taps.png',
  '/diagrams/wall-scissor-balance.png',
  '/diagrams/pike-hold-elevated.png',
  '/diagrams/tripod-crow-pose.png',
  '/diagrams/hip-stack-toe-floats.png',
  '/diagrams/pike-handstand-press.png',
  '/diagrams/bent-arm-press-handstand.png',
  '/diagrams/one-arm-handstand-flag.png',
  '/diagrams/korean-dips.png',
  '/diagrams/russian-dips.png',
  '/diagrams/straight-bar-dips.png',
  '/diagrams/dragon-flag.png',
  '/diagrams/hanging-leg-raises.png',
  '/diagrams/v-sit-compression.png',
  '/diagrams/seated-pike-fold.png',
  '/diagrams/german-hang-shoulder-dislocates.png',
    '/diagrams/reverse-wrist-stretch.png',
  '/diagrams/doorway-bicep-chest-stretch.png',
  '/diagrams/childs-pose.png',
  '/diagrams/supine-nasal-breathing.png',
  '/diagrams/bicep-tendon-supinated-lean.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const isHTML =
    event.request.mode === 'navigate' ||
    (event.request.headers.get('accept') || '').includes('text/html');

  if (isHTML) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
