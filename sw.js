const CACHE_NAME = 'justhold-v7';
const ASSETS = [
  '/',
  '/index.html',
  '/app.html',
  '/exercises-diagrams.js',
  '/ebook.pdf',
  '/privacy.html',
  '/manifest.json',
  '/icon-512.png',
  '/hollow-body-hold.png',
  '/back-lever.png',
  '/l-sit.png',
  '/strict-pull-up.png',
  '/tuck-planche.png',
  '/handstand-kick-up.png',
  '/freestanding-handstand.png',
  '/full-planche.png',
  '/front-lever.png',
  '/planche-push-ups.png',
  '/planche-lean.png',
  '/pseudo-planche-push-ups.png',
  '/pike-push-ups.png',
  '/support-hold.png',
  '/handstand-push-up.png',
  '/straddle-handstand-press.png',
  '/australian-rows.png',
  '/tuck-front-lever.png',
  '/straddle-planche.png',
  '/bar-muscle-up.png',
  '/dead-hang-scapular-pull-ups.png',
  '/arch-body-hold.png',
  '/one-arm-handstand.png',
  '/one-arm-pull-up.png',
  '/90-degree-hspu.png',
  '/maltese.png',
  '/wall-walk.png',
  '/advanced-tuck-planche.png',
  '/half-lay-planche.png',
  '/tuck-planche-push-ups.png',
  '/tuck-to-straddle-planche.png',
  '/l-sit-to-tuck-planche.png',
  '/scapular-push-ups.png',
  '/wrist-prep-leans.png',
  '/wall-plank-protraction.png',
  '/ring-maltese.png',
  '/ring-maltese-iron-cross.png',
  '/advanced-tuck-front-lever.png',
  '/single-leg-front-lever.png',
  '/half-lay-front-lever.png',
  '/ice-cream-makers.png',
  '/tuck-front-lever-rows.png',
  '/archer-pull-ups.png',
  '/explosive-chest-to-bar.png',
  '/skin-the-cat.png',
  '/hefesto.png',
  '/chest-to-wall-handstand.png',
  '/wall-handstand-shoulder-taps.png',
  '/wall-scissor-balance.png',
  '/pike-hold-elevated.png',
  '/tripod-crow-pose.png',
  '/hip-stack-toe-floats.png',
  '/pike-handstand-press.png',
  '/bent-arm-press-handstand.png',
  '/one-arm-handstand-flag.png',
  '/korean-dips.png',
  '/russian-dips.png',
  '/straight-bar-dips.png',
  '/dragon-flag.png',
  '/hanging-leg-raises.png',
  '/v-sit-compression.png',
  '/seated-pike-fold.png',
  '/german-hang-shoulder-dislocates.png',
    '/reverse-wrist-stretch.png',
  '/doorway-bicep-chest-stretch.png',
  '/childs-pose.png',
  '/supine-nasal-breathing.png',
  '/bicep-tendon-supinated-lean.png',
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
