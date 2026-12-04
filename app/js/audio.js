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
