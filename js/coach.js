// The coach: builds a weekly plan from a profile and a goal, sets the weights, and changes the plan when told how it went.
// Pure logic, no DOM. Functions that take the state change it and return sentences saying what they did.
import { uid, toKey, todayKey, startOfWeek, addDays, diffDays } from './dates.js';
import { exercise, stepFor } from './gym.js';
import { MAIN, checkGoal, growing, AREAS, SHAPES } from './body.js';

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const weekdayOf = (key) => diffDays(key, startOfWeek(key));

/* Every movement, best choice first: [exercise, level it suits (0 new, 1 some, 2 experienced), joints it loads]. */
const J = (t) => (t ? t.split(' ') : []);
const opt = (rows) => rows.map(([ex, level, joints]) => ({ ex, level, joints: J(joints) }));
export const SLOTS = {
  squat: { why: 'Works more of your legs at once than anything else.', opts: opt([['back-squat', 0, 'knee back hip shoulder'], ['front-squat', 1, 'knee wrist back hip'], ['leg-press', 0, 'knee hip'], ['goblet-squat', 0, 'knee hip elbow'], ['bodyweight-squat', 0, 'knee hip'], ['hip-thrust', 0, 'hip'], ['dumbbell-hip-thrust', 0, 'hip'], ['glute-bridge', 0, ''], ['leg-curl', 0, '']]) },
  hinge: { why: 'Trains the back of your legs and your back together.', opts: opt([['deadlift', 0, 'back hip wrist'], ['romanian-deadlift', 0, 'back hip wrist'], ['dumbbell-romanian-deadlift', 0, 'back hip'], ['hip-thrust', 0, 'hip'], ['single-leg-romanian-deadlift', 0, 'hip ankle'], ['dumbbell-hip-thrust', 0, 'hip'], ['single-leg-glute-bridge', 0, ''], ['leg-curl', 0, '']]) },
  hinge2: { why: 'A second, lighter go at the back of your legs.', opts: opt([['romanian-deadlift', 0, 'back hip wrist'], ['hip-thrust', 0, 'hip'], ['dumbbell-romanian-deadlift', 0, 'back hip'], ['dumbbell-hip-thrust', 0, 'hip'], ['single-leg-romanian-deadlift', 0, 'hip ankle'], ['single-leg-glute-bridge', 0, ''], ['leg-curl', 0, '']]) },
  single: { why: 'One leg at a time evens out your sides and trains balance.', opts: opt([['split-squat', 0, 'knee hip'], ['step-up', 0, 'knee hip'], ['dumbbell-lunge', 0, 'knee hip ankle'], ['reverse-lunge', 0, 'knee hip'], ['single-leg-glute-bridge', 0, '']]) },
  push: { why: 'The main press for chest, shoulders and triceps.', opts: opt([['bench-press', 0, 'shoulder elbow wrist'], ['incline-bench-press', 1, 'shoulder elbow wrist'], ['dumbbell-bench-press', 0, 'shoulder elbow'], ['incline-dumbbell-press', 0, 'shoulder elbow'], ['push-up', 0, 'shoulder wrist elbow'], ['incline-push-up', 0, 'shoulder wrist'], ['dumbbell-floor-press', 0, 'elbow'], ['cable-fly', 0, 'shoulder']]) },
  vpush: { why: 'Pressing overhead builds shoulders the bench press misses.', opts: opt([['overhead-press', 0, 'shoulder back wrist elbow neck'], ['dumbbell-shoulder-press', 0, 'shoulder elbow neck'], ['landmine-press', 0, 'elbow shoulder'], ['pike-push-up', 1, 'shoulder wrist neck'], ['push-up', 0, 'shoulder wrist elbow'], ['dumbbell-floor-press', 0, 'elbow']]) },
  row: { why: 'Balances the pressing and keeps your shoulders happy.', opts: opt([['barbell-row', 0, 'back elbow wrist'], ['chest-supported-row', 0, 'elbow'], ['cable-row', 0, 'elbow'], ['dumbbell-row', 0, 'elbow'], ['inverted-row', 0, 'elbow wrist'], ['superman-pull', 0, 'back'], ['reverse-snow-angel', 0, '']]) },
  vpull: { why: 'Pulling from above builds your back and your grip.', opts: opt([['pull-up', 1, 'shoulder elbow'], ['chin-up', 1, 'shoulder elbow wrist'], ['lat-pulldown', 0, 'elbow shoulder'], ['assisted-pull-up', 0, 'shoulder elbow'], ['inverted-row', 0, 'elbow wrist'], ['dumbbell-row', 0, 'elbow'], ['superman-pull', 0, 'back'], ['reverse-snow-angel', 0, '']]) },
  power: { why: 'Moving fast while you\'re fresh trains speed.', opts: opt([['power-clean', 2, 'back wrist knee hip shoulder'], ['squat-jump', 0, 'knee ankle hip'], ['push-press', 1, 'shoulder wrist back knee neck'], ['skater-jump', 0, 'knee ankle hip']]) },
  quad: { why: 'Extra work for the front of your thighs.', opts: opt([['leg-extension', 0, 'knee'], ['goblet-squat', 0, 'knee hip elbow'], ['step-up', 0, 'knee hip'], ['reverse-lunge', 0, 'knee hip']]) },
  ham: { why: 'Hamstrings need bending at the knee as well as the hip.', opts: opt([['leg-curl', 0, ''], ['dumbbell-romanian-deadlift', 0, 'back hip'], ['single-leg-glute-bridge', 0, '']]) },
  calf: { why: 'Calves get little from squats, so they get their own set.', opts: opt([['calf-raise', 0, 'ankle'], ['dumbbell-calf-raise', 0, 'ankle'], ['standing-calf-raise', 0, 'ankle']]) },
  side: { why: 'Makes your shoulders broader without more pressing.', opts: opt([['lateral-raise', 0, 'shoulder'], ['rear-delt-fly', 0, 'shoulder']]) },
  rear: { why: 'Works the back of the shoulder, which pressing neglects.', opts: opt([['face-pull', 0, ''], ['rear-delt-fly', 0, 'shoulder'], ['reverse-snow-angel', 0, '']]) },
  biceps: { why: 'Direct arm work, after the pulling is done.', opts: opt([['dumbbell-curl', 0, 'elbow'], ['barbell-curl', 0, 'elbow wrist'], ['hammer-curl', 0, 'elbow'], ['cable-curl', 0, 'elbow'], ['chin-up', 1, 'shoulder elbow wrist']]) },
  triceps: { why: 'Finishes off what the presses started.', opts: opt([['triceps-pushdown', 0, 'elbow'], ['overhead-triceps-extension', 0, 'elbow shoulder'], ['close-grip-push-up', 0, 'elbow wrist shoulder']]) },
  chest: { why: 'More for your chest without more heavy pressing.', opts: opt([['cable-fly', 0, 'shoulder'], ['dumbbell-fly', 0, 'shoulder'], ['push-up', 0, 'shoulder wrist elbow']]) },
  core: { why: 'A strong middle helps you brace for every other lift.', opts: opt([['hanging-leg-raise', 1, 'shoulder hip'], ['pallof-press', 0, ''], ['cable-crunch', 0, 'neck back'], ['dead-bug', 0, ''], ['side-plank-lift', 0, 'shoulder'], ['bird-dog', 0, 'wrist']]) },
};
const EXTRA = { legs: 'quad', back: 'row', chest: 'chest', shoulders: 'side', arms: 'biceps', core: 'core', biceps: 'biceps', triceps: 'triceps', calves: 'calf', glutes: 'hinge2', hamstrings: 'ham' };
export const EACH = new Set(['split-squat', 'step-up', 'dumbbell-lunge', 'reverse-lunge', 'single-leg-glute-bridge', 'single-leg-romanian-deadlift', 'dumbbell-row', 'side-plank-lift', 'dead-bug', 'bird-dog', 'pallof-press', 'landmine-press', 'skater-jump']);

