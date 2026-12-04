// Bộ máy trắc nghiệm dùng chung cho ngữ pháp, từ vựng, Reading, Listening.
// item: { prompt (html), options: [text], answer: index, explain (html), context?: html, audio?: () => Promise, group?: string }
import { esc } from './util.js';
import { stop } from './speech.js';

const KEYS = ['A', 'B', 'C', 'D'];

export function runQuiz(root, items, { title = 'Luyện tập', onAnswer, onFinish, backHref = '#/' } = {}) {
  let i = 0, correct = 0;
  const wrong = [];

  function render() {
    stop();
    if (i >= items.length) return finish();
    const it = items[i];
    root.innerHTML = `
      <a class="back" href="${backHref}">‹ Quay lại</a>
      <div class="q-head"><span>${esc(title)}</span><span>Câu ${i + 1}/${items.length} · ✓ ${correct}</span></div>
      <div class="bar accent" style="margin-bottom:14px"><i style="width:${(i / items.length) * 100}%"></i></div>
      ${it.context || ''}
      ${it.audio ? `<div class="audio-box"><button class="play" data-play aria-label="Nghe">▶</button><div><b>Nghe</b><div class="small muted">Bấm để nghe lại bao nhiêu lần tùy thích</div></div></div>` : ''}
      <div class="q-prompt">${it.prompt}</div>
      <div class="options">${it.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${KEYS[k]}</span><span>${it.hideOptions ? '' : esc(o)}</span></button>`).join('')}</div>
      <div data-feedback></div>`;
    const play = root.querySelector('[data-play]');
    if (play) {
      play.onclick = async () => { play.textContent = '♪'; await it.audio(); play.textContent = '▶'; };
      if (it.autoplay !== false) setTimeout(() => play.click(), 250);
    }
    root.querySelectorAll('.opt').forEach((b) => (b.onclick = () => choose(+b.dataset.k)));
  }

  function choose(k) {
    const it = items[i];
    const ok = k === it.answer;
    if (ok) correct++; else wrong.push(it);
    onAnswer?.(it, ok);
    root.querySelectorAll('.opt').forEach((b, idx) => {
      b.disabled = true;
      if (it.hideOptions) b.querySelector('span:last-child').textContent = it.options[idx];
      if (idx === it.answer) b.classList.add('correct');
      else if (idx === k) b.classList.add('wrong');
    });
    const fb = root.querySelector('[data-feedback]');
    fb.innerHTML = `
      <div class="explain ${ok ? 'ok' : 'no'}"><b>${ok ? '✅ Chính xác!' : '❌ Chưa đúng.'}</b> ${it.explain || ''}
      ${it.transcript ? `<details class="mt"><summary>Xem lời thoại</summary><div class="small mt">${it.transcript}</div></details>` : ''}</div>
      <div class="row end mt"><button class="btn" data-next>${i + 1 < items.length ? 'Câu tiếp ›' : 'Xem kết quả'}</button></div>`;
    const next = fb.querySelector('[data-next]');
    next.onclick = () => { i++; render(); window.scrollTo({ top: 0 }); };
    next.focus({ preventScroll: true });
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function finish() {
    const pctv = Math.round((correct / items.length) * 100);
    onFinish?.(correct, items.length);
    const msg = pctv >= 90 ? 'Xuất sắc! 🎉' : pctv >= 70 ? 'Tốt lắm! Cố thêm chút nữa.' : pctv >= 50 ? 'Khá ổn, hãy ôn lại phần sai.' : 'Đừng nản, xem lại lý thuyết rồi làm lại nhé.';
    root.innerHTML = `
      <a class="back" href="${backHref}">‹ Quay lại</a>
      <div class="card result">
        <p class="eyebrow">${esc(title)}</p>
        <div class="score">${correct}/${items.length}</div>
        <p>${msg}</p>
        <div class="row" style="justify-content:center">
          <button class="btn" data-again>Làm lại</button>
          ${wrong.length ? `<button class="btn secondary" data-wrong>Làm lại ${wrong.length} câu sai</button>` : ''}
          <a class="btn ghost" href="${backHref}">Xong</a>
        </div>
      </div>`;
    root.querySelector('[data-again]').onclick = () => runQuiz(root, items, { title, onAnswer, onFinish, backHref });
    const w = root.querySelector('[data-wrong]');
    if (w) w.onclick = () => runQuiz(root, wrong, { title: title + ' · câu sai', onAnswer, backHref });
  }

  render();
}

/** Biến câu Part 5 dạng "______" thành HTML có ô trống. */
export function blankify(s) {
  return esc(s).replace(/_{3,}/g, '<span class="blank">&nbsp;</span>');
}
