import { GROUPS, LESSONS, ALL_WORDS, WORD_BY_ID } from '../../data/vocab.js';
import { store } from '../store.js';
import { GRADE, isDue, masteryLevel, previewIntervals } from '../srs.js';
import { esc, shuffle, sample, normalizeAnswer } from '../util.js';
import { speak, stop } from '../speech.js';
import { runQuiz, blankify } from '../quiz.js';

export function dueWords(now = Date.now()) {
  return ALL_WORDS.filter((w) => isDue(store.card(w.id), now));
}
export function newWordsQueue(limit) {
  return ALL_WORDS.filter((w) => !store.card(w.id)?.seen).slice(0, limit);
}
export function newLeftToday() {
  return Math.max(0, store.settings().newPerDay - store.newLearnedToday());
}
export function lessonMastery(l) {
  const lv = l.words.map((w) => masteryLevel(store.card(w.id)));
  return { seen: lv.filter((x) => x > 0).length, known: lv.filter((x) => x >= 2).length, total: l.words.length, lv };
}

const dots = (lv) => `<span class="mastery">${lv.map((x) => `<i class="l${x}"></i>`).join('')}</span>`;
const speakBtn = (text, label = 'Nghe') => `<button class="icon-btn" data-say="${esc(text)}" aria-label="${label}">🔊</button>`;

