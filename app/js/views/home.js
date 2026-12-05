import { store, currentStreak } from '../store.js';
import { dueWords, newLeftToday } from './vocab.js';
import { GRAMMAR } from '../../data/grammar.js';
import { ALL_WORDS } from '../../data/vocab.js';
import { esc, pct, todayKey } from '../util.js';

export const ROADMAP = [
  { w: 'Tuần 1–2', goal: 'Nền tảng', items: ['Mỗi ngày 10 từ mới (bài 1–8) + ôn tập', 'Ngữ pháp: Từ loại, Thì hiện tại, Hòa hợp chủ ngữ', 'Phát âm: Bảng IPA, Âm cuối', 'Listening Part 1–2 mỗi ngày 10 phút'] },
  { w: 'Tuần 3–4', goal: 'Câu và mệnh đề', items: ['Từ vựng bài 9–17', 'Ngữ pháp: Thì quá khứ/tương lai, Bị động, V-ing/To V', 'Phát âm: Trọng âm, Cặp âm dễ nhầm', 'Chép chính tả 1 lượt/ngày'] },
  { w: 'Tuần 5–6', goal: 'Part 5 – 6', items: ['Từ vựng bài 18–29', 'Ngữ pháp: Phân từ, Mệnh đề quan hệ, Liên từ, Giới từ', 'Trộn đề Part 5 hằng ngày, mục tiêu ≥ 80%', 'Part 3 hội thoại'] },
  { w: 'Tuần 7–8', goal: 'Part 3 – 4 – 7', items: ['Từ vựng bài 30–41', 'Ngữ pháp: Điều kiện, So sánh, Đại từ, Lượng từ', 'Part 4 và Part 7 đoạn đơn', 'Phát âm: Nối âm, Bốn giọng đọc'] },
  { w: 'Tuần 9–10', goal: 'Tăng tốc', items: ['Từ vựng bài 42–50, ôn toàn bộ từ đến hạn', 'Ngữ pháp: Mệnh đề danh từ, Từ dễ nhầm', 'Mini test 2–3 lần/tuần, xem lại câu sai', 'Làm đề thật (ETS) có bấm giờ cuối tuần'] },
];

function suggestion() {
  const due = dueWords().length;
  if (due > 0) return { href: '#/vocab/study/review', label: `Ôn ${due} từ đến hạn`, why: 'Ôn đúng lúc giúp bạn nhớ lâu gấp nhiều lần so với học dồn.' };
  if (newLeftToday() > 0) return { href: '#/vocab/study/new', label: `Học ${newLeftToday()} từ mới`, why: 'Hoàn thành mục tiêu từ mới hôm nay.' };
  const g = store.get().grammar;
  const nextG = GRAMMAR.find((x) => !g[x.id] || g[x.id].best / g[x.id].total < 0.8);
  if (nextG) return { href: `#/grammar/${nextG.id}`, label: `Ngữ pháp: ${nextG.title}`, why: 'Chủ điểm tiếp theo bạn chưa vững.' };
  return { href: '#/practice/mini', label: 'Làm mini test', why: 'Bạn đã xong mục tiêu hôm nay, thử sức với đề tổng hợp!' };
}

