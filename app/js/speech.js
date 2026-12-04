// Đọc tiếng Anh bằng giọng máy (Web Speech API) – hoạt động offline trên iPhone/Mac/Windows.
import { store } from './store.js';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
let voices = [];
function loadVoices() { voices = synth ? synth.getVoices().filter((v) => /^en[-_]/i.test(v.lang)) : []; }
if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

export const ttsSupported = () => !!synth;

function pickVoice(lang, gender) {
  const list = voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(lang.toLowerCase()));
  const pool = list.length ? list : voices;
  if (!pool.length) return null;
  const female = /samantha|karen|moira|tessa|serena|victoria|allison|ava|susan|zira|female|kate|catherine|fiona|libby|sonia|jenny|aria/i;
  const male = /daniel|alex|fred|tom|aaron|arthur|oliver|gordon|david|mark|male|guy|ryan|lee|rishi/i;
  if (gender === 'W') return pool.find((v) => female.test(v.name)) || pool[0];
  if (gender === 'M') return pool.find((v) => male.test(v.name)) || pool[Math.min(1, pool.length - 1)];
  return pool[0];
}

/** Đọc một câu. Trả về Promise khi đọc xong. */
export function speak(text, { lang, gender, rate } = {}) {
  return new Promise((resolve) => {
    if (!synth) return resolve();
    const s = store.settings();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || s.accent || 'en-US';
    const v = pickVoice(u.lang, gender);
    if (v) u.voice = v;
    u.rate = rate || s.rate || 0.9;
    if (gender === 'M' && !v) u.pitch = 0.8;
    u.onend = u.onerror = () => resolve();
    synth.speak(u);
  });
}

export function stop() { if (synth) synth.cancel(); }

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
