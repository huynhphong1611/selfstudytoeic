export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function shuffle(arr, rnd = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function sample(arr, n, rnd = Math.random) {
  return shuffle(arr, rnd).slice(0, n);
}

/** Chuẩn hoá câu trả lời gõ tay để so sánh (bỏ hoa/thường, dấu câu, khoảng trắng thừa). */
export function normalizeAnswer(s) {
  return String(s ?? '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9' -]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Độ giống nhau giữa 2 câu theo từ (0..1) - dùng chấm luyện nói / chép chính tả. */
export function wordSimilarity(target, said) {
  const a = normalizeAnswer(target).split(' ').filter(Boolean);
  const b = normalizeAnswer(said).split(' ').filter(Boolean);
  if (!a.length) return 0;
  // LCS theo từ
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length] / Math.max(a.length, b.length);
}

/** Đánh dấu từng từ đúng/sai so với câu gốc (cho phần chép chính tả). */
export function diffWords(target, typed) {
  const a = String(target).split(/\s+/).filter(Boolean);
  const bset = normalizeAnswer(typed).split(' ');
  const counts = {};
  bset.forEach((w) => (counts[w] = (counts[w] || 0) + 1));
  return a.map((w) => {
    const k = normalizeAnswer(w);
    if (counts[k]) { counts[k]--; return { w, ok: true }; }
    return { w, ok: false };
  });
}

export function todayKey(d = new Date()) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content;
}

export function pct(n, d) {
  return d ? Math.round((n / d) * 100) : 0;
}

/** Hai hash có cùng trang không ('#/', '#' và '' đều là trang chủ). */
export function isSameRoute(href, hash) {
  const norm = (h) => (h || '').replace(/^#/, '').split('?')[0].replace(/\/$/, '') || '/';
  return norm(href) === norm(hash);
}
