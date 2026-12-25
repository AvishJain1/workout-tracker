import test from 'node:test';
import assert from 'node:assert/strict';
import { loadBar, oneRep, show, toKg, historyOf, records, advise, warmups, volume } from '../js/lifts.js';
import { emptyState, makeRoutine, startWorkout, finishWorkout, nextRoutine, weeksInRow, muscleSets, toCsv, STARTERS, exercise, EXERCISES, makeItem, addMeasures, measureTrends, showLength, migrate, addExample, hasExample, dropExample } from '../js/gym.js';

const set = (kg, reps, o = {}) => ({ kg, reps, done: true, warm: false, ...o });
const wk = (day, sets, ex = 'back-squat', o = {}) => ({ id: day, name: 'W', start: new Date(`${day}T10:00`).getTime(), end: 0, items: [{ ex, sets }], ...o });

test('plates: biggest first, and says what cannot be loaded', () => {
  assert.deepEqual(loadBar(142.5, 20, 'kg').plates.map((p) => p.w), [25, 25, 10, 1.25]);
  assert.deepEqual(loadBar(225, 45, 'lb').plates.map((p) => p.w), [45, 45]);
  assert.equal(loadBar(101, 20, 'kg').left, 1);
  assert.equal(loadBar(20, 20, 'kg').plates.length, 0);
  assert.ok(loadBar(10, 20, 'kg').light);
});
test('pounds survive the trip through kilograms', () => {
  for (const lb of [2.5, 45, 135, 187.5, 225, 405]) assert.equal(show(toKg(lb, 'lb'), 'lb'), lb);
  for (const kg of [1.25, 61.25, 102.5]) assert.equal(show(kg, 'kg'), kg);
});
test('estimated max', () => {
  assert.equal(oneRep(100, 1), 100);
  assert.equal(Math.round(oneRep(100, 5)), 117);
  assert.equal(oneRep(60, 20), 0);
});
test('history ignores warm-ups and sets not done', () => {
  const h = historyOf([wk('2026-05-02', [set(120, 2)]), wk('2026-05-01', [set(200, 1, { warm: true }), set(100, 5), set(150, 5, { done: false })])], 'back-squat');
  assert.deepEqual(h.map((x) => x.top), [100, 120]);
  assert.equal(volume(wk('2026-05-01', [set(40, 5, { warm: true }), set(100, 5)])), 500);
});
test('records need a baseline and must beat it', () => {
  const h = historyOf([wk('2026-05-01', [set(100, 5)])], 'back-squat');
  assert.deepEqual(records([], set(300, 1)), []);
  assert.deepEqual(records(h, set(100, 5)), []);
  assert.deepEqual(records(h, set(100, 6)), ['best estimated max']);
  assert.deepEqual(records(h, set(105, 5)), ['heaviest', 'best estimated max']);
  assert.deepEqual(records(h, set(105, 1)), ['heaviest']);
  assert.deepEqual(records(historyOf([wk('2026-05-01', [set(0, 8)], 'pull-up')], 'pull-up'), set(0, 9)), ['most reps']);
});
test('advice: up after a full session, down after two misses, otherwise the same', () => {
  const plan = { sets: 3, min: 5, max: 5 };
  const h = (...days) => historyOf(days.map((reps, i) => wk(`2026-05-0${i + 1}`, reps.map((r) => set(100, r)))), 'back-squat');
  assert.deepEqual(advise(h([5, 5, 5]), plan, 2.5), { kg: 102.5, why: 'up' });
  assert.equal(advise(h([5, 5]), plan, 2.5).why, 'same');
  assert.equal(advise(h([5, 5, 3]), plan, 2.5).why, 'same');
  assert.deepEqual(advise(h([5, 5, 3], [5, 4, 4]), plan, 2.5), { kg: 90, why: 'down' });
  assert.equal(advise([], plan, 2.5), null);
});
test('warm-ups climb to the working weight and never pass it', () => {
  assert.deepEqual(warmups(100, 20, 2.5).map((s) => [s.kg, s.reps]), [[20, 10], [50, 5], [70, 3], [85, 2]]);
  assert.deepEqual(warmups(20, 20, 2.5), []);
  for (let kg = 22.5; kg < 200; kg += 2.5) { const w = warmups(kg, 20, 2.5).map((s) => s.kg); assert.ok(w.every((x, i) => x < kg && (!i || x > w[i - 1])), `${kg}: ${w}`); }
});
test('a workout keeps only finished sets', () => {
  const s = emptyState(); s.routines = STARTERS.map(makeRoutine);
  startWorkout(s, s.routines[0], 1000);
  assert.equal(s.active.items.length, 4);
  Object.assign(s.active.items[0].sets[0], { kg: 60, reps: 5, done: true });
  const w = finishWorkout(s, 2000);
  assert.deepEqual(w.items, [{ ex: 'back-squat', sets: [{ kg: 60, reps: 5, warm: false, done: true }] }]);
  assert.equal(s.active, null);
  startWorkout(s, null); assert.equal(finishWorkout(s), null);
});
test('routines take turns', () => {
  const s = emptyState(); s.routines = STARTERS.map(makeRoutine);
  assert.equal(nextRoutine(s).name, 'Full body A');
  s.workouts.push(wk('2026-05-01', [set(1, 1)], 'x', { routine: s.routines[0].id }));
  assert.equal(nextRoutine(s).name, 'Full body B');
  s.workouts.push(wk('2026-05-03', [set(1, 1)], 'x', { routine: s.routines[1].id }));
  assert.equal(nextRoutine(s).name, 'Full body A');
});
test('planned weights are round numbers in the chosen unit', () => {
  const s = emptyState(); s.settings.unit = 'lb';
  s.workouts.push(wk('2026-05-01', [set(toKg(185, 'lb'), 5), set(toKg(185, 'lb'), 5)]));
  assert.equal(show(makeItem(s, { ex: 'back-squat', sets: 2, min: 5, max: 5, rest: 90 }).sets[0].kg, 'lb'), 190);
});
test('weeks in a row, sets per muscle, CSV', () => {
  const s = emptyState();
  s.workouts = [wk('2026-04-28', [set(100, 5)]), wk('2026-05-06', [set(100, 5), set(100, 5)])];
  assert.equal(weeksInRow(s.workouts, '2026-05-12'), 2);
  assert.equal(weeksInRow(s.workouts, '2026-05-20'), 0);
  assert.equal(muscleSets(s, 0).Legs, 3);
  s.workouts[0].name = 'Legs, "heavy"';
  assert.equal(toCsv(s).split('\n')[1], '2026-04-28,"Legs, ""heavy""",Back squat,1,no,100,5');
});
test('every exercise id is unique and starters use real ones', () => {
  assert.equal(new Set(EXERCISES.map((e) => e.id)).size, EXERCISES.length);
  for (const r of STARTERS) for (const p of r.items) assert.notEqual(exercise(emptyState(), p.ex).name, 'Deleted exercise', p.ex);
});

