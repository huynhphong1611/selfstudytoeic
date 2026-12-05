// Phát file âm thanh ngắn (âm IPA) bằng Web Audio API.
// Dùng fetch + decodeAudioData thay vì <audio> để chạy ổn định offline qua service worker trên iOS.

let ctx = null;
const buffers = new Map();

/** Đường dẫn file âm của một ký hiệu IPA, ví dụ 'iː' -> 'audio/ipa/69-2d0.mp3'. */
export function ipaAudioUrl(sym) {
  return `audio/ipa/${[...sym].map((c) => c.codePointAt(0).toString(16)).join('-')}.mp3`;
}

function context() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  // Safari 17+: cho phép phát cả khi iPhone đang ở chế độ im lặng.
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

async function load(url) {
  if (buffers.has(url)) return buffers.get(url);
  const c = context();
  const data = await (await fetch(url)).arrayBuffer();
  const buf = await new Promise((res, rej) => c.decodeAudioData(data, res, rej));
  buffers.set(url, buf);
  return buf;
}

/** Phát một file; trả về Promise khi phát xong. Gọi trong sự kiện chạm/bấm (yêu cầu của iOS). */
export async function playClip(url) {
  const c = context();
  if (!c) return;
  try {
    const buf = await load(url);
    await new Promise((resolve) => {
      const src = c.createBufferSource();
      src.buffer = buf;
      src.connect(c.destination);
      src.onended = resolve;
      src.start();
    });
  } catch (e) {
    console.warn('Không phát được', url, e);
  }
}

// ---- Phát file ghi sẵn bằng <audio> (kêu cả khi iPhone để im lặng, không phụ thuộc speechSynthesis) ----
const SILENT = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABAAAAlgAenp6enp6enp6enp6enp6enp6enp6enp6pqampqampqampqampqampqampqampqamptPT09PT09PT09PT09PT09PT09PT09PT09P/////////////////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCcQAAAAAAAAJY+/rsqgAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
let media = null;
let mediaUnlocked = false;
let pending = null;

function el() {
  if (!media) {
    media = new Audio();
    media.preload = 'auto';
    media.setAttribute('playsinline', '');
  }
  return media;
}

/** Gọi trong lần chạm đầu tiên để iOS cho phép phát tự động về sau. */
export function unlockMedia() {
  if (mediaUnlocked) return;
  mediaUnlocked = true;
  const a = el();
  if (!a.src || a.paused) {
    a.src = SILENT;
    a.play().catch(() => {});
  }
}

/** Phát một file âm thanh. Trả về Promise resolve khi phát xong / bị dừng / lỗi (lỗi -> reject). */
export function playMedia(url, rate = 1) {
  const a = el();
  mediaUnlocked = true;
  stopMedia();
  return new Promise((resolve, reject) => {
    const done = (err) => {
      a.onended = a.onerror = a.onpause = null;
      if (pending && pending.resolve === resolve) pending = null;
      err ? reject(err) : resolve();
    };
    pending = { resolve, done };
    a.onended = () => done();
    a.onerror = () => done(new Error('media error'));
    a.src = url;
    a.playbackRate = rate;
    a.defaultPlaybackRate = rate;
    const p = a.play();
    if (p && p.catch) p.catch((e) => done(e));
    a.onpause = () => { if (a.ended) return; if (a.currentTime > 0) done(); };
  });
}

export function stopMedia() {
  if (pending) { const d = pending.done; pending = null; d(); }
  if (media && !media.paused) media.pause();
}