export function bindSay(root) {
  root.querySelectorAll('[data-say]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); speak(b.dataset.say); }));
}

export function vocabHome(root) {
  const due = dueWords().length;
  const left = newLeftToday();
  const learned = ALL_WORDS.filter((w) => store.card(w.id)?.seen).length;
  const starred = Object.keys(store.get().starred).length;
  root.innerHTML = `
    <p class="eyebrow">600 từ vựng TOEIC</p>
    <h1>Từ vựng</h1>
    <p class="lede">50 bài theo chủ đề công sở. Học từ mới bằng thẻ, rồi app tự nhắc ôn đúng lúc bạn sắp quên (lặp lại ngắt quãng).</p>
    <div class="grid two">
      <a class="tile" href="#/vocab/study/review"><span class="t-ico">🔁</span><div class="t-title">Ôn tập</div><div class="t-sub">${due} từ đến hạn</div></a>
      <a class="tile" href="#/vocab/study/new"><span class="t-ico">✨</span><div class="t-title">Học từ mới</div><div class="t-sub">${left} từ còn lại hôm nay</div></a>
    </div>
    <div class="card mt">
      <div class="row"><b>Đã học ${learned}/600 từ</b><span class="spacer"></span><a class="small" href="#/vocab/starred">⭐ Từ đánh dấu (${starred})</a></div>
      <div class="bar mt"><i style="width:${(learned / 600) * 100}%"></i></div>
    </div>
    ${GROUPS.map((g) => `
      <h2 class="mt">${g.id}. ${esc(g.vi)} <span class="muted small">· ${esc(g.en)}</span></h2>
      <div class="grid auto">
        ${LESSONS.filter((l) => l.group === g.id).map((l) => { const m = lessonMastery(l); return `
          <a class="tile" href="#/vocab/lesson/${l.id}">
            <div class="row"><span class="chip">Bài ${l.id}</span><span class="spacer"></span>${m.known === 12 ? '<span class="chip good">Đã thuộc</span>' : ''}</div>
            <div class="t-title mt">${esc(l.vi)}</div>
            <div class="t-sub">${esc(l.en)}</div>
            <div class="row mt">${dots(m.lv)}</div>
          </a>`; }).join('')}
      </div>`).join('')}`;
}

export function vocabLesson(root, id) {
  const l = LESSONS.find((x) => x.id === +id);
  if (!l) return (root.innerHTML = '<p>Không tìm thấy bài.</p>');
  const prev = LESSONS.find((x) => x.id === l.id - 1), next = LESSONS.find((x) => x.id === l.id + 1);
  root.innerHTML = `
    <a class="back" href="#/vocab">‹ Từ vựng</a>
    <p class="eyebrow">Bài ${l.id} · ${esc(l.en)}</p>
    <h1>${esc(l.vi)}</h1>
    <div class="grid two" style="margin-bottom:14px">
      <a class="btn" href="#/vocab/study/lesson-${l.id}">🃏 Học bằng thẻ</a>
      <a class="btn secondary" href="#/vocab/quiz/${l.id}">✍️ Kiểm tra</a>
    </div>
    <div class="row" style="margin-bottom:8px"><button class="btn ghost small" data-readall>🔊 Nghe cả bài</button>${/iphone|ipad|ipod/i.test(navigator.userAgent) ? '<span class="small muted">Không nghe thấy? Tắt chế độ im lặng (nút gạt bên hông iPhone).</span>' : ''}</div>
    <div class="card">
      ${l.words.map((w) => `
        <div class="word-row">
          ${speakBtn(w.w)}
          <div class="grow">
            <div><span class="w">${esc(w.w)}</span><span class="pos">${esc(w.pos)}</span><span class="ipa">${esc(w.ipa)}</span></div>
            <div class="vi">${esc(w.vi)}</div>
            <div class="ex">${esc(w.ex)} <button class="icon-btn" style="width:30px;height:30px;font-size:.8rem;vertical-align:middle" data-say="${esc(w.ex)}" aria-label="Nghe câu">▶</button></div>
          </div>
          <button class="icon-btn ${store.isStarred(w.id) ? 'on' : ''}" data-star="${w.id}" aria-label="Đánh dấu">${store.isStarred(w.id) ? '★' : '☆'}</button>
        </div>`).join('')}
    </div>
    <div class="row">
      ${prev ? `<a class="btn ghost small" href="#/vocab/lesson/${prev.id}">‹ Bài ${prev.id}</a>` : ''}
      <span class="spacer"></span>
      ${next ? `<a class="btn ghost small" href="#/vocab/lesson/${next.id}">Bài ${next.id} ›</a>` : ''}
    </div>`;
  bindSay(root);
  root.querySelectorAll('[data-star]').forEach((b) => (b.onclick = () => { store.toggleStar(b.dataset.star); const on = b.classList.toggle('on'); b.textContent = on ? '★' : '☆'; }));
  let reading = false;
  root.querySelector('[data-readall]').onclick = async (e) => {
    if (reading) { reading = false; stop(); e.target.textContent = '🔊 Nghe cả bài'; return; }
    reading = true; e.target.textContent = '⏹ Dừng';
    for (const w of l.words) {
      if (!reading) break;
      await speak(w.w); await new Promise((r) => setTimeout(r, 400));
      if (!reading) break;
      await speak(w.ex); await new Promise((r) => setTimeout(r, 700));
    }
    reading = false; e.target.textContent = '🔊 Nghe cả bài';
  };
}

export function vocabStarred(root) {
  const words = Object.keys(store.get().starred).map((id) => WORD_BY_ID[id]).filter(Boolean);
  root.innerHTML = `
    <a class="back" href="#/vocab">‹ Từ vựng</a>
    <h1>⭐ Từ đánh dấu</h1>
    ${words.length ? `<div class="row" style="margin-bottom:12px"><a class="btn" href="#/vocab/study/starred">🃏 Ôn các từ này</a></div>
    <div class="card">${words.map((w) => `<div class="word-row">${speakBtn(w.w)}<div class="grow"><div><span class="w">${esc(w.w)}</span><span class="pos">${esc(w.pos)}</span><span class="ipa">${esc(w.ipa)}</span></div><div class="vi">${esc(w.vi)}</div></div><a class="small" href="#/vocab/lesson/${w.lesson}">Bài ${w.lesson}</a></div>`).join('')}</div>`
    : '<p class="lede">Chưa có từ nào. Bấm ⭐ cạnh từ khó trong bài học để lưu lại đây.</p>'}`;
  bindSay(root);
}

/** Phiên học bằng thẻ (SRS). mode: review | new | lesson-N | starred */
export function vocabStudy(root, mode) {
  let queue, title;
  if (mode === 'review') { queue = shuffle(dueWords()); title = 'Ôn tập'; }
  else if (mode === 'new') { queue = newWordsQueue(newLeftToday()); title = 'Học từ mới'; }
  else if (mode === 'starred') { queue = shuffle(Object.keys(store.get().starred).map((id) => WORD_BY_ID[id]).filter(Boolean)); title = 'Từ đánh dấu'; }
  else if (mode.startsWith('lesson-')) { const l = LESSONS.find((x) => x.id === +mode.slice(7)); queue = [...l.words]; title = `Bài ${l.id}: ${l.vi}`; }
  queue = queue || [];
  const back = mode.startsWith('lesson-') ? `#/vocab/lesson/${mode.slice(7)}` : '#/vocab';
  if (!queue.length) {
    root.innerHTML = `<a class="back" href="${back}">‹ Quay lại</a><div class="card result"><div class="score">🎉</div>
      <p>${mode === 'review' ? 'Không còn từ nào cần ôn lúc này. Quay lại sau nhé!' : mode === 'new' ? 'Bạn đã học đủ số từ mới hôm nay. Có thể tăng mục tiêu trong Cài đặt.' : 'Không có từ nào.'}</p>
      <div class="row" style="justify-content:center">${mode === 'review' ? '<a class="btn" href="#/vocab/study/new">Học từ mới</a>' : '<a class="btn" href="#/vocab/study/review">Ôn tập</a>'}<a class="btn ghost" href="#/vocab">Danh sách bài</a></div></div>`;
    return;
  }
  const total = queue.length;
  let done = 0, again = 0;
  const reverse = { on: false };

  function show() {
    if (!queue.length) {
      root.innerHTML = `<a class="back" href="${back}">‹ Quay lại</a><div class="card result"><p class="eyebrow">${esc(title)}</p><div class="score">${total}</div>
        <p>từ đã hoàn thành${again ? ` · ${again} lần phải học lại` : ''}. Làm bài kiểm tra để nhớ lâu hơn!</p>
        <div class="row" style="justify-content:center"><a class="btn" href="#/vocab/quiz/${mode.startsWith('lesson-') ? mode.slice(7) : 'mix'}">✍️ Kiểm tra</a><a class="btn ghost" href="#/vocab">Xong</a></div></div>`;
      return;
    }
    const w = queue[0];
    const card = store.card(w.id) || {};
    const iv = previewIntervals(card);
    const isNew = !card.seen;
    const front = reverse.on
      ? `<div class="vi-big">${esc(w.vi)}</div><div class="muted">${esc(w.pos)}</div>`
      : `<div class="big">${esc(w.w)}</div><div class="ipa">${esc(w.ipa)} · <i>${esc(w.pos)}</i></div>`;
    root.innerHTML = `
      <a class="back" href="${back}">‹ Quay lại</a>
      <div class="q-head"><span>${esc(title)} ${isNew ? '<span class="chip warn">Mới</span>' : ''}</span><span>${done}/${total}</span></div>
      <div class="bar" style="margin-bottom:6px"><i style="width:${(done / total) * 100}%"></i></div>
      <div class="row end"><label class="small muted"><input type="checkbox" ${reverse.on ? 'checked' : ''} data-rev> Hiện nghĩa trước</label></div>
      <div class="flash" data-flash>
        <div class="flash-inner">
          <div class="face front">${front}<div class="hint">Chạm để lật thẻ</div></div>
          <div class="face back">
            <div class="big" style="font-size:1.7rem">${esc(w.w)}</div>
            <div class="ipa">${esc(w.ipa)} · <i>${esc(w.pos)}</i></div>
            <div class="vi-big">${esc(w.vi)}</div>
            <div class="ex">“${esc(w.ex)}”</div>
          </div>
        </div>
      </div>
      <div class="row" style="justify-content:center;margin-bottom:12px">${speakBtn(w.w)} <button class="icon-btn" data-say="${esc(w.ex)}" aria-label="Nghe câu ví dụ">💬</button> <button class="icon-btn ${store.isStarred(w.id) ? 'on' : ''}" data-star aria-label="Đánh dấu">${store.isStarred(w.id) ? '★' : '☆'}</button></div>
      <div data-actions><button class="btn block" data-show>Xem đáp án</button></div>`;
    bindSay(root);
    root.querySelector('[data-rev]').onchange = (e) => { reverse.on = e.target.checked; show(); };
    root.querySelector('[data-star]').onclick = (e) => { store.toggleStar(w.id); const on = e.currentTarget.classList.toggle('on'); e.currentTarget.textContent = on ? '★' : '☆'; };
    const flash = root.querySelector('[data-flash]');
    const reveal = () => {
      flash.classList.add('flipped');
      if (!reverse.on) speak(w.w);
      root.querySelector('[data-actions]').innerHTML = `
        <p class="small muted center" style="margin:0 0 6px">Bạn nhớ từ này thế nào?</p>
        <div class="grades">
          <button class="g0" data-g="0">Quên<small>${iv[0]}</small></button>
          <button class="g1" data-g="1">Khó<small>${iv[1]}</small></button>
          <button class="g2" data-g="2">Nhớ<small>${iv[2]}</small></button>
          <button class="g3" data-g="3">Dễ<small>${iv[3]}</small></button>
        </div>`;
      root.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => grade(+b.dataset.g)));
    };
    flash.onclick = () => (flash.classList.contains('flipped') ? flash.classList.remove('flipped') : reveal());
    root.querySelector('[data-show]').onclick = reveal;
    if (!reverse.on) speak(w.w);
  }

  function grade(g) {
    const w = queue.shift();
    store.gradeWord(w.id, g);
    if (g === GRADE.AGAIN) { again++; queue.splice(Math.min(queue.length, 3), 0, w); }
    else done++;
    show();
  }

  show();
}

