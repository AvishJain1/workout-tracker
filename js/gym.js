// Exercises, routines and workouts. Pure logic, no DOM.
import { uid, toKey, startOfWeek, addDays, todayKey } from './dates.js';
import { historyOf, advise, setCount, show, toKg, LB } from './lifts.js';

const list = (muscle, kind, names) => names.split(', ').map((name) => ({ id: name.toLowerCase().replace(/[^a-z]+/g, '-'), name, muscle, kind }));
export const EXERCISES = [
  ...list('Legs', 'barbell', 'Back squat, Front squat, Romanian deadlift, Barbell lunge, Hip thrust'),
  ...list('Legs', 'machine', 'Leg press, Leg curl, Leg extension, Calf raise'),
  ...list('Legs', 'dumbbell', 'Goblet squat, Split squat, Step-up'),
  ...list('Back', 'barbell', 'Deadlift, Barbell row, Power clean, Rack pull'),
  ...list('Back', 'machine', 'Lat pulldown, Cable row, Face pull'), ...list('Back', 'dumbbell', 'Dumbbell row'), ...list('Back', 'body', 'Pull-up, Chin-up, Inverted row'),
  ...list('Chest', 'barbell', 'Bench press, Incline bench press, Close-grip bench press'), ...list('Chest', 'dumbbell', 'Dumbbell bench press, Dumbbell fly'), ...list('Chest', 'machine', 'Cable fly, Chest press'), ...list('Chest', 'body', 'Push-up, Dip'),
  ...list('Shoulders', 'barbell', 'Overhead press, Push press'), ...list('Shoulders', 'dumbbell', 'Dumbbell shoulder press, Lateral raise, Rear delt fly'),
  ...list('Arms', 'barbell', 'Barbell curl, Skull crusher'), ...list('Arms', 'dumbbell', 'Dumbbell curl, Hammer curl'), ...list('Arms', 'machine', 'Triceps pushdown, Cable curl'),
  ...list('Core', 'body', 'Hanging leg raise, Sit-up, Ab wheel, Back extension'), ...list('Core', 'machine', 'Cable crunch, Pallof press'),
  ...list('Legs', 'dumbbell', 'Dumbbell Romanian deadlift, Dumbbell lunge, Dumbbell hip thrust, Dumbbell calf raise'), ...list('Legs', 'body', 'Bodyweight squat, Reverse lunge, Glute bridge, Single-leg glute bridge, Single-leg Romanian deadlift, Standing calf raise, Squat jump, Skater jump'),
  ...list('Back', 'machine', 'Assisted pull-up, Chest-supported row'), ...list('Back', 'body', 'Superman pull, Reverse snow angel'), ...list('Chest', 'dumbbell', 'Incline dumbbell press, Dumbbell floor press'), ...list('Chest', 'body', 'Incline push-up'),
  ...list('Shoulders', 'barbell', 'Landmine press'), ...list('Shoulders', 'body', 'Pike push-up'), ...list('Arms', 'dumbbell', 'Overhead triceps extension'), ...list('Arms', 'body', 'Close-grip push-up'), ...list('Core', 'body', 'Dead bug, Bird dog, Side plank lift'),
];
export const MUSCLES = ['Legs', 'Back', 'Chest', 'Shoulders', 'Arms', 'Core'];
export const KINDS = { barbell: 'Barbell', dumbbell: 'Dumbbell', machine: 'Machine or cable', body: 'Bodyweight' };

const plan = (ex, sets, min, max, rest) => ({ ex, sets, min, max, rest });
export const STARTERS = [
  { name: 'Full body A', color: 'red', items: [plan('back-squat', 3, 5, 5, 180), plan('bench-press', 3, 5, 5, 150), plan('barbell-row', 3, 6, 8, 120), plan('hanging-leg-raise', 3, 8, 12, 60)] },
  { name: 'Full body B', color: 'blue', items: [plan('deadlift', 2, 5, 5, 210), plan('overhead-press', 3, 5, 5, 150), plan('chin-up', 3, 5, 10, 120), plan('split-squat', 3, 8, 10, 90)] },
];
export const COLORS = ['red', 'blue', 'yellow', 'green', 'black'];