test('measurements: one a day per part, with the change since the first', () => {
  const s = emptyState(); addMeasures(s, '2026-01-10', { waist: 90, arm: 35 }); addMeasures(s, '2026-02-10', { waist: 88 }); addMeasures(s, '2026-02-10', { waist: 87, nose: 5, hips: 0 });
  const t = measureTrends(s); assert.deepEqual(t.map((x) => [x.part, x.last.cm, x.change]), [['waist', 87, -3], ['arm', 35, null]]); assert.equal(showLength(91.44, 'lb'), 36); assert.equal(showLength(87.25, 'kg'), 87.3); assert.deepEqual(migrate({ v: 1 }).measures, []);
});

test('the example fills in around your own training and comes out cleanly', () => {
  const s = emptyState(); s.routines = STARTERS.map(makeRoutine); const mine = wk('2026-05-01', [set(100, 5)]); s.workouts.push(mine); s.weights.push({ day: '2026-06-29', kg: 80 }); const before = structuredClone(s);
  addExample(s, new Date('2026-06-30T12:00').getTime()); assert.ok(hasExample(s) && s.workouts.length > 25); assert.ok(s.workouts.every((w, i, l) => !i || l[i - 1].start <= w.start)); assert.equal(s.weights.filter((x) => x.day === '2026-06-29').length, 1); assert.ok(s.workouts.every((w) => w.items.every((i) => exercise(s, i.ex).name !== 'Deleted exercise')));
  dropExample(s); assert.deepEqual(s, before); const lb = emptyState(); lb.settings.unit = 'lb'; addExample(lb); assert.ok(lb.workouts.flatMap((w) => w.items).flatMap((i) => i.sets).every((x) => Math.abs(show(x.kg, 'lb') % 5) < 0.02 || Math.abs((show(x.kg, 'lb') % 5) - 5) < 0.02));
});