export function homeView(root) {
  const d = store.today();
  const streak = currentStreak();
  const learned = ALL_WORDS.filter((w) => store.card(w.id)?.seen).length;
  const s = suggestion();
  const goal = store.settings().newPerDay;
  const hour = new Date().getHours();
  const greet = hour < 11 ? 'Chào buổi sáng' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  root.innerHTML = `
    <section class="hero">
      <p class="eyebrow" style="color:#e8a33d">${greet} 👋</p>
      <h1>Hôm nay học gì?</h1>
      <p>Mỗi ngày 15–20 phút, đều đặn là chìa khóa.</p>
      <div class="stats">
        <div class="stat"><b>${streak}🔥</b><span>ngày liên tiếp</span></div>
        <div class="stat"><b>${d.newWords}/${goal}</b><span>từ mới hôm nay</span></div>
        <div class="stat"><b>${learned}</b><span>từ đã học</span></div>
        <div class="stat"><b>${d.answers ? pct(d.correct, d.answers) + '%' : '–'}</b><span>đúng hôm nay</span></div>
      </div>
    </section>
    <a class="card tile" href="${s.href}" style="border-left:5px solid var(--accent)">
      <p class="eyebrow">Gợi ý tiếp theo</p>
      <div class="t-title" style="font-size:1.15rem">${esc(s.label)} ›</div>
      <div class="t-sub">${esc(s.why)}</div>
    </a>
    <div class="grid two">
      <a class="tile" href="#/vocab"><span class="t-ico">🗂️</span><div class="t-title">Từ vựng</div><div class="t-sub">600 từ · 50 chủ đề</div></a>
      <a class="tile" href="#/grammar"><span class="t-ico">📐</span><div class="t-title">Ngữ pháp</div><div class="t-sub">16 chủ điểm Part 5–6</div></a>
      <a class="tile" href="#/pron"><span class="t-ico">🗣️</span><div class="t-title">Phát âm</div><div class="t-sub">IPA, âm cuối, trọng âm</div></a>
      <a class="tile" href="#/practice"><span class="t-ico">🎧</span><div class="t-title">Luyện đề</div><div class="t-sub">Part 1–7 + mini test</div></a>
    </div>
    ${!standalone ? `<div class="card mt install-tip"><span class="ico">📲</span><div><b>Cài như app trên ${ios ? 'iPhone' : 'máy'}</b><div class="small muted">${ios ? 'Mở trang này bằng <b>Safari</b> → bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên) → chọn <b>Thêm vào MH chính</b>. App sẽ chạy toàn màn hình và học được cả khi không có mạng.' : 'Trên Chrome/Edge: bấm biểu tượng cài đặt ở thanh địa chỉ. Trên iPhone: Safari → Chia sẻ → Thêm vào MH chính.'}</div></div></div>` : ''}
    <div class="card mt">
      <div class="row"><h2 style="margin:0">🗺️ Lộ trình 10 tuần</h2><span class="spacer"></span><span class="chip">Mục tiêu 600+</span></div>
      ${ROADMAP.map((r) => `<div class="week"><div class="wk">${esc(r.w)}</div><div><b>${esc(r.goal)}</b><ul class="small">${r.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('')}
    </div>`;
}

export function progressView(root, { toast }) {
  const st = store.get();
  const s = st.settings;
  const learned = ALL_WORDS.filter((w) => st.cards[w.id]?.seen);
  const mature = learned.filter((w) => st.cards[w.id].interval >= 21).length;
  const days = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (13 - i)); const k = todayKey(d); const v = st.daily[k]; return { k, n: v ? v.newWords + v.reviews + v.answers : 0, label: d.getDate() }; });
  const max = Math.max(10, ...days.map((d) => d.n));
  const parts = [['vocab', 'Từ vựng'], ['grammar', 'Ngữ pháp'], ['p1', 'Part 1'], ['p2', 'Part 2'], ['p3', 'Part 3'], ['p4', 'Part 4'], ['p5', 'Part 5'], ['p6', 'Part 6'], ['p7', 'Part 7'], ['dictation', 'Chính tả'], ['pron', 'Phát âm']];
  root.innerHTML = `
    <p class="eyebrow">Thống kê & cài đặt</p>
    <h1>Tiến độ</h1>
    <div class="grid two">
      <div class="card"><div class="muted small">Từ đã học</div><div style="font-size:1.8rem;font-family:var(--serif);font-weight:700">${learned.length}<span class="muted small">/600</span></div><div class="small muted">${mature} từ đã thuộc lâu (≥ 21 ngày)</div></div>
      <div class="card"><div class="muted small">Chuỗi ngày học</div><div style="font-size:1.8rem;font-family:var(--serif);font-weight:700">${currentStreak()} 🔥</div><div class="small muted">Học mỗi ngày để giữ chuỗi</div></div>
    </div>
    <div class="card">
      <h3 style="margin-top:0">Hoạt động 14 ngày qua</h3>
      <svg viewBox="0 0 280 90" width="100%" role="img" aria-label="Biểu đồ hoạt động">
        ${days.map((d, i) => { const h = (d.n / max) * 64; return `<rect x="${i * 20 + 3}" y="${70 - h}" width="14" height="${Math.max(h, 1.5)}" rx="3" fill="${d.n ? 'var(--brand-2)' : 'var(--line)'}"><title>${d.k}: ${d.n} lượt</title></rect><text x="${i * 20 + 10}" y="84" font-size="8" text-anchor="middle" fill="var(--muted)">${d.label}</text>`; }).join('')}
      </svg>
    </div>
    <div class="card">
      <h3 style="margin-top:0">Tỉ lệ đúng theo phần</h3>
      ${parts.filter(([k]) => st.practice[k]).map(([k, n]) => { const p = st.practice[k]; const v = pct(p.correct, p.total); return `<div class="row" style="margin:8px 0"><span style="width:84px" class="small">${n}</span><div class="bar" style="flex:1"><i style="width:${v}%;background:${v >= 70 ? 'var(--good)' : 'var(--accent)'}"></i></div><span class="small" style="width:80px;text-align:right">${v}% · ${p.total}</span></div>`; }).join('') || '<p class="muted small">Chưa có dữ liệu. Hãy làm vài bài luyện tập nhé.</p>'}
    </div>
    <div class="card">
      <h3 style="margin-top:0">⚙️ Cài đặt</h3>
      <label class="small muted">Số từ mới mỗi ngày: <b data-npd>${s.newPerDay}</b></label>
      <input type="range" min="5" max="30" step="1" value="${s.newPerDay}" data-set="newPerDay">
      <p class="small muted" style="margin:2px 0 12px">Gợi ý: 10 từ/ngày → học xong 600 từ trong 2 tháng.</p>
      <label class="small muted">Nguồn âm thanh</label>
      <div class="segmented" data-src>${[['clip', 'File ghi sẵn (khuyên dùng)'], ['tts', 'Giọng đọc của máy']].map(([v, n]) => `<button data-v="${v}" class="${(s.voiceSource || 'clip') === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <p class="small muted" style="margin:2px 0 12px">File ghi sẵn phát được trên mọi máy, kể cả iPhone đang để im lặng. Giọng đọc của máy cho phép chọn giọng Mỹ/Anh/Úc nhưng có thể không kêu trên một số iPhone.</p>
      <div class="row" style="margin-bottom:12px"><button class="btn secondary small" data-dl>⬇️ Tải toàn bộ âm thanh để học offline (~11 MB)</button><span class="small muted" data-dlstat></span></div>
      <label class="small muted">Giọng đọc của máy</label>
      <div class="segmented" data-accent>${[['en-US', '🇺🇸 Mỹ'], ['en-GB', '🇬🇧 Anh'], ['en-AU', '🇦🇺 Úc']].map(([v, n]) => `<button data-v="${v}" class="${s.accent === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <label class="small muted mt" style="display:block">Tốc độ đọc: <b data-rate>${s.rate}</b></label>
      <input type="range" min="0.6" max="1.2" step="0.05" value="${s.rate}" data-set="rate">
      <label class="small muted mt" style="display:block">Giao diện</label>
      <div class="segmented" data-theme>${[['auto', 'Tự động'], ['light', 'Sáng'], ['dark', 'Tối']].map(([v, n]) => `<button data-v="${v}" class="${s.theme === v ? 'on' : ''}">${n}</button>`).join('')}</div>
    </div>
    <div class="card">
      <h3 style="margin-top:0">💾 Sao lưu dữ liệu</h3>
      <p class="small muted">Tiến độ được lưu trên thiết bị này. Xuất file để chuyển sang máy khác (ví dụ từ iPhone sang máy tính).</p>
      <div class="row"><button class="btn secondary" data-export>Xuất file</button><label class="btn secondary">Nhập file<input type="file" accept="application/json,.json" data-import hidden></label><span class="spacer"></span><button class="btn ghost small" data-reset>Xóa tiến độ</button></div>
    </div>
    <p class="small muted center">TOEIC Tự Học · dữ liệu không rời khỏi máy bạn</p>`;
  root.querySelectorAll('[data-set]').forEach((r) => (r.oninput = () => {
    const k = r.dataset.set; const v = +r.value; store.setSetting(k, v);
    root.querySelector(k === 'rate' ? '[data-rate]' : '[data-npd]').textContent = v;
  }));
  root.querySelectorAll('[data-accent] button').forEach((b) => (b.onclick = () => { store.setSetting('accent', b.dataset.v); progressView(root, { toast }); import('../speech.js').then((m) => m.speak('Welcome to your TOEIC practice.')); }));
  root.querySelectorAll('[data-src] button').forEach((b) => (b.onclick = () => { store.setSetting('voiceSource', b.dataset.v); progressView(root, { toast }); import('../speech.js').then((m) => m.speak('Welcome to your TOEIC practice.')); }));
  root.querySelector('[data-dl]').onclick = async (e) => {
    const btn = e.currentTarget; btn.disabled = true;
    const stat = root.querySelector('[data-dlstat]');
    const { CLIPS } = await import('../../audio/clips.js');
    const urls = [...new Set(Object.values(CLIPS))].map((f) => `audio/tts/${f}.mp3`);
    let done = 0, failed = 0;
    const worker = async () => { while (urls.length) { const u = urls.pop(); try { const r = await fetch(u); if (!r.ok) failed++; } catch { failed++; } done++; if (done % 20 === 0) stat.textContent = `${done} file...`; } };
    const total = urls.length;
    await Promise.all([...Array(6)].map(worker));
    stat.textContent = failed ? `Xong ${total - failed}/${total}, lỗi ${failed} file (thử lại khi có mạng)` : `✅ Đã tải ${total} file`;
    btn.disabled = false;
  };
  root.querySelectorAll('[data-theme] button').forEach((b) => (b.onclick = () => { store.setSetting('theme', b.dataset.v); applyTheme(); progressView(root, { toast }); }));
  root.querySelector('[data-export]').onclick = () => {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `toeic-backup-${todayKey()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  root.querySelector('[data-import]').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { store.importJSON(await f.text()); toast('Đã nhập dữ liệu sao lưu ✅'); progressView(root, { toast }); } catch (err) { toast('Lỗi: ' + err.message); }
  };
  root.querySelector('[data-reset]').onclick = () => {
    const b = root.querySelector('[data-reset]');
    if (b.dataset.confirm) { store.reset(); toast('Đã xóa toàn bộ tiến độ'); progressView(root, { toast }); }
    else { b.dataset.confirm = '1'; b.textContent = 'Bấm lần nữa để xóa'; b.style.color = 'var(--bad)'; }
  };
}

export function applyTheme() {
  const t = store.settings().theme;
  if (t === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', t);
}