/** Kiểm tra từ vựng: trộn 4 dạng câu hỏi. */
export function vocabQuiz(root, id) {
  let words, title, back;
  if (id === 'mix') {
    const seen = ALL_WORDS.filter((w) => store.card(w.id)?.seen);
    words = sample(seen.length >= 4 ? seen : ALL_WORDS.slice(0, 24), 12);
    title = 'Kiểm tra từ đã học'; back = '#/vocab';
  } else {
    const l = LESSONS.find((x) => x.id === +id);
    words = shuffle(l.words); title = `Kiểm tra bài ${l.id}`; back = `#/vocab/lesson/${l.id}`;
  }
  const pool = id === 'mix' ? ALL_WORDS : LESSONS.find((x) => x.id === +id).words;
  const distract = (w, key) => shuffle(pool.filter((x) => x.id !== w.id && x[key] !== w[key])).slice(0, 3);
  const items = words.map((w, n) => {
    const kind = n % 4;
    if (kind === 0) { // EN -> VI
      const opts = shuffle([w, ...distract(w, 'vi')]);
      return { prompt: `Nghĩa của <b>${esc(w.w)}</b> <span class="muted">${esc(w.ipa)}</span> là gì?`, options: opts.map((x) => x.vi), answer: opts.indexOf(w), explain: `<b>${esc(w.w)}</b> (${esc(w.pos)}) = ${esc(w.vi)}<br><i>${esc(w.ex)}</i>`, word: w };
    }
    if (kind === 1) { // VI -> EN
      const opts = shuffle([w, ...distract(w, 'w')]);
      return { prompt: `Từ nào có nghĩa “<b>${esc(w.vi)}</b>”?`, options: opts.map((x) => x.w), answer: opts.indexOf(w), explain: `${esc(w.w)} ${esc(w.ipa)}`, word: w };
    }
    if (kind === 2) { // fill in sentence
      const re = new RegExp(`\\b${w.w.split(' ')[0].replace(/[-]/g, '\\-').slice(0, Math.max(3, w.w.split(' ')[0].length - 2))}\\w*`, 'i');
      const m = w.ex.match(re);
      if (m && w.w.split(' ').length === 1) {
        const sentence = w.ex.replace(m[0], '______');
        const opts = shuffle([w, ...distract(w, 'w')]);
        return { prompt: `Chọn từ điền vào chỗ trống:<br>${blankify(sentence)}`, options: opts.map((x) => (x.id === w.id ? m[0] : x.w)), answer: opts.indexOf(w), explain: `${esc(w.ex)}<br>→ <b>${esc(m[0])}</b> = ${esc(w.vi)}`, word: w };
      }
    }
    // listening: hear the word, choose it
    const opts = shuffle([w, ...distract(w, 'w')]);
    return { prompt: 'Nghe và chọn từ bạn nghe được:', audio: () => speak(w.w), options: opts.map((x) => x.w), answer: opts.indexOf(w), explain: `<b>${esc(w.w)}</b> ${esc(w.ipa)} = ${esc(w.vi)}`, word: w };
  });
  runQuiz(root, items, {
    title, backHref: back,
    onAnswer: (it, ok) => { store.recordAnswer('vocab', ok); if (!ok && it.word) { const c = store.card(it.word.id); if (c?.seen) store.gradeWord(it.word.id, GRADE.AGAIN); } },
  });
}

