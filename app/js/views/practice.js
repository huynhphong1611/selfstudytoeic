import { PART5, PART6, PART7 } from '../../data/reading.js';
import { PART1, PART2, PART3, PART4 } from '../../data/listening.js';
import { GRAMMAR } from '../../data/grammar.js';
import { store } from '../store.js';
import { esc, shuffle, pct } from '../util.js';
import { runQuiz, blankify } from '../quiz.js';
import { speak, speakLines } from '../speech.js';
import { toItem } from './grammar.js';
import { vocabDictation } from './vocab.js';

const PARTS = [
  { id: 'p1', n: 1, sec: 'L', title: 'Mô tả tranh', desc: 'Nghe 4 câu, chọn câu mô tả đúng bức tranh.', count: PART1.length },
  { id: 'p2', n: 2, sec: 'L', title: 'Hỏi – Đáp', desc: 'Nghe câu hỏi và chọn câu trả lời phù hợp.', count: PART2.length },
  { id: 'p3', n: 3, sec: 'L', title: 'Đoạn hội thoại', desc: 'Nghe hội thoại 2–3 người, trả lời 3 câu hỏi.', count: PART3.length * 3 },
  { id: 'p4', n: 4, sec: 'L', title: 'Bài nói ngắn', desc: 'Thông báo, tin nhắn thoại, bài phát biểu.', count: PART4.length * 3 },
  { id: 'p5', n: 5, sec: 'R', title: 'Hoàn thành câu', desc: 'Ngữ pháp + từ vựng. Mục tiêu: 20–30 giây/câu.', count: PART5.length },
  { id: 'p6', n: 6, sec: 'R', title: 'Hoàn thành đoạn văn', desc: 'Điền từ và chèn câu vào email, thông báo.', count: PART6.length * 4 },
  { id: 'p7', n: 7, sec: 'R', title: 'Đọc hiểu', desc: 'Đoạn đơn và đoạn kép, đọc lướt tìm thông tin.', count: PART7.reduce((s, p) => s + p.qs.length, 0) },
];

const TIPS = {
  p1: 'Trước khi nghe, nhìn tranh và tự hỏi: Ai? Đang làm gì? Đồ vật ở đâu? Tranh không có người thì loại ngay các câu có người. Cẩn thận “is being + V3” (đang được làm) khi không ai đang làm gì.',
  p2: 'Nghe kỹ TỪ ĐỂ HỎI đầu câu (Who/When/Where/Why/How). Đáp án lặp lại từ trong câu hỏi hoặc có âm giống thường là BẪY. Câu trả lời gián tiếp (“Tôi chưa biết”, “Hỏi chị Lan đi”) thường là đáp án đúng.',
  p3: 'Đọc câu hỏi trước khi nghe. Câu hỏi 1 thường về chủ đề/mục đích (nghe đầu bài), câu cuối thường hỏi “sẽ làm gì tiếp theo” (nghe cuối bài).',
  p4: 'Xác định loại bài nói (thông báo, quảng cáo, tin nhắn thoại) ngay từ câu đầu. Thông tin đáp án thường xuất hiện theo đúng thứ tự câu hỏi.',
  p5: 'Nhìn 4 đáp án trước: nếu cùng gốc từ → câu hỏi từ loại, chỉ cần xét vị trí, không cần dịch. Nếu khác nghĩa → câu từ vựng, đọc cả câu.',
  p6: 'Đọc cả đoạn để hiểu mạch. Câu chèn phải nối được với câu trước và câu sau. Chú ý thì của động từ theo ngữ cảnh toàn bài.',
  p7: 'Đọc câu hỏi trước, gạch từ khóa (tên, số, ngày), rồi đọc lướt tìm thông tin. Câu “NOT mentioned” thì loại trừ từng đáp án. Đoạn kép: thường có 1 câu cần kết hợp 2 văn bản.',
};

export function practiceHome(root) {
  const p = store.get().practice;
  const stat = (k) => (p[k] ? `<span class="chip ${pct(p[k].correct, p[k].total) >= 70 ? 'good' : 'warn'}">${pct(p[k].correct, p[k].total)}%</span>` : '');
  const tile = (x) => `<a class="tile" href="#/practice/${x.id}"><div class="row"><span class="chip">Part ${x.n}</span><span class="spacer"></span>${stat(x.id)}</div><div class="t-title mt">${esc(x.title)}</div><div class="t-sub">${esc(x.desc)}</div><div class="t-sub mt">${x.count} câu</div></a>`;
  root.innerHTML = `
    <p class="eyebrow">Luyện đề theo format thật</p>
    <h1>Listening & Reading</h1>
    <p class="lede">Đề thi TOEIC có 200 câu trong 2 giờ: 100 câu Listening (45 phút, Part 1–4) và 100 câu Reading (75 phút, Part 5–7). Luyện từng Part để quen dạng bài và mẹo làm.</p>
    <h2>🎧 Listening</h2>
    <div class="grid auto">${PARTS.filter((x) => x.sec === 'L').map(tile).join('')}
      <a class="tile" href="#/practice/dictation"><div class="row"><span class="chip">Bổ trợ</span></div><div class="t-title mt">Chép chính tả</div><div class="t-sub">Nghe câu ví dụ trong 600 từ và gõ lại. Cách luyện tai hiệu quả nhất.</div></a>
    </div>
    <h2 class="mt">📖 Reading</h2>
    <div class="grid auto">${PARTS.filter((x) => x.sec === 'R').map(tile).join('')}</div>
    <div class="card mt"><div class="row"><div><b>⏱️ Mini test</b><div class="small muted">Trộn tất cả các Part, có bấm giờ</div></div><span class="spacer"></span><a class="btn accent" href="#/practice/mini">Làm mini test</a></div></div>
    <p class="small muted">🔊 Âm thanh dùng giọng đọc có sẵn trên máy. Trên iPhone, hãy tắt chế độ im lặng để nghe được. Đổi giọng Mỹ/Anh/Úc trong mục Tiến độ → Cài đặt.</p>`;
}