const T = {
  A: ['Full body A', 'red', ['squat', 'push', 'row', 'ham', 'core']], B: ['Full body B', 'blue', ['hinge', 'vpush', 'vpull', 'single', 'core']], C: ['Full body C', 'yellow', ['squat', 'push', 'vpull', 'hinge2', 'side', 'biceps']],
  U1: ['Upper A', 'blue', ['push', 'row', 'vpush', 'vpull', 'triceps', 'biceps']], U2: ['Upper B', 'green', ['vpush', 'vpull', 'push', 'row', 'side', 'rear']], L1: ['Lower A', 'red', ['squat', 'hinge2', 'single', 'calf', 'core']], L2: ['Lower B', 'yellow', ['hinge', 'squat', 'ham', 'quad', 'core']],
  P1: ['Push', 'red', ['push', 'vpush', 'chest', 'side', 'triceps']], Q1: ['Pull', 'blue', ['vpull', 'row', 'rear', 'biceps', 'core']], G1: ['Legs', 'yellow', ['squat', 'hinge2', 'single', 'ham', 'calf']],
  P2: ['Push 2', 'red', ['vpush', 'push', 'chest', 'side', 'triceps']], Q2: ['Pull 2', 'blue', ['row', 'vpull', 'rear', 'biceps', 'core']], G2: ['Legs 2', 'yellow', ['hinge', 'squat', 'quad', 'calf', 'core']],
};
const SPLITS = {
  1: [['A'], [2], 'One day a week, so it covers the whole body.'], 2: [['A', 'B'], [0, 3], 'Two days, so each one trains the whole body.'], 3: [['A', 'B', 'C'], [0, 2, 4], 'Three full-body days train every muscle three times, with a day off between.'],
  4: [['U1', 'L1', 'U2', 'L2'], [0, 1, 3, 4], 'Four days split into upper and lower body, so each half gets two days and a rest.'], 5: [['U1', 'L1', 'P2', 'Q2', 'G2'], [0, 1, 3, 4, 5], 'Five days: upper and lower to start, then push, pull and legs, so nothing is trained two days running.'],
  6: [['P1', 'Q1', 'G1', 'P2', 'Q2', 'G2'], [0, 1, 2, 3, 4, 5], 'Six days of push, pull and legs, twice round, with one day fully off.'],
};
const MAINS = new Set(['squat', 'hinge', 'push', 'vpush', 'row', 'vpull', 'hinge2', 'single']);
/* [sets, fewest reps, most reps, rest in seconds, effort out of 10] for the first lifts, the other big ones and the small ones. */
const SCHEMES = {
  muscle: { main: [3, 6, 8, 150, 8], second: [3, 8, 10, 120, 8], small: [3, 10, 12, 75, 8.5], why: 'Sets of 6 to 12 close to your limit are the most practical way to add muscle.' },
  strength: { main: [4, 3, 5, 210, 8], second: [3, 5, 8, 150, 8], small: [3, 8, 12, 75, 8], why: 'Heavy sets of 3 to 5 with long rests teach you to use the strength you have, and add more.' },
  lean: { main: [3, 6, 8, 120, 8], second: [3, 8, 10, 90, 7.5], small: [2, 10, 12, 60, 8], why: 'The weights stay fairly heavy, because that\'s what tells your body to keep its muscle while you lose fat.' },
  athletic: { main: [3, 4, 6, 180, 8], second: [3, 6, 8, 120, 7.5], small: [2, 8, 12, 60, 8], power: [4, 3, 3, 120, 6], why: 'Fast work first, then strength, then single-leg and core work.' },
  health: { main: [3, 8, 10, 120, 7], second: [2, 8, 10, 90, 7], small: [2, 10, 12, 60, 7], why: 'Moderate sets with a few reps to spare: most of the benefit, and easy to recover from.' },
};
export const WEEKS = [{ name: 'Settle in', rpe: -1, line: 'Leave three or so reps in the tank.' }, { name: 'Build', rpe: -0.5, line: 'A little more than last week: weight where you got every rep, more reps where you didn\'t.' }, { name: 'Push', rpe: 0, line: 'The hardest week of the four.' }, { name: 'Ease off', rpe: -2, line: 'Lighter, with fewer sets, so the last three weeks can sink in.' }];
export const weekAt = (plan) => WEEKS[(plan.week - 1) % 4];
const LEVEL = { new: 0, some: 1, experienced: 2 };

