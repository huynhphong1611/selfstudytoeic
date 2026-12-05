// Đọc tiếng Anh bằng giọng máy (Web Speech API) – hoạt động offline trên iPhone/Mac/Windows.
import { store } from './store.js';
import { CLIPS } from '../audio/clips.js';
import { playMedia, stopMedia, unlockMedia } from './audio.js';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
const IS_IOS = typeof navigator !== 'undefined' &&
  (/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

// Giọng "vui" của Apple (Bubbles, Whisper, Zarvox...) đọc khó nghe hoặc gần như im lặng: loại bỏ.
const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical|pipe|junior|ralph|kathy|princess|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;

let voices = [];
function loadVoices() {
  voices = synth ? synth.getVoices().filter((v) => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name)) : [];
}
if (synth) {
  loadVoices();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
  else synth.onvoiceschanged = loadVoices;
}

export const ttsSupported = () => !!synth;

/** Chọn giọng. Trên iOS chỉ chọn giọng có sẵn trên máy (localService); nếu không chắc thì để iOS tự chọn theo lang. */
export function pickVoice(list, lang, gender, ios = IS_IOS) {
  const norm = (l) => l.replace('_', '-').toLowerCase();
  let pool = list.filter((v) => norm(v.lang).startsWith(lang.toLowerCase()));
  if (ios) pool = pool.filter((v) => v.localService !== false);
  if (!pool.length) return null;
  const female = /samantha|karen|moira|tessa|serena|victoria|allison|ava|susan|zira|female|kate|catherine|fiona|libby|sonia|jenny|aria|martha|nicky/i;
  const male = /daniel|alex|fred|tom|aaron|arthur|oliver|gordon|david|mark|male|guy|ryan|lee|rishi/i;
  if (gender === 'W') return pool.find((v) => female.test(v.name)) || (ios ? null : pool[0]);
  if (gender === 'M') return pool.find((v) => male.test(v.name)) || (ios ? null : pool[Math.min(1, pool.length - 1)]);
  if (ios) return pool.find((v) => v.default) || null; // để iOS dùng giọng mặc định của ngôn ngữ
  return pool.find((v) => v.default) || pool[0];
}

// iOS chỉ cho phát giọng đọc lần đầu khi đang trong một lần chạm. Mồi một câu rỗng ở lần chạm đầu tiên
// để các lần phát tự động sau (thẻ từ, bài nghe) không bị chặn.
let unlocked = false;
function unlock() {
  unlockMedia();
  if (unlocked || !synth) return;
  unlocked = true;
  try {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    synth.speak(u);
  } catch {}
}
if (typeof document !== 'undefined') {
  // Lắng nghe ở pha bubble: nếu nút vừa bấm đã tự phát âm thì không cần mồi nữa (tránh cancel câu vừa đọc).
  ['click', 'keydown'].forEach((ev) => document.addEventListener(ev, unlock, { passive: true }));
}

// Safari có thể thu hồi (GC) utterance trước khi đọc xong, làm mất tiếng và không gọi onend: giữ tham chiếu.
const live = new Set();
let latest = 0;
let hintShown = false;
function hint() {
  if (hintShown) return;
  hintShown = true;
  window.dispatchEvent(new CustomEvent('speech-hint', {
    detail: IS_IOS
      ? 'Không nghe thấy tiếng? Gạt nút bên hông iPhone để tắt chế độ im lặng và tăng âm lượng.'
      : 'Không phát được giọng đọc. Kiểm tra âm lượng hoặc thử trình duyệt khác.',
  }));
}

/** Tên file ghi sẵn cho một câu (nếu có). Giọng nam dùng khóa "M|câu". */
export function clipFor(text, gender) {
  if (gender === 'M' && CLIPS['M|' + text]) return `audio/tts/${CLIPS['M|' + text]}.mp3`;
  return CLIPS[text] ? `audio/tts/${CLIPS[text]}.mp3` : null;
}

/** Đọc một câu: ưu tiên file ghi sẵn, không có thì dùng giọng đọc của máy. Promise luôn resolve. */
export function speak(text, opts = {}) {
  const s = store.settings();
  const clip = s.voiceSource !== 'tts' ? clipFor(text, opts.gender) : null;
  if (clip) {
    const r = Math.min(1.5, Math.max(0.5, (opts.rate || s.rate || 0.9) / 0.9));
    return playMedia(clip, r).catch(() => speakTTS(text, opts));
  }
  return speakTTS(text, opts);
}

function speakTTS(text, { lang, gender, rate } = {}) {
  return new Promise((resolve) => {
    if (!synth || !text) return resolve();
    unlocked = true;
    const id = ++latest;
    const s = store.settings();
    const make = () => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang || s.accent || 'en-US';
      const v = pickVoice(voices, u.lang, gender);
      if (v) u.voice = v;
      u.rate = rate || s.rate || 0.9;
      if (gender === 'M' && !v) u.pitch = 0.85;
      if (gender === 'W' && !v) u.pitch = 1.1;
      return u;
    };
    let started = false, done = false;
    const finish = () => { if (done) return; done = true; clearTimeout(guard); resolve(); };
    const attach = (u) => {
      live.add(u);
      u.onstart = () => { started = true; };
      u.onend = u.onerror = () => { live.delete(u); finish(); };
    };
    // Dừng câu đang đọc dở; trên iOS synth có thể bị kẹt ở trạng thái "paused".
    if (synth.speaking || synth.pending) synth.cancel();
    if (synth.paused) synth.resume();
    const u = make(); attach(u);
    synth.speak(u);
    // Nếu sau 1 giây vẫn chưa bắt đầu (lỗi hay gặp trên iOS), thử lại một lần.
    setTimeout(() => {
      if (started || done) return;
      if (id !== latest) return finish(); // người dùng đã bấm phát câu khác
      synth.cancel();
      const u2 = make(); attach(u2);
      synth.speak(u2);
      setTimeout(() => { if (!started && !done) { hint(); finish(); } }, 1500);
    }, 1000);
    // Chặn treo vô hạn nếu onend không bao giờ được gọi.
    const guard = setTimeout(finish, 4000 + text.length * 150);
  });
}

export function stop() { stopMedia(); if (synth && (synth.speaking || synth.pending)) synth.cancel(); }

/** Đọc lần lượt nhiều lượt thoại, đổi giọng nam/nữ. */
export async function speakLines(lines, opts = {}) {
  stop();
  for (const [who, text] of lines) {
    if (opts.cancelled?.()) break;
    await speak(text, { gender: who });
    await new Promise((r) => setTimeout(r, 300));
  }
}

// Nhận diện giọng nói (tùy chọn – Safari iOS 14.5+, Chrome).
const Rec = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
export const recognitionSupported = () => !!Rec;

export function listen(lang = 'en-US') {
  return new Promise((resolve, reject) => {
    if (!Rec) return reject(new Error('Trình duyệt không hỗ trợ nhận diện giọng nói'));
    const r = new Rec();
    r.lang = lang; r.interimResults = false; r.maxAlternatives = 3;
    r.onresult = (e) => resolve([...e.results[0]].map((a) => a.transcript));
    r.onerror = (e) => reject(new Error(e.error || 'Lỗi micro'));
    r.onnomatch = () => resolve([]);
    r.start();
  });
}
