// Service worker: cache toàn bộ app để học offline.
// Khi sửa bất kỳ file nào trong app/, hãy tăng VERSION để người dùng nhận bản mới.
const VERSION = 'v1.0.0';
const CACHE = `toeic-${VERSION}`;
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'js/main.js',
  'js/quiz.js',
  'js/speech.js',
  'js/srs.js',
  'js/store.js',
  'js/util.js',
  'js/views/grammar.js',
  'js/views/home.js',
  'js/views/practice.js',
  'js/views/pron.js',
  'js/views/vocab.js',
  'data/grammar.js',
  'data/listening.js',
  'data/pronunciation.js',
  'data/reading.js',
  'data/vocab.js',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('toeic-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache-first cho file tĩnh, có cập nhật nền (stale-while-revalidate).
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
      if (cached) { e.waitUntil(network); return cached; }
      const res = await network;
      if (res) return res;
      if (req.mode === 'navigate') return cache.match('index.html');
      return new Response('', { status: 504 });
    })
  );
});
