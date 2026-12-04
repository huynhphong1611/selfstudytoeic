// Lặp lại ngắt quãng (Spaced Repetition) - biến thể SM-2 rút gọn.
// Module thuần: không đụng DOM/localStorage để dễ unit test.

export const GRADE = { AGAIN: 0, HARD: 1, GOOD: 2, EASY: 3 };
const DAY = 24 * 60 * 60 * 1000;
const MIN = 60 * 1000;

export function newCard() {
  return { reps: 0, ease: 2.5, interval: 0, due: 0, lapses: 0, seen: 0 };
}

/** Trả về thẻ mới sau khi chấm điểm. `now` tính bằng ms. */
export function review(card, grade, now = Date.now()) {
  const c = { ...newCard(), ...card };
  c.seen = (c.seen || 0) + 1;
  c.last = now;
  if (grade === GRADE.AGAIN) {
    c.lapses += c.reps > 0 ? 1 : 0;
    c.reps = 0;
    c.interval = 0;
    c.ease = Math.max(1.3, c.ease - 0.2);
    c.due = now + 5 * MIN; // gặp lại trong buổi học
    return c;
  }
  if (grade === GRADE.HARD) c.ease = Math.max(1.3, c.ease - 0.15);
  if (grade === GRADE.EASY) c.ease = c.ease + 0.15;

  let days;
  if (c.reps === 0) days = grade === GRADE.EASY ? 3 : grade === GRADE.HARD ? 0.5 : 1;
  else if (c.reps === 1) days = grade === GRADE.EASY ? 7 : grade === GRADE.HARD ? 2 : 3;
  else {
    const mult = grade === GRADE.HARD ? 1.2 : grade === GRADE.EASY ? c.ease * 1.3 : c.ease;
    days = Math.max(c.interval + 1, Math.round(c.interval * mult));
  }
  days = Math.min(days, 365);
  c.reps += 1;
  c.interval = days;
  c.due = now + days * DAY;
  return c;
}

export function isDue(card, now = Date.now()) {
  return !!card && card.reps >= 0 && card.seen > 0 && card.due <= now;
}

/** Mức độ thuộc: 0 = mới, 1 = đang học, 2 = quen, 3 = thuộc lâu. */
export function masteryLevel(card) {
  if (!card || !card.seen) return 0;
  if (card.interval >= 21) return 3;
  if (card.interval >= 3) return 2;
  return 1;
}

/** Khoảng thời gian dự kiến cho từng nút, để hiện dưới nút chấm điểm. */
export function previewIntervals(card, now = Date.now()) {
  return [0, 1, 2, 3].map((g) => formatInterval(review(card, g, now).due - now));
}

export function formatInterval(ms) {
  if (ms < 60 * MIN) return `${Math.max(1, Math.round(ms / MIN))} phút`;
  if (ms < DAY) return `${Math.round(ms / (60 * MIN))} giờ`;
  const d = Math.round(ms / DAY);
  if (d < 30) return `${d} ngày`;
  if (d < 365) return `${Math.round(d / 30)} tháng`;
  return `${(d / 365).toFixed(1)} năm`;
}