/* ---------- Choosing exercises ---------- */
const needsBar = new Set(['pull-up', 'chin-up', 'inverted-row', 'hanging-leg-raise', 'dip']);
export function canDo(p, ex, kind, kit = p.kit) { if (needsBar.has(ex) && kit !== 'gym' && !p.bar) return false; return kit === 'gym' || kind === 'body' || (kit === 'dumbbells' && kind === 'dumbbell'); }
/** The best exercises for a movement, given equipment, experience and anything that hurts. */
export function choices(s, slot, { kit, not = [], light = true } = {}) {
  const c = s.coach; const p = c.profile; const lvl = LEVEL[p.level]; const avoid = [...(c.avoid || []), ...not]; const main = Object.values(MAIN).map((m) => m[0]);
  const ok = SLOTS[slot].opts.filter((o) => { const kind = exercise(s, o.ex).kind; if (!canDo(p, o.ex, kind, kit) || avoid.includes(o.ex) || o.joints.some((j) => p.limits.includes(j))) return false;
    if (['pull-up', 'chin-up'].includes(o.ex)) return p.pullups >= 4 || (p.pullups == null && lvl > 0 && kit !== 'gym' && p.kit !== 'gym');
    // A bar that's already too heavy to learn with isn't much use. Dumbbells start lighter.
    if (light && kind === 'barbell' && main.includes(o.ex)) { const m = maxOf(s, o.ex); if (m && m.kg * 0.7 < s.settings.bar.kg) return false; }
    return o.level <= lvl; });
  const want = c.goal.target.type === 'lift' && MAIN[c.goal.target.lift]?.[0]; if (want) ok.sort((a, b) => (b.ex === want) - (a.ex === want)); return ok;
}

/* ---------- Estimated maxes ---------- */
/* Rough shares of a main lift's max, for a first guess at related lifts. Dumbbells are per hand. */
const SHARE = { 'front-squat': ['squat', 0.8], 'romanian-deadlift': ['deadlift', 0.7], 'hip-thrust': ['deadlift', 0.8], 'incline-bench-press': ['bench', 0.8], 'close-grip-bench-press': ['bench', 0.88], 'barbell-row': ['bench', 0.75], 'power-clean': ['deadlift', 0.5], 'push-press': ['press', 1.15], 'landmine-press': ['press', 0.6], 'leg-press': ['squat', 1.2], 'goblet-squat': ['squat', 0.35], 'split-squat': ['squat', 0.18], 'step-up': ['squat', 0.18], 'dumbbell-lunge': ['squat', 0.18], 'dumbbell-romanian-deadlift': ['deadlift', 0.27], 'dumbbell-hip-thrust': ['deadlift', 0.3], 'dumbbell-bench-press': ['bench', 0.36], 'incline-dumbbell-press': ['bench', 0.3], 'dumbbell-floor-press': ['bench', 0.34], 'dumbbell-shoulder-press': ['press', 0.38], 'dumbbell-row': ['bench', 0.36] };
const spare = (it, w) => (it.rpe ? Math.max(0, 10 - it.rpe + ({ easy: 1.5, hard: -1 }[w.felt] || 0)) : 0);
const timesOf = (s, ex) => s.workouts.filter((w) => w.items.some((it) => it.ex === ex)).map((w) => { const it = w.items.find((x) => x.ex === ex); return { ...it, time: w.start, felt: w.felt, sets: it.sets.filter((x) => x.done && !x.warm && x.reps > 0), left: spare(it, w) }; }).filter((x) => x.sets.length);
/** The best estimate from a session: Epley, counting the reps the plan told you to keep in reserve. */
const estOf = (x) => Math.max(0, ...x.sets.filter((y) => y.kg > 0 && y.reps <= 12).map((y) => { const n = Math.min(15, y.reps + x.left); return n <= 1 ? y.kg : y.kg * (1 + n / 30); }));
/** What you could lift once: from what you've done lately, or what you told the coach, or a careful guess from a related lift. */
export function maxOf(s, ex) {
  const done = timesOf(s, ex).slice(-3); const est = Math.max(0, ...done.map(estOf)); if (est) return { kg: est, from: 'lifts' };
  const p = s.coach?.profile; const main = Object.entries(MAIN).find(([, m]) => m[0] === ex)?.[0]; if (main && p?.max[main]) return { kg: p.max[main], from: 'you' };
  const [of, k] = SHARE[ex] || []; if (of) { const m = maxOf(s, MAIN[of][0]); if (m && m.from !== 'guess') return { kg: m.kg * k * 0.9, from: 'guess', of: MAIN[of][1] }; } return null;
}
export const mainMaxes = (s) => Object.fromEntries(Object.entries(MAIN).filter(([k]) => k !== 'pull').map(([k, [ex]]) => [k, maxOf(s, ex)?.kg || null]));

