// Weights, plates, records and progression. Pure logic, no DOM. Everything is stored in kilograms.
export const LB = 0.45359237;
const round = (v, step) => Math.round(v / step) * step;
/** kg -> the number to show in the user's unit. */
export const show = (kg, unit) => Number((unit === 'lb' ? round(kg / LB, 0.1) : round(kg, 0.01)).toFixed(2));
export const toKg = (v, unit) => (unit === 'lb' ? v * LB : v);
export const fmt = (kg, unit) => `${show(kg, unit)} ${unit}`;

export const PLATES = {
  kg: [[25, 'red', 1], [20, 'blue', 1], [15, 'yellow', 1], [10, 'green', 0.86], [5, 'white', 0.62], [2.5, 'red', 0.5], [1.25, 'steel', 0.42]],
  lb: [[45, 'blue', 1], [35, 'yellow', 0.9], [25, 'green', 0.78], [10, 'white', 0.6], [5, 'red', 0.5], [2.5, 'steel', 0.42]],
};
export const BARS = { kg: 20, lb: 45 };

/** Plates for one side of the bar, in the user's unit. `left` is what couldn't be loaded, in total. */
export function loadBar(total, bar, unit) {
  let side = (total - bar) / 2;
  const plates = [];
  if (side < -1e-9) return { plates, left: 0, light: true };
  for (const [w, color, size] of PLATES[unit]) while (side >= w - 1e-6) { plates.push({ w, color, size }); side -= w; }
  return { plates, left: Number((side * 2).toFixed(2)), light: false };
}

/** Estimated one-rep maximum (Epley). Unreliable past 12 reps, so those don't count. */
export const oneRep = (kg, reps) => (reps < 1 || reps > 12 ? 0 : reps === 1 ? kg : kg * (1 + reps / 30));

const working = (item) => item.sets.filter((s) => s.done && !s.warm && s.reps > 0);
export const volume = (w) => w.items.reduce((n, it) => n + working(it).reduce((m, s) => m + s.kg * s.reps, 0), 0);
export const setCount = (w) => w.items.reduce((n, it) => n + working(it).length, 0);

/** Every past time an exercise was done, oldest first. */
export function historyOf(workouts, ex) {
  return workouts.flatMap((w) => w.items.filter((it) => it.ex === ex && working(it).length).map((it) => {
    const sets = working(it);
    return { workout: w.id, time: w.start, sets, top: Math.max(...sets.map((s) => s.kg)), est: Math.max(...sets.map((s) => oneRep(s.kg, s.reps))), reps: Math.max(...sets.map((s) => s.reps)), volume: sets.reduce((n, s) => n + s.kg * s.reps, 0) };
  })).sort((a, b) => a.time - b.time);
}
export function bests(history) {
  return { top: Math.max(0, ...history.map((x) => x.top)), est: Math.max(0, ...history.map((x) => x.est)), reps: Math.max(0, ...history.map((x) => x.reps)) };
}
/** Which records a set breaks. The first time you do an exercise sets a baseline, not a record. */
export function records(history, set) {
  if (!history.length || set.warm || !(set.reps > 0)) return [];
  const b = bests(history);
  const out = [];
  if (set.kg > b.top + 1e-6) out.push('heaviest');
  if (b.top === 0 && set.kg === 0 && set.reps > b.reps) out.push('most reps');
  if (oneRep(set.kg, set.reps) > b.est + 1e-6 && b.est) out.push('best estimated max');
  return out;
}

/**
 * What to do next time. Hit the top of the rep range on every set and the weight goes up;
 * miss the bottom of it twice running and it comes down by 10%.
 */
export function advise(history, plan, step) {
  const last = history.at(-1);
  if (!last || !last.top) return null;
  const at = last.top;
  const full = (h) => h.sets.length >= plan.sets && h.sets.every((s) => s.reps >= plan.max || s.kg < h.top) && h.sets.some((s) => s.kg === h.top && s.reps >= plan.max);
  const missed = (h) => h.sets.some((s) => s.kg === h.top && s.reps < plan.min);
  if (full(last)) return { kg: at + step, why: 'up' };
  const before = history.at(-2);
  if (missed(last) && before && missed(before) && before.top >= at) return { kg: Math.max(step, round(at * 0.9, step)), why: 'down' };
  return { kg: at, why: 'same' };
}

/** Warm-up sets leading to a working weight: half, then 70%, then 85%. */
export function warmups(kg, bar, step) {
  if (kg <= bar) return [];
  const sets = [[bar, 10], [round(kg * 0.5, step), 5], [round(kg * 0.7, step), 3], [round(kg * 0.85, step), 2]];
  const climbing = [];
  for (const [w, reps] of sets) if (w < kg && w > (climbing.at(-1)?.[0] ?? 0)) climbing.push([Math.max(w, bar), reps]);
  return climbing.filter(([w], i) => !i || w > climbing[i - 1][0]).map(([w, reps]) => ({ kg: w, reps, warm: true, done: false }));
}
