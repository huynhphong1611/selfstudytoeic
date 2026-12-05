// Service worker: cache toàn bộ app để học offline.
// Khi sửa bất kỳ file nào trong app/, hãy tăng VERSION để người dùng nhận bản mới.
const VERSION = 'v1.2.1';
const CACHE = `toeic-${VERSION}`;
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'js/audio.js',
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
  'audio/clips.js',
  'audio/ipa/14b.mp3',
  'audio/ipa/251-2d0.mp3',
  'audio/ipa/252.mp3',
  'audio/ipa/254-26a.mp3',
  'audio/ipa/254-2d0.mp3',
  'audio/ipa/259-28a.mp3',
  'audio/ipa/259.mp3',
  'audio/ipa/25c-2d0.mp3',
  'audio/ipa/26a-259.mp3',
  'audio/ipa/26a.mp3',
  'audio/ipa/283.mp3',
  'audio/ipa/28a-259.mp3',
  'audio/ipa/28a.mp3',
  'audio/ipa/28c.mp3',
  'audio/ipa/292.mp3',
  'audio/ipa/3b8.mp3',
  'audio/ipa/61-26a.mp3',
  'audio/ipa/61-28a.mp3',
  'audio/ipa/62.mp3',
  'audio/ipa/64-292.mp3',
  'audio/ipa/64.mp3',
  'audio/ipa/65-259.mp3',
  'audio/ipa/65-26a.mp3',
  'audio/ipa/65.mp3',
  'audio/ipa/66.mp3',
  'audio/ipa/67.mp3',
  'audio/ipa/68.mp3',
  'audio/ipa/69-2d0.mp3',
  'audio/ipa/6a.mp3',
  'audio/ipa/6b.mp3',
  'audio/ipa/6c.mp3',
  'audio/ipa/6d.mp3',
  'audio/ipa/6e.mp3',
  'audio/ipa/70.mp3',
  'audio/ipa/72.mp3',
  'audio/ipa/73.mp3',
  'audio/ipa/74-283.mp3',
  'audio/ipa/74.mp3',
  'audio/ipa/75-2d0.mp3',
  'audio/ipa/76.mp3',
  'audio/ipa/77.mp3',
  'audio/ipa/7a.mp3',
  'audio/ipa/e6.mp3',
  'audio/ipa/f0.mp3',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = (await caches.keys()).filter((k) => k.startsWith('toeic-') && k !== CACHE);
    const cur = await caches.open(CACHE);
    for (const k of keys) {
      // Giữ lại file âm thanh đã tải ở phiên bản trước để không phải tải lại.
      const old = await caches.open(k);
      for (const req of await old.keys()) if (req.url.includes('/audio/tts/') && !(await cur.match(req))) await cur.put(req, await old.match(req));
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

// File âm thanh từ/câu (audio/tts/) không cache sẵn khi cài (≈11 MB) mà cache khi phát lần đầu
// hoặc khi bấm "Tải toàn bộ âm thanh" trong trang Tiến độ.

// Safari gửi yêu cầu Range khi phát <audio>; trả về 206 từ bản đã cache để phát được offline.
async function rangeResponse(res, rangeHeader) {
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(rangeHeader || '');
  const size = buf.byteLength;
  let start = m && m[1] ? +m[1] : 0;
  let end = m && m[2] ? +m[2] : size - 1;
  if (m && !m[1] && m[2]) { start = Math.max(0, size - +m[2]); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}

async function fullResponse(cache, url) {
  const hit = await cache.match(url);
  if (hit) return hit;
  const res = await fetch(url);
  if (res.ok && res.status === 200) await cache.put(url, res.clone());
  return res;
}

// Cache-first cho file tĩnh, có cập nhật nền (stale-while-revalidate).
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;

  if (url.pathname.includes('/audio/')) {
    e.respondWith(caches.open(CACHE).then(async (cache) => {
      const clean = url.origin + url.pathname;
      const res = await fullResponse(cache, clean);
      const range = req.headers.get('range');
      return range && res.ok ? rangeResponse(res, range) : res;
    }).catch(() => new Response('', { status: 504 })));
    return;
  }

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
