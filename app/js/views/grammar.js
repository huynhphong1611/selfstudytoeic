import { GRAMMAR } from '../../data/grammar.js';
import { store } from '../store.js';
import { esc, shuffle } from '../util.js';
import { runQuiz, blankify } from '../quiz.js';

export function grammarHome(root) {
  const g = store.get().grammar;
  const done = GRAMMAR.filter((x) => g[x.id]?.best / (g[x.id]?.total || 1) >= 0.8).length;
  root.innerHTML = `
    <p class="eyebrow">Part 5 · Part 6</p>
    <h1>Ngữ pháp TOEIC</h1>
    <p class="lede">16 chủ điểm hay ra nhất, sắp xếp từ nền tảng đến nâng cao. Mỗi bài có lý thuyết ngắn gọn bằng tiếng Việt, mẹo làm nhanh và bài tập kiểu Part 5 có giải thích.</p>
    <div class="card"><div class="row"><b>Đã vững ${done}/${GRAMMAR.length} chủ điểm</b><span class="spacer"></span><span class="small muted">(đạt ≥ 80%)</span></div><div class="bar mt"><i style="width:${(done / GRAMMAR.length) * 100}%"></i></div></div>
    <div class="grid auto">
      ${GRAMMAR.map((x, i) => { const r = g[x.id]; return `
        <a class="tile" href="#/grammar/${x.id}">
          <div class="row"><span class="chip">${i + 1}</span><span class="chip">${esc(x.level)}</span><span class="spacer"></span>${r ? `<span class="chip ${r.best / r.total >= 0.8 ? 'good' : 'warn'}">${r.best}/${r.total}</span>` : ''}</div>
          <div class="t-title mt">${esc(x.title)}</div>
          <div class="t-sub">${esc(x.summary)}</div>
        </a>`; }).join('')}
    </div>
    <div class="card mt"><div class="row"><div><b>🎯 Trộn đề Part 5</b><div class="small muted">20 câu ngẫu nhiên từ tất cả chủ điểm</div></div><span class="spacer"></span><a class="btn" href="#/grammar/mix">Làm ngay</a></div></div>`;
}

export function grammarLesson(root, id) {
  if (id === 'mix') return grammarMix(root);
  const x = GRAMMAR.find((g) => g.id === id);
  if (!x) return (root.innerHTML = '<p>Không tìm thấy bài.</p>');
  const idx = GRAMMAR.indexOf(x);
  const next = GRAMMAR[idx + 1];
  const r = store.get().grammar[x.id];
  root.innerHTML = `
    <a class="back" href="#/grammar">‹ Ngữ pháp</a>
    <p class="eyebrow">Chủ điểm ${idx + 1} · ${esc(x.en)}</p>
    <h1>${esc(x.title)}</h1>
    <p class="lede">${esc(x.summary)}</p>
    <article class="card prose">${x.content}</article>
    <div class="card"><div class="row"><div><b>✍️ Bài tập (${x.quiz.length} câu)</b><div class="small muted">${r ? `Lần trước: ${r.last}/${r.total} · Cao nhất: ${r.best}/${r.total}` : 'Làm ngay để kiểm tra mức độ hiểu bài'}</div></div><span class="spacer"></span><button class="btn" data-start>Bắt đầu</button></div></div>
    ${next ? `<div class="row end"><a class="btn ghost small" href="#/grammar/${next.id}">Bài tiếp: ${esc(next.title)} ›</a></div>` : ''}`;
  root.querySelector('[data-start]').onclick = () => {
    window.scrollTo({ top: 0 });
    runQuiz(root, x.quiz.map(toItem), {
      title: x.title, backHref: `#/grammar/${x.id}`,
      onAnswer: (_, ok) => store.recordAnswer('grammar', ok),
      onFinish: (c, t) => store.recordGrammar(x.id, c, t),
    });
  };
}

export const toItem = (q) => ({ prompt: blankify(q.q), options: q.o, answer: q.a, explain: q.e });

function grammarMix(root) {
  const all = GRAMMAR.flatMap((g) => g.quiz);
  runQuiz(root, shuffle(all).slice(0, 20).map(toItem), { title: 'Trộn đề Part 5', backHref: '#/grammar', onAnswer: (_, ok) => store.recordAnswer('part5', ok) });
}
