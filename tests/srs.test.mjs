import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newCard, review, GRADE, isDue, masteryLevel, formatInterval } from '../app/js/srs.js';

const DAY = 86400000;
const T0 = Date.UTC(2026, 0, 1);

test('thẻ mới chấm "Nhớ" hẹn ôn sau 1 ngày', () => {
  const c = review(newCard(), GRADE.GOOD, T0);
  assert.equal(c.reps, 1);
  assert.equal(c.interval, 1);
  assert.equal(c.due, T0 + DAY);
});

test('khoảng ôn tăng dần khi nhớ liên tục', () => {
  let c = newCard(); let t = T0; const iv = [];
  for (let i = 0; i < 5; i++) { c = review(c, GRADE.GOOD, t); iv.push(c.interval); t = c.due; }
  assert.deepEqual(iv.slice(0, 2), [1, 3]);
  for (let i = 1; i < iv.length; i++) assert.ok(iv[i] > iv[i - 1], `interval ${iv} phải tăng`);
});

test('"Quên" đưa thẻ về đầu và giảm độ dễ, hẹn lại sau vài phút', () => {
  let c = review(review(newCard(), GRADE.GOOD, T0), GRADE.GOOD, T0 + DAY);
  const ease = c.ease;
  c = review(c, GRADE.AGAIN, T0 + 5 * DAY);
  assert.equal(c.reps, 0);
  assert.equal(c.lapses, 1);
  assert.ok(c.ease < ease);
  assert.ok(c.due - (T0 + 5 * DAY) < 10 * 60000);
});

test('độ dễ không nhỏ hơn 1.3', () => {
  let c = newCard();
  for (let i = 0; i < 20; i++) c = review(c, GRADE.AGAIN, T0);
  assert.equal(c.ease, 1.3);
});

test('"Dễ" cho khoảng dài hơn "Nhớ", "Khó" ngắn hơn', () => {
  const base = review(review(newCard(), GRADE.GOOD, T0), GRADE.GOOD, T0 + DAY);
  const t = base.due;
  const hard = review(base, GRADE.HARD, t).interval;
  const good = review(base, GRADE.GOOD, t).interval;
  const easy = review(base, GRADE.EASY, t).interval;
  assert.ok(hard < good && good < easy, `${hard} < ${good} < ${easy}`);
});

test('isDue và masteryLevel', () => {
  assert.equal(isDue(undefined), false);
  const c = review(newCard(), GRADE.GOOD, T0);
  assert.equal(isDue(c, T0), false);
  assert.equal(isDue(c, T0 + DAY), true);
  assert.equal(masteryLevel(undefined), 0);
  assert.equal(masteryLevel(c), 1);
  assert.equal(masteryLevel({ seen: 3, interval: 30 }), 3);
});

test('formatInterval hiển thị tiếng Việt', () => {
  assert.equal(formatInterval(5 * 60000), '5 phút');
  assert.equal(formatInterval(3 * DAY), '3 ngày');
  assert.equal(formatInterval(60 * DAY), '2 tháng');
});
