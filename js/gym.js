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
  ...list('Core', 'body', 'Hanging leg raise, Sit-up, Ab wheel, Back extension'), ...list('Core', 'machine', 'Cable crunch'),
];
export const MUSCLES = ['Legs', 'Back', 'Chest', 'Shoulders', 'Arms', 'Core'];
export const KINDS = { barbell: 'Barbell', dumbbell: 'Dumbbell', machine: 'Machine or cable', body: 'Bodyweight' };

const plan = (ex, sets, min, max, rest) => ({ ex, sets, min, max, rest });
export const STARTERS = [
  { name: 'Full body A', color: 'red', items: [plan('back-squat', 3, 5, 5, 180), plan('bench-press', 3, 5, 5, 150), plan('barbell-row', 3, 6, 8, 120), plan('hanging-leg-raise', 3, 8, 12, 60)] },
  { name: 'Full body B', color: 'blue', items: [plan('deadlift', 2, 5, 5, 210), plan('overhead-press', 3, 5, 5, 150), plan('chin-up', 3, 5, 10, 120), plan('split-squat', 3, 8, 10, 90)] },
];
export const COLORS = ['red', 'blue', 'yellow', 'green', 'black'];

export const emptyState = () => ({ v: 1, routines: [], workouts: [], custom: [], weights: [], active: null, settings: { theme: 'auto', unit: 'kg', sound: true, bar: { kg: 20, lb: 45 } } });
export function migrate(s) { const e = emptyState(); s.settings = { ...e.settings, ...s.settings }; return s; }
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
  const items = a.items.map(({ ex, sets }) => ({ ex, sets: sets.filter((x) => x.done).map(({ kg, reps, warm, pr }) => ({ kg, reps, warm, done: true, ...(pr ? { pr } : {}) })) })).filter((it) => it.sets.length);
  if (!items.length) return null;
  const w = { id: a.id, name: a.name, routine: a.routine, start: a.start, end: now, items };
  s.workouts.push(w);
  s.workouts.sort((x, y) => x.start - y.start);
  return w;
}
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
export function toCsv(s) {
  const u = s.settings.unit;
  const q = (t) => (/[",\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t);
  const rows = [`date,workout,exercise,set,warm-up,weight (${u}),reps`];
  for (const w of s.workouts) for (const it of w.items) it.sets.forEach((x, i) => rows.push([toKey(new Date(w.start)), q(w.name), q(exercise(s, it.ex).name), i + 1, x.warm ? 'yes' : 'no', show(x.kg, u), x.reps].join(',')));
  return rows.join('\n');
}