export const emptyState = () => ({ v: 1, routines: [], workouts: [], custom: [], weights: [], measures: [], active: null, coach: null, settings: { theme: 'auto', unit: 'kg', sound: true, bar: { kg: 20, lb: 45 } } });
export function migrate(s) { const e = emptyState(); s.settings = { ...e.settings, ...s.settings }; s.measures ||= []; s.coach ||= null; return s; }
export const makeRoutine = (r) => ({ id: uid(), name: '', color: 'red', items: [], ...r });
export const exercise = (s, id) => EXERCISES.find((e) => e.id === id) || s.custom.find((e) => e.id === id) || { id, name: 'Deleted exercise', muscle: 'Core', kind: 'machine' };

/** Smallest sensible jump in weight, in kg. */
export const stepFor = (kind, unit) => (unit === 'lb' ? 5 * LB : kind === 'dumbbell' ? 2 : 2.5);

/** An exercise ready to log: planned sets, filled in with the advised weight and last time's reps. */
export function makeItem(s, p) {
  const h = historyOf(s.workouts, p.ex);
  const tip = advise(h, p, stepFor(exercise(s, p.ex).kind, s.settings.unit));
  const kg = tip ? toKg(show(tip.kg, s.settings.unit), s.settings.unit) : 0;
  return { ex: p.ex, plan: { sets: p.sets, min: p.min, max: p.max, rest: p.rest }, why: tip?.why || null, sets: Array.from({ length: p.sets }, () => ({ kg, reps: 0, done: false, warm: false })) };
}
export function startWorkout(s, routine, now = Date.now()) {
  s.active = { id: uid(), name: routine?.name || 'Open workout', routine: routine?.id || null, start: now, items: (routine?.items || []).map((p) => makeItem(s, p)) };
}
/** Keep only what was done. Returns the saved workout, or null if nothing was. */
export function finishWorkout(s, now = Date.now()) {
  const a = s.active;
  s.active = null;
  if (!a) return null;
  const items = a.items.map(({ ex, sets, plan: p }) => ({ ex, ...(p?.rpe ? { rpe: p.rpe, min: p.min, max: p.max, want: p.sets, ...(p.easy ? { easy: true } : {}) } : {}), sets: sets.filter((x) => x.done).map(({ kg, reps, warm, pr }) => ({ kg, reps, warm, done: true, ...(pr ? { pr } : {}) })) })).filter((it) => it.sets.length);
  if (!items.length) return null;
  const w = { id: a.id, name: a.name, routine: a.routine, start: a.start, end: now, ...(a.day ? { day: a.day } : {}), items };
  s.workouts.push(w);
  s.workouts.sort((x, y) => x.start - y.start);
  return w;
}
/** Twelve weeks of made-up training, so the charts have something to show. Everything added is marked `sample`. */
export function addExample(s, now = Date.now()) {
  const D = 864e5; const base = { 'back-squat': 60, 'bench-press': 45, 'barbell-row': 40, 'hanging-leg-raise': 0, deadlift: 80, 'overhead-press': 30, 'chin-up': 0, 'split-squat': 12 }; const add = []; let n = 0;
  const load = (ex, up) => { if (!base[ex]) return 0; const kg = base[ex] + (ex === 'split-squat' ? Math.floor(up / 5) * 2 : ex === 'overhead-press' || ex === 'bench-press' ? Math.floor(up / 5) * 2.5 : up); return s.settings.unit === 'lb' ? toKg(Math.round(show(kg, 'lb') / 5) * 5, 'lb') : kg; };
  for (let d = 82; d >= 2; d -= n % 3 === 2 ? 3 : 2) {
    n += 1; if (n % 11 === 8) continue;
    const plan = STARTERS[n % 2]; const mine = s.routines.find((r) => r.name === plan.name); const start = new Date(now - d * D).setHours(18, 5, 0, 0); const up = Math.floor(n / 4) * 2.5;
    add.push({ id: uid(), sample: true, name: plan.name, routine: mine?.id || null, start, end: start + (48 + ((n * 7) % 19)) * 6e4, items: plan.items.map((p) => ({ ex: p.ex, sets: Array.from({ length: p.sets }, (_, k) => ({ kg: load(p.ex, up), reps: Math.max(1, p.max - (n % 5 === 3 && k === p.sets - 1 ? 1 : 0)), warm: false, done: true, ...(k === 0 && up > 0 && n % 4 < 2 && ['back-squat', 'deadlift'].includes(p.ex) ? { pr: 'heaviest' } : {}) })) })) });
  }
  s.workouts = [...s.workouts, ...add].sort((a, b) => a.start - b.start); const day = (d) => toKey(new Date(now - d * D));
  [70, 56, 42, 28, 14, 1].forEach((d, i) => { if (!s.weights.some((x) => x.day === day(d))) s.weights.push({ day: day(d), kg: 74 + i * 0.3 + (i % 2) * 0.4, sample: true }); });
  [70, 40, 5].forEach((d, i) => { for (const [part, cm] of [['waist', 88 - i], ['chest', 101 + i * 0.6], ['arm', 35 + i * 0.4]]) if (!s.measures.some((x) => x.day === day(d) && x.part === part)) s.measures.push({ day: day(d), part, cm, sample: true }); });
}
export const hasExample = (s) => [s.workouts, s.weights, s.measures].some((l) => l.some((x) => x.sample));
export function dropExample(s) { for (const k of ['workouts', 'weights', 'measures']) s[k] = s[k].filter((x) => !x.sample); }
/** The routine to do next: the one after the last one done, going round. */
export function nextRoutine(s) {
  if (!s.routines.length) return null;
  const last = [...s.workouts].reverse().find((w) => s.routines.some((r) => r.id === w.routine));
  return last ? s.routines[(s.routines.findIndex((r) => r.id === last.routine) + 1) % s.routines.length] : s.routines[0];
}
export function weeksInRow(workouts, today = todayKey()) {
  const weeks = new Set(workouts.map((w) => startOfWeek(toKey(new Date(w.start)))));
  let k = startOfWeek(today);
  if (!weeks.has(k)) k = addDays(k, -7);
  let n = 0;
  while (weeks.has(k)) { n += 1; k = addDays(k, -7); }
  return n;
}
export function perWeek(workouts, n = 12, today = todayKey()) {
  const first = addDays(startOfWeek(today), -7 * (n - 1));
  return Array.from({ length: n }, (_, i) => { const week = addDays(first, i * 7); return { week, n: workouts.filter((w) => startOfWeek(toKey(new Date(w.start))) === week).length }; });
}
/** Working sets per muscle since a time. */
export function muscleSets(s, since) {
  const out = Object.fromEntries(MUSCLES.map((m) => [m, 0]));
  for (const w of s.workouts) if (w.start >= since) for (const it of w.items) out[exercise(s, it.ex).muscle] += setCount({ items: [it] });
  return out;
}
/* ---------- Body measurements, stored in centimetres ---------- */
export const PARTS = { waist: 'Waist', chest: 'Chest', shoulders: 'Shoulders', arm: 'Upper arm', hips: 'Hips', thigh: 'Thigh', calf: 'Calf', neck: 'Neck' };
export const lengthUnit = (unit) => (unit === 'lb' ? 'in' : 'cm');
export const showLength = (cm, unit) => Number((unit === 'lb' ? cm / 2.54 : cm).toFixed(1));
/** Save a day's measurements, replacing any already there for the same day and part. */
export function addMeasures(s, day, values) {
  for (const [part, cm] of Object.entries(values)) if (PARTS[part] && cm > 0) { s.measures = s.measures.filter((m) => m.day !== day || m.part !== part); s.measures.push({ day, part, cm }); }
}
/** Each part with its readings in date order, the latest, and the change since the first. */
export function measureTrends(s) {
  return Object.keys(PARTS).map((part) => { const list = s.measures.filter((m) => m.part === part).sort((a, b) => (a.day < b.day ? -1 : 1)); return { part, list, last: list.at(-1), change: list.length > 1 ? list.at(-1).cm - list[0].cm : null }; }).filter((x) => x.last);
}
export function toCsv(s) {
  const u = s.settings.unit;
  const q = (t) => (/[",\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t);
  const rows = [`date,workout,exercise,set,warm-up,weight (${u}),reps`];
  for (const w of s.workouts) for (const it of w.items) it.sets.forEach((x, i) => rows.push([toKey(new Date(w.start)), q(w.name), q(exercise(s, it.ex).name), i + 1, x.warm ? 'yes' : 'no', show(x.kg, u), x.reps].join(',')));
  return rows.join('\n');
}
