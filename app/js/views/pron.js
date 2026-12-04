import { VOWELS, DIPHTHONGS, CONSONANTS, MINIMAL_PAIRS, LESSONS } from '../../data/pronunciation.js';
import { store } from '../store.js';
import { esc, shuffle, wordSimilarity } from '../util.js';
import { speak, listen, recognitionSupported } from '../speech.js';
import { runQuiz } from '../quiz.js';
import { playClip, ipaAudioUrl } from '../audio.js';
import { bindSay } from './vocab.js';

export function pronHome(root) {
  root.innerHTML = `
    <p class="eyebrow">Nghe đúng nhờ nói đúng</p>
    <h1>Phát âm</h1>
    <p class="lede">Phát âm chuẩn giúp bạn nghe Part 1–4 tốt hơn: khi bạn biết một từ được đọc thế nào, bạn sẽ nhận ra nó trong bài nghe.</p>
    <div class="grid auto">
      <a class="tile" href="#/pron/ipa"><span class="t-ico">🔤</span><div class="t-title">Bảng phiên âm IPA</div><div class="t-sub">44 âm tiếng Anh, có ví dụ và mẹo cho người Việt</div></a>
      <a class="tile" href="#/pron/pairs"><span class="t-ico">👂</span><div class="t-title">Luyện tai: cặp âm dễ nhầm</div><div class="t-sub">ship/sheep, thirteen/thirty, copy/coffee...</div></a>
      ${LESSONS.map((l) => `<a class="tile" href="#/pron/${l.id}"><span class="t-ico">${{ endings: '🔚', stress: '🎯', linking: '🔗', accents: '🌏' }[l.id]}</span><div class="t-title">${esc(l.title)}</div></a>`).join('')}
      <a class="tile" href="#/pron/speak"><span class="t-ico">🎙️</span><div class="t-title">Luyện nói (shadowing)</div><div class="t-sub">Nghe, nhại lại và ${recognitionSupported() ? 'được chấm điểm bằng micro' : 'tự so sánh'}</div></a>
    </div>`;
}

export function pronIPA(root) {
  const cell = (x) => `<div class="ipa-cell" data-sym="${esc(x.s)}">
      <button class="ipa-main" data-play aria-label="Nghe âm /${esc(x.s)}/"><span class="sym">/${esc(x.s)}/</span><span class="ipa-spk" aria-hidden="true">🔊</span></button>
      <div class="exs">${x.ex.map((w) => `<button class="ipa-word" data-say="${esc(w)}">${esc(w)}</button>`).join('')}</div>
      <div class="tip hidden">💡 ${esc(x.tip)}</div>
    </div>`;
  root.innerHTML = `
    <a class="back" href="#/pron">‹ Phát âm</a>
    <h1>Bảng phiên âm IPA</h1>
    <p class="lede">Chạm vào <b>ký hiệu</b> để nghe âm đó và xem mẹo phát âm, chạm vào <b>từ ví dụ</b> để nghe cả từ. Phiên âm của 600 từ vựng trong app dùng đúng các ký hiệu này.</p>
    <h2>Nguyên âm đơn</h2><div class="ipa-grid">${VOWELS.map(cell).join('')}</div>
    <h2 class="mt">Nguyên âm đôi</h2><div class="ipa-grid">${DIPHTHONGS.map(cell).join('')}</div>
    <h2 class="mt">Phụ âm</h2><div class="ipa-grid">${CONSONANTS.map(cell).join('')}</div>
    <p class="small muted mt">Âm phụ âm bật (p, b, t, d, k, g...) được đọc kèm một âm /ə/ rất nhẹ để nghe rõ. Ký hiệu <b>ˈ</b> đứng trước âm tiết được nhấn trọng âm chính; <b>ː</b> nghĩa là âm kéo dài. Trên iPhone, tắt chế độ im lặng để nghe được.</p>`;
  bindSay(root);
  root.querySelectorAll('.ipa-cell').forEach((c) => {
    const btn = c.querySelector('[data-play]');
    btn.onclick = async () => {
      root.querySelectorAll('.ipa-cell').forEach((o) => { if (o !== c) { o.classList.remove('open'); o.querySelector('.tip').classList.add('hidden'); } });
      c.classList.add('open', 'playing');
      c.querySelector('.tip').classList.remove('hidden');
      await playClip(ipaAudioUrl(c.dataset.sym));
      c.classList.remove('playing');
    };
  });
}

export function pronPairs(root) {
  root.innerHTML = `
    <a class="back" href="#/pron">‹ Phát âm</a>
    <h1>Cặp âm dễ nhầm</h1>
    <p class="lede">Chạm từng từ để nghe sự khác biệt, sau đó làm bài kiểm tra tai nghe.</p>
    <button class="btn block" data-test>👂 Kiểm tra: nghe và chọn từ đúng</button>
    ${MINIMAL_PAIRS.map((g) => `<div class="card mt"><h3>${esc(g.topic)}</h3><div class="row">${g.pairs.map(([a, b]) => `<span class="chip" style="padding:4px 6px"><button class="btn ghost small" data-say="${esc(a)}">${esc(a)}</button> / <button class="btn ghost small" data-say="${esc(b)}">${esc(b)}</button></span>`).join('')}</div></div>`).join('')}`;
  bindSay(root);
  root.querySelector('[data-test]').onclick = () => {
    const all = MINIMAL_PAIRS.flatMap((g) => g.pairs.map((p) => ({ p, topic: g.topic })));
    const items = shuffle(all).slice(0, 12).map(({ p, topic }) => {
      const k = Math.random() < 0.5 ? 0 : 1;
      return { prompt: `Bạn nghe thấy từ nào? <span class="muted small">(${esc(topic)})</span>`, audio: () => speak(p[k], { rate: 0.85 }), options: p, answer: k, explain: `Từ được đọc là <b>${esc(p[k])}</b>. Hãy nghe lại cả hai: <button class="btn ghost small" data-say="${esc(p[0])}">${esc(p[0])}</button> <button class="btn ghost small" data-say="${esc(p[1])}">${esc(p[1])}</button>` };
    });
    runQuiz(root, items, { title: 'Luyện tai', backHref: '#/pron/pairs', onAnswer: (_, ok) => { store.recordAnswer('pron', ok); setTimeout(() => bindSay(root), 0); } });
  };
}

