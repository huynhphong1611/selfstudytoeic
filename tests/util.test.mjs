import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeAnswer, wordSimilarity, diffWords, shuffle, todayKey, esc } from '../app/js/util.js';

test('normalizeAnswer bỏ dấu câu và hoa thường', () => {
  assert.equal(normalizeAnswer('  Hello,  World! '), 'hello world');
  assert.equal(normalizeAnswer('Don’t'), "don't");
});
test('wordSimilarity', () => {
  assert.equal(wordSimilarity('Please call me back', 'please call me back'), 1);
  assert.ok(wordSimilarity('Please call me back', 'please call back') >= 0.7);
  assert.equal(wordSimilarity('', 'x'), 0);
});
test('diffWords đánh dấu từ sai', () => {
  const d = diffWords('The train left on time.', 'the train leave on time');
  assert.deepEqual(d.map((x) => x.ok), [true, true, false, true, true]);
});
test('shuffle giữ nguyên phần tử', () => {
  const a = [1, 2, 3, 4, 5];
  assert.deepEqual([...shuffle(a)].sort(), a);
});
test('todayKey và esc', () => {
  assert.equal(todayKey(new Date(2026, 0, 5)), '2026-01-05');
  assert.equal(esc('<b>"x"</b>'), '&lt;b&gt;&quot;x&quot;&lt;/b&gt;');
});
test('isSameRoute: nhận ra liên kết trỏ tới trang đang mở', async () => {
  const { isSameRoute } = await import('../app/js/util.js');
  assert.equal(isSameRoute('#/grammar/word-forms', '#/grammar/word-forms'), true);
  assert.equal(isSameRoute('#/', ''), true);
  assert.equal(isSameRoute('#/', '#'), true);
  assert.equal(isSameRoute('#/pron/pairs/', '#/pron/pairs'), true);
  assert.equal(isSameRoute('#/grammar', '#/grammar/word-forms'), false);
});