/** The weight for the next session of an exercise, and why. */
export function loadFor(s, item, { rpe = item.rpe, easy = false, today = todayKey() } = {}) {
  const e = exercise(s, item.ex); if (e.kind === 'body') return { kg: 0, why: 'body' }; const step = stepFor(e.kind, s.settings.unit); const down = (kg) => Math.floor(kg / step + 1e-6) * step; const least = e.kind === 'barbell' ? s.settings.bar.kg : step;
  const m = maxOf(s, item.ex); const all = timesOf(s, item.ex); const last = all.filter((x) => !x.easy).at(-1); const goal = m ? down((m.kg * (item.load || 1)) / (1 + (item.max + 10 - rpe) / 30)) : 0;
  if (!last) return m ? { kg: Math.max(least, goal), why: m.from, max: m.kg, of: m.of } : { kg: 0, why: 'find' };
  const top = Math.max(...last.sets.map((x) => x.kg)); if (!top) return { kg: 0, why: 'find' }; const tops = last.sets.filter((x) => x.kg === top); const away = diffDays(today, toKey(new Date(last.time)));
  const min = Math.max(least, step); if (away > 21) return { kg: Math.max(min, down(Math.min(top, goal || top) * 0.9)), why: 'away', max: m?.kg };
  if (easy) return { kg: Math.max(min, down(Math.min(goal || top, top * 0.9))), why: 'easy', max: m?.kg };
  if (item.load && item.load < 1) return { kg: Math.max(min, down(top * item.load)), why: 'asked-less', max: m?.kg };
  if (last.min !== item.min || last.max !== item.max) return { kg: Math.max(min, goal || top), why: 'reps', max: m?.kg };
  const missed = tops.some((x) => x.reps < item.min); const full = tops.every((x) => x.reps >= item.max) && last.sets.length >= Math.min(item.sets, last.want || item.sets);
  if (missed || (last.felt === 'hard' && !full)) return { kg: Math.max(min, missed ? Math.min(top - step, down(top * 0.95)) : top), why: missed ? 'missed' : 'hard', max: m?.kg };
  if (last.felt === 'hard') return { kg: top, why: 'hard', max: m?.kg };
  if (full || last.felt === 'easy') { const cap = Math.max(top + step, down(top * (last.felt === 'easy' ? 1.1 : 1.05))); return { kg: Math.min(cap, Math.max(top + step, goal)), why: last.felt === 'easy' ? 'easy-last' : 'up', max: m?.kg }; }
  return { kg: top, why: 'same', max: m?.kg };
}
/** That reason in words. */
export function loadText(l, item, fmt) {
  const left = Math.round(10 - item.rpe); const spareText = left > 0 ? `leaving ${left} ${left === 1 ? 'rep' : 'reps'} spare` : 'close to your limit';
  return { body: `Stop each set with ${left < 1 ? 'nothing' : left} to spare.`, find: `Start light and add weight until ${item.max} reps leaves about ${left}. That sets your number.`, lifts: `From your lifts: a max of about ${fmt(l.max)}, ${spareText}.`, you: `From your max of ${fmt(l.max)}, ${spareText}.`, guess: `A careful guess from your ${l.of?.toLowerCase()}. Change it if it feels wrong.`, away: 'It\'s been a while, so start a little lighter.', easy: 'Lighter on purpose this time.', 'asked-less': 'Lighter, as you asked.', reps: `New rep range, worked out from a max of about ${fmt(l.max || 0)}.`, missed: 'You missed reps last time, so it comes down a little.', hard: 'Last time was hard, so the weight stays put.', 'easy-last': 'Last time felt easy, so it goes up a bit more.', up: 'All reps done last time, so the weight goes up.', same: 'Same weight. Add a rep where you can.' }[l.why];
}

/* ---------- Time ---------- */
export const minutesOf = (items) => Math.round(5 + items.reduce((n, x) => n + 1 + (x.sets * ((x.role === 'small' ? 35 : 45) * (EACH.has(x.ex) ? 1.6 : 1) + x.rest) - x.rest) / 60, 0));
/** Makes a session fit: small exercises go first, then spare sets, then some of the rest. The first lift is kept to the end. */
export function fit(items, minutes) {
  const l = items.map((x) => ({ ...x })); const least = Math.min(3, l.length); let guard = 80;
  while (minutesOf(l) > minutes && guard--) {
    const small = l.findLastIndex((x) => x.role === 'small'); if (small >= 0 && l.length > least) { l.splice(small, 1); continue; }
    const big = l.reduce((a, x, i) => (x.sets > (i ? 2 : 3) && (a < 0 || x.sets >= l[a].sets) ? i : a), -1); if (big >= 0) { l[big].sets -= 1; continue; }
    const rest = l.reduce((a, x, i) => (x.rest > (x.role === 'small' ? 45 : i ? 60 : 90) && (a < 0 || x.rest >= l[a].rest) ? i : a), -1); if (rest >= 0) { l[rest].rest -= 15; continue; }
    if (l.length > 2) l.pop(); else if (l.length > 1 && minutes < 12) l.pop(); else break;
  }
  return l;
}

