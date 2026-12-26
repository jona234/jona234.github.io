// Para que el cartón se pueda volver a abrir sin cobertura. Con internet,
// siempre la versión publicada; sin ella, la última copia.
const ALMACEN = 'cantabingo-carton';
const ARCHIVOS = ['./', 'generador.js', 'textos.js', 'qrcode.js',
  'LilitaOne-Regular.ttf', 'AtkinsonHyperlegible-Regular.ttf', 'AtkinsonHyperlegible-Bold.ttf'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(ALMACEN).then((c) => c.addAll(ARCHIVOS)));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) {
      const copia = r.clone();
      e.waitUntil(caches.open(ALMACEN).then((c) => c.put(e.request, copia)));
    }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
