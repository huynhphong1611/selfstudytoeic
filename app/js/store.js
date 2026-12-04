// Lưu tiến độ trong localStorage. Không có server.
import { newCard, review as srsReview } from './srs.js';
import { todayKey } from './util.js';

const KEY = 'toeic-progress-v1';

const DEFAULT = () => ({
  version: 1,
  settings: { newPerDay: 10, accent: 'en-US', rate: 0.9, theme: 'auto' },
  cards: {},          // wordId -> SRS card
  starred: {},        // wordId -> true
  grammar: {},        // lessonId -> { best, last, attempts }
  practice: {},       // part -> { correct, total }
  pron: {},           // misc
  daily: {},          // 'YYYY-MM-DD' -> { reviews, newWords, answers, correct, minutes }
  streak: { count: 0, last: null },
  createdAt: Date.now(),
});

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT();
    const d = JSON.parse(raw);
    const base = DEFAULT();
    return { ...base, ...d, settings: { ...base.settings, ...(d.settings || {}) } };
  } catch {
    return DEFAULT();
  }
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('save failed', e); }
  listeners.forEach((fn) => fn(state));
}

export const store = {
  get: () => state,
  onChange: (fn) => listeners.add(fn),
  settings: () => state.settings,
  setSetting(k, v) { state.settings[k] = v; save(); },

  card: (id) => state.cards[id],
  gradeWord(id, grade, now = Date.now()) {
    const prev = state.cards[id] || newCard();
    const isNew = !prev.seen;
    state.cards[id] = srsReview(prev, grade, now);
    const d = today();
    if (isNew) d.newWords++;
    else d.reviews++;
    touchStreak();
    save();
    return state.cards[id];
  },
  toggleStar(id) { if (state.starred[id]) delete state.starred[id]; else state.starred[id] = true; save(); },
  isStarred: (id) => !!state.starred[id],

  recordAnswer(part, ok) {
    const p = (state.practice[part] ||= { correct: 0, total: 0 });
    p.total++; if (ok) p.correct++;
    const d = today();
    d.answers++; if (ok) d.correct++;
    touchStreak();
    save();
  },
  recordGrammar(id, score, total) {
    const g = (state.grammar[id] ||= { best: 0, last: 0, attempts: 0, total });
    g.attempts++; g.last = score; g.total = total; g.best = Math.max(g.best, score);
    save();
  },
  today: () => today(),
  newLearnedToday: () => today().newWords,

  exportJSON: () => JSON.stringify(state, null, 2),
  importJSON(text) {
    const d = JSON.parse(text);
    if (!d || typeof d !== 'object' || !d.cards) throw new Error('File sao lưu không hợp lệ');
    state = { ...DEFAULT(), ...d };
    save();
  },
  reset() { state = DEFAULT(); save(); },
};

function today() {
  const k = todayKey();
  return (state.daily[k] ||= { reviews: 0, newWords: 0, answers: 0, correct: 0 });
}

function touchStreak() {
  const k = todayKey();
  if (state.streak.last === k) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  state.streak.count = state.streak.last === todayKey(y) ? state.streak.count + 1 : 1;
  state.streak.last = k;
}

export function currentStreak() {
  const s = state.streak;
  if (!s.last) return 0;
  const y = new Date(); y.setDate(y.getDate() - 1);
  return s.last === todayKey() || s.last === todayKey(y) ? s.count : 0;
}
