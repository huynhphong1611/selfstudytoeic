import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { LESSONS, ALL_WORDS, GROUPS } from '../app/data/vocab.js';
import { GRAMMAR } from '../app/data/grammar.js';
import { PART5, PART6, PART7 } from '../app/data/reading.js';
import { PART1, PART2, PART3, PART4 } from '../app/data/listening.js';
import { MINIMAL_PAIRS, LESSONS as PRON } from '../app/data/pronunciation.js';

test('600 từ vựng, 50 bài × 12 từ, đủ trường', () => {
  assert.equal(LESSONS.length, 50);
  assert.equal(ALL_WORDS.length, 600);
  assert.equal(GROUPS.length, 10);
  for (const l of LESSONS) assert.equal(l.words.length, 12, `bài ${l.id}`);
  for (const w of ALL_WORDS) {
    for (const k of ['w', 'pos', 'ipa', 'vi', 'ex']) assert.ok(w[k] && String(w[k]).trim(), `${w.id} thiếu ${k}`);
    assert.match(w.ipa, /^\/.+\/$/, `${w.w}: IPA phải nằm trong /.../`);
  }
  assert.equal(new Set(ALL_WORDS.map((w) => w.id)).size, 600);
});

const checkMC = (q, n, where) => {
  assert.equal(q.o.length, n, `${where}: cần ${n} đáp án`);
  assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < n, `${where}: chỉ số đáp án sai`);
  assert.ok(q.e && q.e.length > 5, `${where}: thiếu giải thích tiếng Việt`);
  assert.equal(new Set(q.o).size, n, `${where}: đáp án trùng nhau`);
};

test('ngữ pháp: mỗi bài có lý thuyết và ≥ 6 câu hỏi hợp lệ', () => {
  assert.ok(GRAMMAR.length >= 16);
  assert.equal(new Set(GRAMMAR.map((g) => g.id)).size, GRAMMAR.length);
  for (const g of GRAMMAR) {
    assert.ok(g.content.length > 200, g.id);
    assert.ok(g.quiz.length >= 6, g.id);
    g.quiz.forEach((q, i) => { checkMC(q, 4, `${g.id}#${i}`); assert.match(q.q, /_{3,}/, `${g.id}#${i} thiếu chỗ trống`); });
  }
});

test('Reading Part 5–7 hợp lệ', () => {
  PART5.forEach((q, i) => checkMC(q, 4, `P5#${i}`));
  for (const p of PART6) {
    assert.equal(p.qs.length, 4);
    p.qs.forEach((q, i) => { checkMC(q, 4, `${p.id}#${i}`); assert.ok(p.text.includes(`___(${i + 1})___`), `${p.id} thiếu chỗ trống ${i + 1}`); });
  }
  for (const p of PART7) p.qs.forEach((q, i) => checkMC(q, 4, `${p.id}#${i}`));
});

test('Listening Part 1–4 hợp lệ', () => {
  PART1.forEach((q, i) => checkMC(q, 4, `P1#${i}`));
  PART2.forEach((q, i) => checkMC(q, 3, `P2#${i}`));
  for (const c of [...PART3, ...PART4]) {
    assert.ok(c.lines.length >= 1);
    for (const [who] of c.lines) assert.ok(['M', 'W', 'N'].includes(who));
    c.qs.forEach((q, i) => checkMC(q, 4, `${c.id}#${i}`));
  }
});

test('phát âm: cặp âm có 2 từ khác nhau, bài trọng âm hợp lệ', () => {
  for (const g of MINIMAL_PAIRS) for (const p of g.pairs) { assert.equal(p.length, 2); assert.notEqual(p[0], p[1]); }
  for (const l of PRON) for (const q of l.stressQuiz || []) { assert.equal(q.parts.join(''), q.w); assert.ok(q.a < q.parts.length); }
});

test('service worker cache đủ mọi file của app', () => {
  const root = new URL('../app/', import.meta.url).pathname;
  const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
  const files = walk(root).map((p) => relative(root, p).replaceAll('\\', '/')).filter((f) => f !== 'sw.js' && !f.startsWith('audio/tts/'));
  const sw = readFileSync(join(root, 'sw.js'), 'utf8');
  for (const f of files) assert.ok(sw.includes(`'${f}'`), `sw.js chưa cache ${f}`);
});

test('bảng IPA: mỗi âm có file âm thanh', async () => {
  const { VOWELS, DIPHTHONGS, CONSONANTS } = await import('../app/data/pronunciation.js');
  const dir = new URL('../app/audio/ipa/', import.meta.url).pathname;
  const files = new Set(readdirSync(dir));
  const all = [...VOWELS, ...DIPHTHONGS, ...CONSONANTS];
  assert.equal(all.length, 44);
  for (const x of all) {
    const name = [...x.s].map((c) => c.codePointAt(0).toString(16)).join('-') + '.mp3';
    assert.ok(files.has(name), `thiếu âm thanh cho /${x.s}/ (${name})`);
  }
});

test('âm thanh ghi sẵn: mọi từ, câu ví dụ, bài nghe đều có file', async () => {
  const { CLIPS } = await import('../app/audio/clips.js');
  const dir = new URL('../app/audio/tts/', import.meta.url).pathname;
  const files = new Set(readdirSync(dir));
  for (const f of Object.values(CLIPS)) assert.ok(files.has(f + '.mp3'), `thiếu ${f}.mp3`);
  assert.equal(files.size, new Set(Object.values(CLIPS)).size, 'có file thừa trong audio/tts');
  for (const w of ALL_WORDS) { assert.ok(CLIPS[w.w], `thiếu âm thanh: ${w.w}`); assert.ok(CLIPS[w.ex], `thiếu âm thanh câu: ${w.ex}`); }
  for (const c of [...PART3, ...PART4]) for (const [who, t] of c.lines) assert.ok(CLIPS[(who === 'M' ? 'M|' : '') + t], `thiếu: ${t}`);
  for (const x of PART2) assert.ok(CLIPS[x.q]);
});