const transcriptHtml = (lines) => lines.map(([who, t]) => `<p><b>${who === 'N' ? '' : who === 'M' ? 'Nam: ' : 'Nữ: '}</b>${esc(t)}</p>`).join('');

export function buildPart(id) {
  if (id === 'p1') return shuffle(PART1).map((x) => ({
    context: `<div class="scene" aria-hidden="true">${x.scene}</div><p class="small muted center">Tranh: ${esc(x.desc)}</p>`,
    prompt: 'Nghe 4 câu mô tả và chọn câu đúng với bức tranh.', hideOptions: true,
    audio: () => speakLines(x.o.map((o, k) => ['N', `${'ABCD'[k]}. ${o}`])),
    options: x.o, answer: x.a, explain: x.e, transcript: x.o.map((o, k) => `${'ABCD'[k]}. ${esc(o)}`).join('<br>'),
  }));
  if (id === 'p2') return shuffle(PART2).map((x) => ({
    prompt: 'Nghe câu hỏi và 3 câu trả lời, chọn câu trả lời phù hợp nhất.', hideOptions: true,
    audio: async () => { await speak(x.q, { gender: 'W' }); for (let k = 0; k < 3; k++) { await new Promise((r) => setTimeout(r, 350)); await speak(`${'ABC'[k]}. ${x.o[k]}`, { gender: 'M' }); } },
    options: x.o, answer: x.a, explain: x.e, transcript: `${esc(x.q)}<br>${x.o.map((o, k) => `${'ABC'[k]}. ${esc(o)}`).join('<br>')}`,
  }));
  if (id === 'p3' || id === 'p4') {
    const set = id === 'p3' ? PART3 : PART4;
    return shuffle(set).flatMap((c) => c.qs.map((q, k) => ({
      context: `<p class="eyebrow">${esc(c.title)} · câu ${k + 1}/${c.qs.length}</p>`,
      prompt: esc(q.q), audio: () => speakLines(c.lines), autoplay: k === 0,
      options: q.o, answer: q.a, explain: q.e, transcript: transcriptHtml(c.lines),
    })));
  }
  if (id === 'p5') return shuffle(PART5).map(toItem);
  if (id === 'p6') return PART6.flatMap((p) => p.qs.map((q, k) => ({
    context: `<p class="eyebrow">${esc(p.title)}</p><div class="passage">${esc(p.text).replace(`___(${k + 1})___`, `<mark>___(${k + 1})___</mark>`)}</div>`,
    prompt: `Chọn đáp án cho chỗ trống <b>(${k + 1})</b>`, options: q.o, answer: q.a, explain: q.e,
  })));
  if (id === 'p7') return PART7.flatMap((p) => p.qs.map((q, k) => ({
    context: `<p class="eyebrow">${esc(p.title)} · câu ${k + 1}/${p.qs.length}</p><div class="passage">${esc(p.text)}</div>`,
    prompt: esc(q.q), options: q.o, answer: q.a, explain: q.e,
  })));
  return [];
}

export function practicePart(root, id) {
  if (id === 'dictation') return vocabDictation(root);
  if (id === 'mini') return miniTest(root);
  const part = PARTS.find((x) => x.id === id);
  if (!part) return (root.innerHTML = '<p>Không tìm thấy.</p>');
  root.innerHTML = `
    <a class="back" href="#/practice">‹ Luyện đề</a>
    <p class="eyebrow">Part ${part.n} · ${part.sec === 'L' ? 'Listening' : 'Reading'}</p>
    <h1>${esc(part.title)}</h1>
    <p class="lede">${esc(part.desc)}</p>
    <div class="card prose"><h3 style="margin-top:0">💡 Chiến thuật</h3><p>${esc(TIPS[id])}</p></div>
    <button class="btn block" data-start>Bắt đầu ${part.count} câu</button>`;
  root.querySelector('[data-start]').onclick = () => runQuiz(root, buildPart(id), { title: `Part ${part.n}: ${part.title}`, backHref: '#/practice', onAnswer: (_, ok) => store.recordAnswer(id, ok) });
}

function miniTest(root) {
  const take = (id, n) => buildPart(id).slice(0, n).map((it) => ({ ...it, part: id }));
  const p6 = buildPart('p6').slice(0, 4), p7 = buildPart('p7').slice(0, 4);
  const extraP5 = shuffle(GRAMMAR.flatMap((g) => g.quiz)).slice(0, 4).map(toItem);
  const items = [...take('p1', 2), ...take('p2', 4), ...take('p3', 3), ...take('p4', 3), ...[...take('p5', 4), ...extraP5.map((x) => ({ ...x, part: 'p5' }))], ...p6.map((x) => ({ ...x, part: 'p6' })), ...p7.map((x) => ({ ...x, part: 'p7' }))];
  const start = Date.now();
  runQuiz(root, items, {
    title: 'Mini test', backHref: '#/practice',
    onAnswer: (it, ok) => store.recordAnswer(it.part || 'mini', ok),
    onFinish: () => {
      const m = Math.round((Date.now() - start) / 60000);
      setTimeout(() => { const r = root.querySelector('.result p'); if (r) r.insertAdjacentHTML('afterend', `<p class="small muted">Thời gian: ${m} phút</p>`); }, 0);
    },
  });
}