/* ---------- Building the plan ---------- */
function scheme(s, slot, n, ex) {
  const { profile: p, goal } = s.coach; const S = SCHEMES[goal.use || goal.shape]; const strong = (goal.use || goal.shape) === 'strength'; const role = slot === 'power' ? 'power' : n < 2 && MAINS.has(slot) && (!strong || n === 0 || Object.values(MAIN).some((m) => m[0] === ex)) ? 'main' : MAINS.has(slot) ? 'second' : 'small'; let [sets, min, max, rest, rpe] = S[role] || S.second; const kind = exercise(s, ex).kind; if (min < 6 && role !== 'power' && ['dumbbell', 'machine'].includes(kind)) { min = 6; max = Math.max(max, 8); }
  if (role === 'main' && p.level === 'experienced' && ['muscle', 'strength'].includes(goal.use || goal.shape)) sets += 1;
  if (p.level === 'new' || growing(p)) { sets = Math.min(sets, 3); rpe = Math.min(rpe, 7.5); if (role === 'main' && min < 5) { min = 5; max = Math.max(max, growing(p) && p.age < 16 ? 8 : 6); if (p.age < 16) min = 6; } }
  if (kind === 'body' && role !== 'power') { if (['pull-up', 'chin-up'].includes(ex)) { const top = p.pullups || 6; min = Math.max(2, Math.round(top * 0.5)); max = Math.max(min + 2, Math.round(top * 0.8)); } else { min = 8; max = 15; rest = Math.min(rest, 90); } }
  if (EACH.has(ex) && kind !== 'body') { min = Math.max(min, 6); max = Math.max(max, 8); }
  return { role, sets, min, max, rest, rpe };
}
export function makeItemFor(s, slot, n, used = {}, o = {}) {
  const l = choices(s, slot, o); if (!l.length) return null; const strong = (s.coach.goal.use || s.coach.goal.shape) === 'strength'; const want = s.coach.goal.target.type === 'lift' && MAIN[s.coach.goal.target.lift]?.[0];
  // A second turn at the same movement gets a different exercise, unless it's the lift you're training for.
  const pool = l.filter((x) => !(used.day || []).includes(x.ex)); if (!pool.length) return null; const k = used[slot] || 0; const other = pool[Math.min(k, pool.length - 1, 1)]; const body = (x) => exercise(s, x.ex).kind === 'body'; const pick = pool[0].ex === want || (strong && k === 0) || (body(other) && !body(pool[0])) ? pool[0] : other; used[slot] = k + 1; (used.day ||= []).push(pick.ex);
  return { ex: pick.ex, slot, ...scheme(s, slot, n, pick.ex), why: pick.ex === want ? 'It\'s the lift you\'re aiming at, so it comes up often.' : SLOTS[slot].why };
}
/** Writes a new plan into s.coach.plan. */
export function buildPlan(s, today = todayKey()) {
  const c = s.coach; const p = c.profile; const g = checkGoal(p, c.goal, { maxes: mainMaxes(s) }); c.goal.use = g.shape; const notes = []; let n = Math.min(6, Math.max(1, p.days));
  if (p.days > 6) notes.push('Seven days leaves no time to recover, so you get six and a day off.'); if (p.level === 'new' && n > 4) { n = 4; notes.push('New lifters grow just as fast on four days. Walk, swim or play something on the others.'); }
  const [keys, week, line] = SPLITS[n]; notes.unshift(line); notes.push(SCHEMES[g.shape].why); const used = {}; const missing = new Set();
  const want = c.goal.target.type === 'lift' ? { squat: 'squat', bench: 'push', deadlift: 'hinge', press: 'vpush', pull: 'vpull' }[c.goal.target.lift] : null; let times = 0;
  const days = keys.map((k, i) => {
    const [name, color, list] = T[k]; let slots = [...list]; if (g.shape === 'athletic' && list.some((x) => ['squat', 'hinge'].includes(x))) slots.unshift('power'); if (g.shape === 'strength' && slots.length > 5) slots = slots.slice(0, 5);
    if (want) { const at = slots.indexOf(want); if (at > 0) { slots.splice(at, 1); slots.unshift(want); } if (at >= 0) times += 1; }
    delete used.day; const seen = new Set(); let m = 0; const items = []; for (const x of slots) { if (seen.has(x)) continue; seen.add(x); const it = makeItemFor(s, x, m, used); if (it) { items.push(it); if (x !== 'power') m += 1; } else missing.add(x); }
    return { id: uid(), name, color, weekday: week[i], items: fit(items, p.minutes) };
  });
  // The lift being trained for comes up twice a week if there are two days to put it on.
  if (want && times < 2 && days.length > 1) { const d = days.find((x) => !x.items.some((it) => it.slot === want)); if (d) { const it = makeItemFor(s, want, 1, {}); if (it) { d.items.splice(Math.min(1, d.items.length), 0, { ...it, sets: Math.max(2, it.sets - 1) }); d.items = fit(d.items, p.minutes); } } }
  if (p.kit === 'body' && !p.bar) notes.push('Pulling is hard to train without weights or a bar. A doorway pull-up bar would add the most for the least money.'); if (p.limits.length) notes.push(`Nothing here loads your ${andList(p.limits.map((a) => AREAS[a].toLowerCase()))} heavily.`);
  if (p.age >= 60) notes.push('Keep the last few reps smooth, and take longer to warm up if you want to.'); if (growing(p)) notes.push('Learn each lift with an adult who knows it, and skip all-out single lifts for now.'); if (g.shape === 'lean') notes.push('Walking on the other days helps more than extra lifting.'); if (missing.size && p.limits.length) notes.push('Some movements are left out for now because every version would load what hurts.');
  const known = days.some((d) => d.items.some((it) => exercise(s, it.ex).kind !== 'body' && maxOf(s, it.ex))); c.plan = { id: uid(), made: today, week: 1, weekOf: startOfWeek(today), days, notes, test: !known && p.kit !== 'body', once: {} }; return c.plan;
}
export const andList = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`);

/* ---------- This week ---------- */
export const doneThisWeek = (s, d) => s.workouts.some((w) => w.day === d.id && toKey(new Date(w.start)) >= s.coach.plan.weekOf);
export const skipped = (s, d) => !!s.coach.plan.once[d.id]?.skip;
/** Moves on to the next week once the calendar does. A week with less than half its sessions done is repeated. */
export function rollWeek(s, today = todayKey()) {
  const plan = s.coach?.plan; const now = startOfWeek(today); if (!plan || plan.weekOf >= now) return null; const done = plan.days.filter((d) => doneThisWeek(s, d)).length; const gap = diffDays(now, plan.weekOf) / 7; plan.once = {}; plan.weekOf = now;
  if (gap >= 3) { plan.week = Math.floor((plan.week - 1) / 4) * 4 + 1; return 'Welcome back. The four weeks start again, a little lighter.'; } if (done >= Math.ceil(plan.days.length / 2)) { plan.week += 1; plan.test = false; return null; } return done ? 'Last week was a short one, so this week repeats it.' : null;
}
/** Where a session falls this week, counting a one-off move. */
export const dayOn = (s, d) => s.coach.plan.once[d.id]?.on ?? d.weekday;
/** The next session to do: today's, or the first one left this week, or next week's first. */
export function nextDay(s, today = todayKey()) { const plan = s.coach?.plan; if (!plan) return null; const at = (d) => dayOn(s, d); const left = [...plan.days].sort((a, b) => at(a) - at(b)).filter((d) => !doneThisWeek(s, d) && !skipped(s, d)); const wd = weekdayOf(today); return left.find((d) => at(d) === wd) || left.find((d) => at(d) > wd) || left[0] || null; }
/** One session as it should be done now: the week's effort, one-off changes, and weights. */
export function session(s, day, today = todayKey()) {
  const plan = s.coach.plan; const wk = weekAt(plan); const one = plan.once[day.id] || {}; const off = wk.rpe === -2; const easy = off || !!one.easier; let items = day.items.map((x) => ({ ...x }));
  if (one.kit) { const used = {}; items = items.map((x, i) => (canDo(s.coach.profile, x.ex, exercise(s, x.ex).kind, one.kit) ? x : (() => { const y = makeItemFor(s, x.slot, i, { day: used.day ||= [] }, { kit: one.kit }); return y && { ...y, sets: x.sets }; })())).filter(Boolean).filter((x, i, l) => l.findIndex((y) => y.ex === x.ex) === i); }
  items.forEach((x, i) => { x.rpe = Math.max(5, x.rpe + (x.role === 'power' ? 0 : wk.rpe)); if (off) x.sets = Math.max(2, Math.round(x.sets * 0.6)); if (one.easier) { x.sets = Math.max(Math.min(2, x.sets), x.sets - 1); x.rpe = Math.max(5, x.rpe - 1); } if (one.harder && !off) { if (i < 2) x.sets = Math.min(6, x.sets + 1); x.rpe = Math.min(growing(s.coach.profile) ? 8 : 9, x.rpe + 0.5); } });
  if (one.minutes) items = fit(items, one.minutes); return items.map((x) => ({ ...x, easy, load: x.load, now: loadFor(s, x, { rpe: x.rpe, easy, today }) }));
}
export function startPlanned(s, day, now = Date.now(), today = todayKey()) {
  s.active = { id: uid(), name: day.name, routine: null, day: day.id, start: now, items: session(s, day, today).map((x) => ({ ex: x.ex, slot: x.slot, plan: { sets: x.sets, min: x.min, max: x.max, rest: x.rest, rpe: x.rpe, ...(x.easy ? { easy: true } : {}) }, why: null, tip: x.now, sets: Array.from({ length: x.sets }, () => ({ kg: x.now.kg, reps: 0, done: false, warm: false })) })) };
}

/* ---------- Changing it ---------- */
/** An exercise's name inside a sentence. */
export const lower = (t) => t.toLowerCase().replace(/\b(romanian|pallof)\b/g, (w) => w[0].toUpperCase() + w.slice(1)); const name = (s, ex) => lower(exercise(s, ex).name); const jointsOf = (ex) => new Set(Object.values(SLOTS).flatMap((x) => x.opts.filter((o) => o.ex === ex).flatMap((o) => o.joints))); export const loads = (ex, area) => jointsOf(ex).has(area);
const slotOf = (ex) => Object.keys(SLOTS).find((k) => SLOTS[k].opts.some((o) => o.ex === ex));
/** Puts another exercise in place of one, everywhere or on one day. Returns the new one's id, or null if it had to go. */
export function swapOut(s, ex, { to = null, day = null } = {}) {
  let got; for (const d of s.coach.plan.days) { if (day && d.id !== day) continue; const i = d.items.findIndex((x) => x.ex === ex); if (i < 0) continue; const x = d.items[i]; const have = d.items.map((y) => y.ex); const pick = to && !have.includes(to) ? to : choices(s, x.slot, { not: have }).find((o) => !have.includes(o.ex))?.ex; if (!pick) { d.items.splice(i, 1); got ??= null; continue; } const { load, ...rest } = x; void load; d.items[i] = { ...rest, ex: pick, ...scheme(s, x.slot, i, pick), sets: x.sets }; got = pick; }
  const a = s.active; if (a?.day && (!day || a.day === day)) a.items.forEach((it) => { if (it.ex !== ex) return; if (it.sets.some((x) => x.done)) { it.sets = it.sets.filter((x) => x.done); return; } if (!got) { it.sets = []; return; } const item = s.coach.plan.days.flatMap((d) => d.items).find((x) => x.ex === got); it.ex = got; const l = item ? loadFor(s, item) : { kg: 0, why: 'find' }; it.tip = l; if (item) { it.plan = { ...it.plan, min: item.min, max: item.max }; } it.sets = it.sets.map((x) => ({ ...x, kg: l.kg, reps: 0 })); }); if (a?.day) a.items = a.items.filter((it) => it.sets.length); return got;
}
/** Something hurts. Take the load off it, everywhere, and say when to see someone. Never an invitation to push on. */
export function pain(s, area, ex = null, today = todayKey()) {
  const c = s.coach; const where = AREAS[area].toLowerCase(); c.pain ||= []; const before = c.pain.filter((x) => x.area === area && diffDays(today, x.day) <= 60 && x.day !== today); c.pain.push({ area, ex, day: today }); if (!c.profile.limits.includes(area)) c.profile.limits.push(area); const out = [];
  const hit = [...new Set(c.plan.days.flatMap((d) => d.items.map((x) => x.ex)))].filter((x) => x === ex || loads(x, area)); if (ex && !(c.avoid ||= []).includes(ex)) c.avoid.push(ex); for (const x of hit) { const to = swapOut(s, x); out.push(to ? `${exercise(s, x).name} is now ${name(s, to)}.` : `${exercise(s, x).name} is out for now.`); }
  const see = before.length ? `This is the ${before.length === 1 ? 'second' : 'third or later'} time your ${where} has hurt. See a doctor or physio before you load it again.` : `If your ${where} still hurts in a week or so, or it's sharp, swollen or numb, see a doctor or physio.`;
  return { changed: hit.length > 0, reply: `Stop anything that hurts your ${where}. Don't train through it. ${out.length ? out.join(' ') : `Nothing in your plan loads it heavily.`} ${see}` };
}
export function better(s, area) { const c = s.coach; const had = c.profile.limits.includes(area); c.profile.limits = c.profile.limits.filter((x) => x !== area); const from = (c.pain || []).filter((x) => x.area === area).map((x) => x.ex); c.avoid = (c.avoid || []).filter((x) => !from.includes(x)); return { changed: had, reply: had ? `Good to hear. Your ${AREAS[area].toLowerCase()} is off the list. The plan stays as it is until you press Make a new plan, and then the first weeks back should feel easy.` : `Good. Nothing was being left out for your ${AREAS[area].toLowerCase()}.` }; }

