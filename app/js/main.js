import { homeView, progressView, applyTheme } from './views/home.js';
import { vocabHome, vocabLesson, vocabStudy, vocabQuiz, vocabStarred } from './views/vocab.js';
import { grammarHome, grammarLesson } from './views/grammar.js';
import { practiceHome, practicePart } from './views/practice.js';
import { pronHome, pronLesson } from './views/pron.js';
import { stop } from './speech.js';

const NAV = [
  { href: '#/', ico: '🏠', label: 'Hôm nay', match: /^\/?$/ },
  { href: '#/vocab', ico: '🗂️', label: 'Từ vựng', match: /^\/vocab/ },
  { href: '#/grammar', ico: '📐', label: 'Ngữ pháp', match: /^\/grammar/ },
  { href: '#/practice', ico: '🎧', label: 'Luyện đề', match: /^\/practice/ },
  { href: '#/pron', ico: '🗣️', label: 'Phát âm', match: /^\/pron/ },
  { href: '#/progress', ico: '📊', label: 'Tiến độ', match: /^\/progress/ },
];

const ROUTES = [
  [/^\/?$/, (r) => homeView(r)],
  [/^\/vocab$/, (r) => vocabHome(r)],
  [/^\/vocab\/starred$/, (r) => vocabStarred(r)],
  [/^\/vocab\/lesson\/(\d+)$/, (r, id) => vocabLesson(r, id)],
  [/^\/vocab\/study\/([\w-]+)$/, (r, m) => vocabStudy(r, m)],
  [/^\/vocab\/quiz\/(\w+)$/, (r, id) => vocabQuiz(r, id)],
  [/^\/grammar$/, (r) => grammarHome(r)],
  [/^\/grammar\/([\w-]+)$/, (r, id) => grammarLesson(r, id)],
  [/^\/practice$/, (r) => practiceHome(r)],
  [/^\/practice\/(\w+)$/, (r, id) => practicePart(r, id)],
  [/^\/pron$/, (r) => pronHome(r)],
  [/^\/pron\/(\w+)$/, (r, id) => pronLesson(r, id)],
  [/^\/progress$/, (r) => progressView(r, { toast })],
];

const view = document.getElementById('view');

function renderNav(path) {
  const link = (n) => `<a href="${n.href}" class="${n.match.test(path) ? 'active' : ''}"><span class="ico">${n.ico}</span><span>${n.label}</span></a>`;
  document.getElementById('nav').innerHTML = NAV.map(link).join('');
  // Thanh tab dưới cùng trên điện thoại: 5 mục (Tiến độ vào từ trang chủ / nút góc)
  document.getElementById('tabbar').innerHTML = NAV.filter((n) => n.href !== '#/progress').map(link).join('');
}

function route() {
  stop();
  const path = (location.hash || '#/').slice(1).split('?')[0] || '/';
  renderNav(path);
  for (const [re, fn] of ROUTES) {
    const m = path.match(re);
    if (m) {
      fn(view, ...m.slice(1));
      if (path === '/') addProgressLink();
      window.scrollTo({ top: 0 });
      view.focus({ preventScroll: true });
      return;
    }
  }
  view.innerHTML = '<p>Không tìm thấy trang. <a href="#/">Về trang chủ</a></p>';
}

function addProgressLink() {
  if (window.matchMedia('(min-width: 900px)').matches) return;
  view.insertAdjacentHTML('afterbegin', '<div class="row end" style="margin-bottom:8px"><a class="btn ghost small" href="#/progress">📊 Tiến độ & cài đặt</a></div>');
}

let toastTimer;
export function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

applyTheme();
window.addEventListener('speech-hint', (e) => toast(e.detail));
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw?.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) toast('Đã có bản cập nhật. Mở lại app để dùng bản mới.'); });
    });
  }).catch(() => {});
}