export function pronLesson(root, id) {
  if (id === 'ipa') return pronIPA(root);
  if (id === 'pairs') return pronPairs(root);
  if (id === 'speak') return pronSpeak(root);
  const l = LESSONS.find((x) => x.id === id);
  if (!l) return (root.innerHTML = '<p>Không tìm thấy.</p>');
  root.innerHTML = `
    <a class="back" href="#/pron">‹ Phát âm</a>
    <h1>${esc(l.title)}</h1>
    <article class="card prose">${l.content}</article>
    ${l.practice ? `<div class="card"><h3 style="margin-top:0">🔊 Nghe và đọc theo</h3>${l.practice.map((s) => `<div class="word-row"><button class="icon-btn" data-say="${esc(s)}">🔊</button><div class="grow">${esc(s)}</div></div>`).join('')}</div>` : ''}
    ${l.stressQuiz ? '<button class="btn block" data-stress>🎯 Bài tập: chọn âm tiết nhấn trọng âm</button>' : ''}`;
  bindSay(root);
  const st = root.querySelector('[data-stress]');
  if (st) st.onclick = () => runQuiz(root, shuffle(l.stressQuiz).map((q) => ({
    prompt: `Từ <b>${esc(q.w)}</b> được nhấn trọng âm ở âm tiết nào?`, audio: () => speak(q.w, { rate: 0.8 }), autoplay: false,
    options: q.parts.map((p, i) => q.parts.map((x, j) => (i === j ? x.toUpperCase() : x)).join('·')), answer: q.a,
    explain: `${esc(q.parts.map((x, j) => (j === q.a ? x.toUpperCase() : x)).join(''))}`,
  })), { title: 'Trọng âm', backHref: `#/pron/${id}`, onAnswer: (_, ok) => store.recordAnswer('pron', ok) });
}

function pronSpeak(root) {
  const sentences = shuffle(LESSONS.flatMap((l) => l.practice || [])).slice(0, 6);
  let i = 0;
  const canRec = recognitionSupported();
  function show() {
    if (i >= sentences.length) { root.innerHTML = `<a class="back" href="#/pron">‹ Phát âm</a><div class="card result"><div class="score">👏</div><p>Hoàn thành lượt luyện nói!</p><div class="row" style="justify-content:center"><button class="btn" data-again>Lượt mới</button><a class="btn ghost" href="#/pron">Xong</a></div></div>`; root.querySelector('[data-again]').onclick = () => pronSpeak(root); return; }
    const s = sentences[i];
    root.innerHTML = `<a class="back" href="#/pron">‹ Phát âm</a>
      <div class="q-head"><span>🎙️ Shadowing</span><span>${i + 1}/${sentences.length}</span></div>
      <div class="card"><p style="font-size:1.25rem;font-family:var(--serif)">${esc(s)}</p>
      <div class="row"><button class="btn secondary" data-say="${esc(s)}">🔊 Nghe mẫu</button><button class="btn ghost" data-slow>🐢 Chậm</button>${canRec ? '<button class="btn" data-rec>🎙️ Nói</button>' : ''}</div></div>
      <div data-fb>${canRec ? '' : '<p class="small muted">Trình duyệt này không hỗ trợ chấm điểm giọng nói. Hãy nghe mẫu, đọc to theo 3 lần, chú ý âm cuối và trọng âm.</p>'}</div>
      <div class="row end"><button class="btn ghost" data-next>Câu tiếp ›</button></div>`;
    bindSay(root);
    root.querySelector('[data-slow]').onclick = () => speak(s, { rate: 0.6 });
    root.querySelector('[data-next]').onclick = () => { i++; show(); };
    const rec = root.querySelector('[data-rec]');
    if (rec) rec.onclick = async () => {
      rec.textContent = '… đang nghe'; rec.disabled = true;
      try {
        const alts = await listen(store.settings().accent);
        const best = alts.map((a) => ({ a, sc: wordSimilarity(s, a) })).sort((x, y) => y.sc - x.sc)[0];
        const sc = best ? Math.round(best.sc * 100) : 0;
        store.recordAnswer('speak', sc >= 80);
        root.querySelector('[data-fb]').innerHTML = `<div class="explain ${sc >= 80 ? 'ok' : 'no'}"><b>${sc}% khớp</b> ${sc >= 80 ? '— Rất tốt!' : '— Thử lại, đọc chậm và rõ âm cuối.'}<div class="small mt">Máy nghe được: “${esc(best?.a || '…')}”</div></div>`;
      } catch (e) {
        root.querySelector('[data-fb]').innerHTML = `<div class="explain no">${esc(e.message)}. Hãy cho phép dùng micro trong cài đặt trình duyệt.</div>`;
      }
      rec.textContent = '🎙️ Nói lại'; rec.disabled = false;
    };
  }
  show();
}