/** What to change after a session. how: 'easy' | 'right' | 'hard' | 'pain'. */
export function afterSession(s, id, how, { area = null, ex = null, today = todayKey() } = {}) {
  const w = s.workouts.find((x) => x.id === id); if (!w) return []; w.felt = how; const d = s.coach?.plan?.days.find((x) => x.id === w.day); if (how === 'pain') return area && s.coach?.plan ? [pain(s, area, ex, today).reply] : ['Rest whatever hurts, and see a doctor or physio if it goes on.']; if (!d) return []; const out = []; const prev = s.workouts.filter((x) => x.day === d.id && x.start < w.start && x.felt).at(-1); const twice = prev?.felt === how; const easy = w.items.some((x) => x.easy);
  if (easy && how !== 'hard') return ['That was a lighter session, so it doesn\'t change your weights.'];
  if (how === 'easy') { out.push('Weights go up by a bigger step next time.'); d.items.forEach((x) => { if (exercise(s, x.ex).kind === 'body' && x.role !== 'power' && x.max < 20) { x.min += 2; x.max += 2; } }); if (d.items.some((x) => exercise(s, x.ex).kind === 'body' && x.role !== 'power')) out.push('Bodyweight exercises go up by two reps.'); if (twice) { const l = d.items.filter((x) => x.role === 'main' && x.sets < 5); l.forEach((x) => { x.sets += 1; }); if (l.length) out.push(`That's twice running, so ${andList(l.map((x) => name(s, x.ex)))} ${l.length > 1 ? 'get' : 'gets'} an extra set.`); } }
  if (how === 'right') out.push('Good. The plan carries on as it is.');
  if (how === 'hard') { out.push('Weights stay where they are next time, and come down if you missed reps.'); d.items.forEach((x) => { if (x.role !== 'small') x.rest = Math.min(240, x.rest + 30); }); out.push('You get 30 seconds more rest on the big lifts.'); if (twice) { const l = d.items.filter((x) => x.sets > 2 && x.role !== 'small'); l.forEach((x) => { x.sets -= 1; }); if (l.length) out.push('That\'s twice running, so the big lifts lose a set each until it feels right.'); } }
  return out;
}

