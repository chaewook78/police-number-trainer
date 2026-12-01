const CACHE = 'police-number-trainer-v4';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './assets/icon-192.png', './assets/icon-512.png',
  './assets/original-number-summary.pdf',
  './assets/2027-after-publication-supplement.pdf',
  './assets/filgi-note-supplement.pdf',
  ...Array.from({length: 27}, (_, i) => `./assets/page-${String(i + 1).padStart(2, '0')}.jpg`)
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(FILES.map(async path => {
      try {
        const request = new Request(new URL(path, self.registration.scope), {cache: 'reload'});
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response);
      } catch (_) {
        // One missing asset must not prevent the app shell from installing.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('police-number-trainer-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.includes('/assets/')) {
    event.respondWith((async () => {
      const cached = await caches.match(event.request);
      if (cached) return cached;
      try {
        const response = await fetch(event.request);
        if (response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(event.request, response.clone());
        }
        return response;
      } catch (_) {
        return new Response('원문 파일을 불러오지 못했습니다. 연결 상태와 GitHub assets 폴더를 확인해 주세요.', {
          status: 404,
          headers: {'Content-Type': 'text/plain; charset=utf-8'}
        });
      }
    })());
    return;
  }

  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(event.request);
        const cache = await caches.open(CACHE);
        await cache.put('./index.html', response.clone());
        return response;
      } catch (_) {
        return (await caches.match('./index.html')) || Response.error();
      }
    })());
  }
});
