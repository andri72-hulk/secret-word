/* Secret Word: funzionamento offline.
   Alla prima apertura con internet mette in cache tutti i file dell'app.
   Strategia: rete se disponibile (e aggiorna la cache), altrimenti cache.
   Quando cambi i file, aumenta il numero di versione e aggiorna FILES. */
const CACHE = 'secret-word-v3';
const FILES = [
  './',
  './index.html',
  './words.js',
  './dicebear.js',
  './manifest.webmanifest',
  './icon.png',
  './icon-32.png',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('secret-word-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !fonts) return;

  e.respondWith(
    fetch(req)
      .then(res => {
        /* salva in cache anche i font di Google, così restano disponibili offline */
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: sameOrigin }).then(hit =>
          hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())
        )
      )
  );
});