/** Everything a person or Claude can ask the coach to do. Returns { reply, changed }. */
export function act(s, a, today = todayKey()) {
  const c = s.coach; const plan = c.plan; const no = (reply) => ({ reply, changed: false }); const yes = (reply) => ({ reply, changed: true }); const day = typeof a.day === 'number' ? plan.days.find((d) => d.weekday === a.day) : a.day === 'next' || a.day === 'today' ? nextDay(s, today) : null; const wd = weekdayOf(today); const when = (d) => (dayOn(s, d) === wd ? 'today' : `on ${DAYS[dayOn(s, d)]}`); const noDay = () => no(`There's nothing planned on ${DAYS[a.day]}. Your days are ${andList(plan.days.map((d) => DAYS[d.weekday]))}.`); const has = a.ex && plan.days.some((d) => d.items.some((x) => x.ex === a.ex)); const once = (d, o) => { plan.once[d.id] = { ...plan.once[d.id], ...o }; }; const each = (fn) => plan.days.forEach((d) => d.items.forEach((x) => { if (!a.ex || x.ex === a.ex) fn(x); })); const missing = () => no(`${exercise(s, a.ex).name} isn't in your plan.`);
  switch (a.type) {
    case 'easier': case 'harder': { const less = a.type === 'easier';
      if (a.ex) { if (!has) return missing(); each((x) => { x.load = less ? 0.95 : 1; if (!less) { delete x.load; x.rpe = Math.min(growing(c.profile) ? 8 : 9, x.rpe + 0.5); } else x.rpe = Math.max(6, x.rpe - 0.5); }); return yes(`${exercise(s, a.ex).name} will be ${less ? 'about 5% lighter' : 'a little heavier'} from now on.`); }
      if (a.day === 'all' || (a.day == null && a.always)) { each((x) => { if (less) { if (x.sets > 2) x.sets -= 1; x.rpe = Math.max(6, x.rpe - 0.5); } else { if (x.role === 'main') x.sets = Math.min(5, x.sets + 1); x.rpe = Math.min(growing(c.profile) ? 8 : 9, x.rpe + 0.5); } }); return yes(less ? 'The whole plan is easier now: one set less on most lifts, and a little more in reserve.' : 'The whole plan is harder now: an extra set on the first lifts, and a little less in reserve.'); }
      const d = day || (a.day == null ? nextDay(s, today) : null); if (!d) return typeof a.day === 'number' ? noDay() : no('You\'re done for this week. Say "make the plan easier" to change every week.'); once(d, less ? { easier: true, harder: false } : { harder: true, easier: false }); return yes(less ? `${d.name} ${when(d)} is easier: one set less each, about 10% lighter. It's back to normal next week.` : `${d.name} ${when(d)} is harder: an extra set on the first two lifts. It's back to normal next week.`); }
    case 'time': { const m = Math.min(180, Math.max(10, a.minutes)); if (a.always) { c.profile.minutes = m; plan.days.forEach((d) => { d.items = fit(d.items, m); }); return yes(`Every session now fits in about ${m} minutes.${m < 30 ? ' Short ones still count.' : ''} To make them longer again, change your profile and make a new plan.`); } const d = day || nextDay(s, today); if (typeof a.day === 'number' && !day) return noDay(); if (!d) return no('You\'re done for this week.'); const was = session(s, d, today); once(d, { minutes: m }); const is = session(s, d, today); const gone = was.filter((x) => !is.some((y) => y.ex === x.ex)).map((x) => name(s, x.ex)); return yes(`${d.name} ${when(d)} is cut to about ${Math.min(m, minutesOf(is))} minutes. ${gone.length ? `It drops ${andList(gone)} and keeps the lifts that matter most.` : minutesOf(was) <= m ? 'It already fitted.' : 'Same exercises, fewer sets or shorter rests.'}`); }
    case 'pain': return pain(s, a.area, a.ex, today);
    case 'better': return better(s, a.area);
    case 'swap': { if (!has) return missing(); if (a.to) { const e = exercise(s, a.to); if (!canDo(c.profile, a.to, e.kind)) return no(`${e.name} needs equipment you don't have.`); const bad = c.profile.limits.find((l) => loads(a.to, l)); if (bad) return no(`${e.name} loads your ${AREAS[bad].toLowerCase()}, so it's not a good swap yet.`); } else (c.avoid ||= []).push(a.ex); const to = swapOut(s, a.ex, { to: a.to }); return yes(to ? `${exercise(s, a.ex).name} is now ${name(s, to)}, for the same muscles.` : `${exercise(s, a.ex).name} is out. Nothing else fits that spot with your equipment.`); }
    case 'rest': { if (a.ex && !has) return missing(); each((x) => { x.rest = Math.min(300, Math.max(45, x.rest + (a.more ? 30 : -30))); }); return yes(`Rests are 30 seconds ${a.more ? 'longer' : 'shorter'}${a.ex ? ` on ${name(s, a.ex)}` : ''}.${a.more ? '' : ' If reps start to drop, put them back.'}`); }
    case 'sets': { if (!has) return missing(); each((x) => { x.sets = Math.min(6, Math.max(1, x.sets + (a.more ? 1 : -1))); }); return yes(`${exercise(s, a.ex).name} has one set ${a.more ? 'more' : 'less'}.`); }
    case 'days': { const n = Math.min(6, Math.max(1, a.n)); c.profile.days = n; buildPlan(s, today); return yes(`New plan for ${plan.days.length === c.plan.days.length ? 'the same number of' : c.plan.days.length} ${c.plan.days.length === 1 ? 'day' : 'days'} a week: ${andList(c.plan.days.map((d) => DAYS[d.weekday]))}. Your weights carry over.${c.plan.days.length < n ? ' Four is plenty while you\'re new.' : ''}`); }
    case 'move': { const from = typeof a.from === 'number' ? plan.days.find((d) => d.weekday === a.from) : nextDay(s, today); if (!from) return no(typeof a.from === 'number' ? `There's nothing planned on ${DAYS[a.from]}.` : 'There\'s nothing left to move this week.'); const there = plan.days.find((d) => d.weekday === a.to); const old = from.weekday; if (there === from) return no(`${from.name} is already on ${DAYS[a.to]}.`); from.weekday = a.to; if (there) there.weekday = old; return yes(`${from.name} is on ${DAYS[a.to]} now${there ? `, and ${there.name} moves to ${DAYS[old]}` : ''}.`); }
    case 'skip': { const d = day || nextDay(s, today); if (!d) return typeof a.day === 'number' ? noDay() : no('There\'s nothing left this week.'); const free = [...Array(7).keys()].find((x) => x > Math.max(wd, d.weekday) && !plan.days.some((y) => y.weekday === x)); if (free != null) { once(d, { on: free }); return yes(`No problem. ${d.name} can wait until ${DAYS[free]} this week, or skip it. One missed session doesn't matter.`); } once(d, { skip: true }); return yes(`${d.name} is skipped this week. One missed session doesn't matter.`); }
    case 'kit': { if (a.week && !a.always) { const l = plan.days.filter((d) => !doneThisWeek(s, d)); l.forEach((d) => once(d, { kit: a.kit })); return l.length ? yes(`The rest of this week is ${{ gym: 'back in the gym', dumbbells: 'dumbbells only', body: 'bodyweight only' }[a.kit]}. Next week goes back to normal.`) : no('You\'re done for this week.'); } if (a.always) { c.profile.kit = a.kit; buildPlan(s, today); return yes(`New plan ${{ gym: 'for a full gym', dumbbells: 'using dumbbells only', body: 'with no equipment' }[a.kit]}. Tell me when that changes.`); } const d = day || nextDay(s, today); if (!d) return no('You\'re done for this week.'); once(d, { kit: a.kit }); return yes(`${d.name} ${when(d)} is now ${{ gym: 'back to gym lifts', dumbbells: 'dumbbells only', body: 'bodyweight only' }[a.kit]}: ${andList(session(s, d, today).map((x) => name(s, x.ex)))}.`); }
    case 'add': { const slot = EXTRA[a.muscle]; if (!slot) return no('Say which part: legs, back, chest, shoulders, arms or core.'); const l = [...plan.days].sort((x, y) => x.items.length - y.items.length).filter((d) => !d.items.some((x) => x.slot === slot)).slice(0, 2); const got = l.map((d) => { const it = makeItemFor(s, slot, 9, { day: d.items.map((x) => x.ex) }); if (it) d.items.push({ ...it, role: 'small' }); return it && { d, it }; }).filter(Boolean); return got.length ? yes(`Added ${andList(got.map(({ d, it }) => `${name(s, it.ex)} on ${DAYS[d.weekday]}`))}. That's about ${Math.max(1, Math.round(minutesOf([got[0].it]) - 5))} minutes more each time.`) : no('There\'s no room for more of that without repeating yourself.'); }
    case 'weigh': { s.weights = s.weights.filter((x) => x.day !== today); s.weights.push({ day: today, kg: a.kg }); c.profile.weight = a.kg; return yes('Saved your weight for today.'); }
    case 'ill': { const d = nextDay(s, today); return no(`Rest until you've felt normal for a day or so. ${d ? 'The plan will wait.' : ''} If you have a fever or a bad chest, don't train at all, and see a doctor if it isn't clearing.`.replace('  ', ' ')); }
    default: return no('');
  }
}
export const goalLine = (g) => SHAPES[g.use || g.shape].name;
