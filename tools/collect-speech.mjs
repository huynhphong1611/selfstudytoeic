// Liệt kê mọi câu/từ tiếng Anh mà app sẽ đọc, để tạo sẵn file âm thanh.
// Xuất JSON: [{ text, male }]. Dùng bởi tools/gen-speech-audio.py
import { ALL_WORDS } from '../app/data/vocab.js';
import { VOWELS, DIPHTHONGS, CONSONANTS, MINIMAL_PAIRS, LESSONS as PRON } from '../app/data/pronunciation.js';
import { PART1, PART2, PART3, PART4 } from '../app/data/listening.js';

const items = new Map();
const add = (text, male = false) => { const k = (male ? 'M|' : '') + text; if (text && !items.has(k)) items.set(k, { text, male }); };

for (const w of ALL_WORDS) { add(w.w); add(w.ex); }
for (const x of [...VOWELS, ...DIPHTHONGS, ...CONSONANTS]) x.ex.forEach((w) => add(w));
for (const g of MINIMAL_PAIRS) for (const p of g.pairs) p.forEach((w) => add(w));
for (const l of PRON) { (l.practice || []).forEach((s) => add(s)); (l.stressQuiz || []).forEach((q) => add(q.w)); }
for (const x of PART1) x.o.forEach((o, k) => add(`${'ABCD'[k]}. ${o}`));
for (const x of PART2) { add(x.q); x.o.forEach((o, k) => add(`${'ABC'[k]}. ${o}`, true)); }
for (const c of [...PART3, ...PART4]) for (const [who, t] of c.lines) add(t, who === 'M');
add('Welcome to your TOEIC practice.');

process.stdout.write(JSON.stringify([...items.values()]));