/** Chép chính tả: nghe câu ví dụ và gõ lại. */
export function vocabDictation(root) {
  const seen = ALL_WORDS.filter((w) => store.card(w.id)?.seen);
  const list = sample(seen.length >= 5 ? seen : ALL_WORDS.slice(0, 36), 8);
  let i = 0, score = 0;
  function show() {
    if (i >= list.length) {
      root.innerHTML = `<a class="back" href="#/practice">‹ Luyện đề</a><div class="card result"><p class="eyebrow">Chép chính tả</p><div class="score">${score}/${list.length}</div><p>câu chép đúng hoàn toàn</p><div class="row" style="justify-content:center"><button class="btn" data-again>Làm lượt mới</button><a class="btn ghost" href="#/practice">Xong</a></div></div>`;
      root.querySelector('[data-again]').onclick = () => vocabDictation(root);
      return;
    }
    const w = list[i];
    root.innerHTML = `<a class="back" href="#/practice">‹ Luyện đề</a>
      <div class="q-head"><span>🎧 Chép chính tả</span><span>${i + 1}/${list.length}</span></div>
      <div class="audio-box"><button class="play" data-play>▶</button><div><b>Nghe câu và gõ lại</b><div class="small muted">Gợi ý: câu có từ “${esc(w.w)}”</div></div><span class="spacer"></span><button class="btn ghost small" data-slow>🐢 Chậm</button></div>
      <textarea rows="3" data-input placeholder="Gõ câu bạn nghe được..." autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>
      <div class="row end mt"><button class="btn" data-check>Kiểm tra</button></div><div data-fb></div>`;
    const play = () => speak(w.ex);
    root.querySelector('[data-play]').onclick = play;
    root.querySelector('[data-slow]').onclick = () => speak(w.ex, { rate: 0.6 });
    setTimeout(play, 300);
    root.querySelector('[data-check]').onclick = () => {
      const typed = root.querySelector('[data-input]').value;
      const target = w.ex.split(/\s+/);
      const typedSet = normalizeAnswer(typed).split(' ');
      const counts = {}; typedSet.forEach((t) => (counts[t] = (counts[t] || 0) + 1));
      let okCount = 0;
      const html = target.map((t) => { const k = normalizeAnswer(t); if (counts[k]) { counts[k]--; okCount++; return `<span class="ok">${esc(t)}</span>`; } return `<span class="no">${esc(t)}</span>`; }).join(' ');
      const perfect = okCount === target.length;
      if (perfect) score++;
      store.recordAnswer('dictation', perfect);
      root.querySelector('[data-fb]').innerHTML = `<div class="explain ${perfect ? 'ok' : 'no'}"><b>${perfect ? '✅ Hoàn hảo!' : `Đúng ${okCount}/${target.length} từ`}</b><p class="diff">${html}</p><div class="small">${esc(w.w)} = ${esc(w.vi)}</div></div><div class="row end mt"><button class="btn" data-next>Câu tiếp ›</button></div>`;
      root.querySelector('[data-next]').onclick = () => { i++; show(); };
    };
  }
  show();
}
