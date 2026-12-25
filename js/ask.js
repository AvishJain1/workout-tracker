// Finds the answer that fits a question, however it's worded, typos included. Pure logic, no DOM.
import { ANSWERS } from './know.js';
import * as W from './words.js';

/** The blocks of know.js as objects: { id, ways, say, teen, tries, fixed }. */
export const NOTES = ANSWERS.trim().split(/\n\s*\n/).map((block) => {
  const [head, ...rest] = block.split('\n'); const [name, ...ways] = head.split('|').map((x) => x.trim()); const [id, mark] = name.slice(1).split(' ');
  const n = { id, ways, fixed: mark === '!', say: '', teen: null, tries: [] };
  for (const l of rest) { if (l.startsWith('teen: ')) n.teen = l.slice(6); else if (l.startsWith('try: ')) n.tries = l.slice(5).split(';').map((x) => x.trim()); else n.say += (n.say ? ' ' : '') + l; }
  return n;
});
export const note = (id) => NOTES.find((n) => n.id === id);
export const sayTo = (n, young) => (young && n.teen) || n.say;

const PHRASES = W.PHRASES.trim().split('\n').map((l) => { const at = l.indexOf(' = '); return [new RegExp(`\\b(?:${l.slice(at + 3).replace(/\\w/g, '[a-z0-9]').replace(/\$/g, '(?= $)')})\\b`, 'g'), ` ${l.slice(0, at)} `]; });
const SAME = Object.fromEntries(W.SAME.trim().split('\n').flatMap((l) => { const [to, ...from] = l.split(' '); return from.map((w) => [w, to]); }));
const SKIP = new Set(W.SKIP.split(' ')); const LIGHTLY = new Set(W.LIGHTLY.split(' ')); const isKey = (w) => /^[A-Z]/.test(w);
const stem = (w) => {
  if (isKey(w)) return w; if (SAME[w]) return SAME[w]; if (LIGHTLY.has(w)) return w;
  const cut = w.replace(/(?<=..)ies$/, 'y').replace(/(?<=(?:sh|ch|x|ss))es$/, '').replace(/(?<=...[^s])s$/, '').replace(/(?<=....)(?:ing|ed)$/, ''); return SAME[cut] || SAME[`${cut}e`] || cut;
};
const flat = (t) => { let s = ` ${t.toLowerCase().replace(/[’‘'`]/g, '').replace(/&/g, ' and ').replace(/(\d)[,.](\d)/g, '$1$2').replace(/[^a-z0-9]+/g, ' ').replace(/[a-z0-9]+/g, (w) => (Object.hasOwn(W.SLANG, w) ? W.SLANG[w] : w))} `; for (const [re, to] of PHRASES) s = s.replace(re, to).replace(/ {2,}/g, ' '); return s; };
/** The words that carry the meaning, each once. */
export const words = (t) => { const all = flat(t).split(' ').filter((w) => w && !/^\d/.test(w)); const l = all.filter((w) => !SKIP.has(w)); return [...new Set((l.length ? l : all).map(stem))]; };

const WAYS = NOTES.flatMap((n) => n.ways.map((w) => ({ n, w: words(w) })));
const seen = new Map(); for (const n of NOTES) for (const w of new Set(n.ways.flatMap(words))) seen.set(w, (seen.get(w) || 0) + 1);
/* Rare words count for more. A word the coach has never seen counts too: it means the question is about something else. */
const weight = (w) => (LIGHTLY.has(w) ? 0.8 : seen.has(w) ? Math.log(1 + NOTES.length / seen.get(w)) : 3.6);
const sum = (l) => l.reduce((a, w) => a + weight(w), 0);
/* Exercise names and words like "day" don't say what the question is, so they're weaker proof of a match. */
const THIN = new Set('TRAIN SQUAT BENCH DEADLIFT PULLUP PUSHUP DAY WEEK MONTH'.split(' ')); const proof = (l) => l.reduce((a, w) => a + weight(w) * (THIN.has(w) || LIGHTLY.has(w) ? 0.4 : 1), 0);

/* One slip for most words, two for long ones: letters swapped, missed, doubled, or hit on the next key. A slip nobody makes, like "monkey" for "money", costs double. */
const KEYS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']; const spot = (c) => { const y = KEYS.findIndex((k) => k.includes(c)); return [KEYS[y]?.indexOf(c) + y * 0.4, y]; }; const beside = (a, b) => { if (!a || !b) return false; const [x1, y1] = spot(a); const [x2, y2] = spot(b); return a === b || (Math.abs(x1 - x2) < 1.2 && Math.abs(y1 - y2) < 2) || ('aeiou'.includes(a) && 'aeiou'.includes(b)); };
const near = (a, b, most) => {
  if (Math.abs(a.length - b.length) > most) return false; let p = null; let r = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const extra = beside(a[i - 1], a[i - 2]) || beside(a[i - 1], a[i]) ? 1 : 2; const q = [r[0] + extra]; for (let j = 1; j <= b.length; j++) { q[j] = Math.min(r[j] + extra, q[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : beside(a[i - 1], b[j - 1]) ? 1 : 2)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) q[j] = Math.min(q[j], p[j - 2] + 1); } p = r; r = q; }
  return r[b.length] <= most;
};
const plain = new Set([...SKIP, ...LIGHTLY]); const KNOWN = [...new Set([...Object.keys(SAME), ...W.SPELLED.split(' '), ...NOTES.flatMap((n) => n.ways.flatMap((w) => w.split(' ')))])].filter((w) => w.length > 4 && !plain.has(w)); const isKnown = new Set([...KNOWN, ...plain, ...W.PHRASES.toLowerCase().split(/[^a-z]+/)]);
/** The message with near-misses put right, such as "protien" or "sqauts". */
const real = (l) => isKnown.has(l) || isKnown.has(stem(l)) || [/s$/, /d$/, /ed$/, /ing$/, /r$/, /er$/, /ly$/, /es$/, /n$/].some((end) => end.test(l) && (isKnown.has(l.replace(end, '')) || isKnown.has(l.replace(end, 'e')))); const sorted = (w) => [...w].sort().join('');
export const spell = (t) => t.replace(/[A-Za-z]{4,}/g, (w) => { const l = w.toLowerCase(); if (real(l)) return w; if (l.length === 4) return W.SHORTS.split(' ').find((k) => k[0] === l[0] && sorted(k) === sorted(l)) || w; return KNOWN.find((k) => k[0] === l[0] && near(l, k, l.length > 8 ? 2 : 1)) || w; });

const TOPIC = W.TOPICS.trim().split('\n').map((l) => { const [id, words] = l.split(' = '); return [id, words.split(' ')]; });
/** The answer for a message's subject, for when nothing in it is worded like a question the coach knows. */
export const topic = (text) => { const m = words(spell(text)); return TOPIC.find(([, l]) => l.some((w) => m.includes(w)))?.[0] || null; };
/** The best answers for a message, as [{ note, score }]. A score of 1 is word for word. */
export function find(text, most = 3) {
  const best = new Map(); const fixed = spell(text); const cuts = fixed.split(/[.!?\n]+|,\s+|\b(?:but|so|because)\b/).filter((x) => x.trim().split(/\s+/).length > 2); const last = / but /.test(fixed) ? cuts.at(-1) : cuts.find((x) => /^\s*(can|could|how|what|why|when|which|should|do|does|is|are)\b/i.test(x)) || cuts.at(-1);
  // In a long message the question is often only a few words of it, so stretches of seven words are looked at too.
  const all7 = fixed.trim().split(/\s+/); const from = all7.lastIndexOf('but') + 1; const parts = all7.length > 9 ? all7.slice(from, Math.max(from + 1, all7.length - 6)).map((_, i) => all7.slice(from + i, from + i + 7).join(' ')) : []; const whole = words(fixed);
  const tries = [[text, 1], [fixed, 0.97], ...(cuts.length > 1 ? cuts.map((x) => [x, 0.92 - (x !== last ? 0.1 : 0)]) : []), ...parts.map((x) => [x, 0])];
  for (const [t, trust] of tries) {
    let m = words(t); if (m.length > 1) m = m.filter((w) => w !== 'HELLO'); if (!m.length) continue; if (m.includes('OFFTOPIC')) return []; const all = sum(m);
    for (const { n, w } of WAYS) { if (!w.length) continue; const shared = w.filter((x) => m.includes(x)); if (!shared.length) continue; const same = w.length === m.length && shared.length === w.length; const thin = shared.every((x) => THIN.has(x) || LIGHTLY.has(x)); const score = (thin && !same ? 0.7 : 1) * (sum(shared) / Math.sqrt(all * sum(w))) * (same ? Math.min(1, 0.8 + proof(shared) / 10) : Math.min(1, 0.55 + proof(shared) / 7)) * (trust || 0.84 - 0.05 * whole.filter((x) => seen.has(x) && !LIGHTLY.has(x) && !THIN.has(x) && !w.includes(x)).length); if (score > (best.get(n) || 0)) best.set(n, score); }
  }
  return [...best].map(([n, score]) => ({ note: n, score })).sort((a, b) => b.score - a.score).slice(0, most);
}
