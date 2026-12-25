import { $, $$, h, render, icon, toast, sheet, confirmSheet, promptSheet, menu, download, pickFiles, applyTheme, segmented, isTyping, registerServiceWorker } from './ui.js';
import { createStore } from './store.js';
import { chart } from './charts.js';
import { uid, toKey, todayKey, prettyDate, fromKey, fmtClock, fmtMinutes } from './dates.js';
import { show, toKg, fmt, PLATES, loadBar, historyOf, bests, records, volume, setCount, warmups } from './lifts.js';
import { EXERCISES, MUSCLES, KINDS, STARTERS, COLORS, emptyState, migrate, makeRoutine, exercise, stepFor, makeItem, startWorkout, finishWorkout, nextRoutine, weeksInRow, perWeek, muscleSets, toCsv, addExample, hasExample, dropExample, PARTS, lengthUnit, showLength, addMeasures, measureTrends } from './gym.js';
import { barbell } from './barbell.js';
import { createCoach, planText } from './coachroom.js';
import { nextDay, session, startPlanned, dayOn, loadText, DAYS } from './coach.js';
import { setupTour, tourRow } from './tour.js';
import { TOUR } from './steps.js';

const first = !localStorage.getItem('hundredweight.v1');
const store = createStore({ key: 'hundredweight.v1', empty: emptyState, migrate });
if (first) store.update((s) => { s.routines = STARTERS.map(makeRoutine); });
const S = () => store.get();
const U = () => S().settings.unit;
const app = $('#app');
const go = (path) => { if (location.hash !== `#/${path}`) history.pushState(null, '', `#/${path}`); scrollTo(0, 0); route(); };
const undoToast = (msg) => toast(msg, { action: 'Undo', onAction: () => { store.undo(); route(); } });
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const day = (t) => prettyDate(toKey(new Date(t)));
const setText = (x, kind) => (kind === 'body' && !x.kg ? `${x.reps}` : `${show(x.kg, U())} × ${x.reps}`);
const reps = (p) => (p.min === p.max ? p.min : `${p.min} to ${p.max}`);

const chrome = (at, body) => h`<div class="shell"><header class="top"><a class="brand" href="#/">Hundredweight</a><nav class="nav" aria-label="Sections">${[['', 'Train', 'dumbbell'], ['coach', 'Coach', 'flag'], ['history', 'History', 'calendar'], ['lifts', 'Lifts', 'trophy']].map(([p, t, i]) => h`<a href="#/${p}" ${p === at ? h`aria-current="page"` : ''}>${icon(i)}${t}</a>`)}</nav><button class="icon-btn" data-do="settings" aria-label="Settings" title="Settings">${icon('gear')}</button></header><main>${hasExample(S()) ? h`<div class="eg"><span class="grow">Example workouts are mixed in with yours.</span><button class="btn small" data-do="noexample">Remove them</button></div>` : ''}${body}</main></div>`;

const coach = createCoach({ S, store, go, app, chrome });

/* ---------- Train ---------- */
function train() {
  coach.roll(); const s = S(); const planned = !s.active && nextDay(s); const list = planned ? session(s, planned) : []; const pl = list[0] && exercise(s, list[0].ex);
  const next = nextRoutine(s);
  const top = next && !s.active ? makeItem(s, next.items[0] || {}) : null;
  const lead = next?.items[0] && exercise(s, next.items[0].ex);
  const weeks = weeksInRow(s.workouts);
  const thisWeek = perWeek(s.workouts, 1)[0].n;
  render(app, chrome('', h`
    ${s.active ? h`<section class="resume"><div class="grow"><b>${s.active.name}</b><div class="num">${plural(setCount(s.active), 'set')} so far</div></div><a class="btn primary" href="#/live">Carry on</a></section>`
    : planned ? h`<section class="hero">${pl?.kind === 'barbell' ? barbell(list[0].now.kg, s.settings) : ''}<div class="row wrap" style="margin-top:6px"><div class="grow"><h1>${planned.name}</h1><p>From your coach, ${dayOn(s, planned) === (new Date().getDay() + 6) % 7 ? 'for today' : `for ${DAYS[dayOn(s, planned)]}`}. ${pl ? `Opens with ${pl.name.toLowerCase()}${list[0].now.kg ? ` at ${coach.F(list[0].now.kg)}` : ''}.` : ''} <a href="#/coach">See the week</a></p></div><button class="btn primary" style="min-height:58px;padding-inline:32px;font-size:18px" data-planned="${planned.id}">Start</button></div></section>`
    : next ? h`<section class="hero">${lead?.kind === 'barbell' ? barbell(top.sets[0]?.kg || 0, s.settings) : ''}<div class="row wrap" style="margin-top:6px"><div class="grow"><h1>${next.name}</h1><p>${lead ? `Opens with ${lead.name.toLowerCase()}${top.sets[0]?.kg ? ` at ${fmt(top.sets[0].kg, U())}${top.why === 'up' ? ', up from last time' : ''}` : ''}. ` : ''}${thisWeek ? `${plural(thisWeek, 'workout')} this week.` : ''}${weeks > 1 ? ` ${weeks} weeks in a row.` : ''}</p></div><button class="btn primary" style="min-height:58px;padding-inline:32px;font-size:18px" data-start="${next.id}">Start</button></div></section>` : ''}
    <div class="row wrap"><h2 class="grow">Routines</h2><button class="btn small" data-do="open" ${s.active ? 'disabled' : ''}>Open workout</button><button class="btn small" data-do="routine">${icon('plus')}New routine</button></div>
    <div class="routines">${s.routines.map((r) => h`<article class="routine" style="--c:var(--${r.color})"><header><h2>${r.name}</h2><button class="icon-btn" data-rmenu="${r.id}" aria-label="More for ${r.name}">${icon('more')}</button></header><ul>${r.items.map((p) => h`<li><span>${exercise(s, p.ex).name}</span><span class="num">${p.sets} × ${reps(p)}</span></li>`)}</ul><button class="btn" data-start="${r.id}" ${s.active ? 'disabled' : ''}>Start</button></article>`)}</div>
    ${s.workouts.length ? h`<div class="panel"><h2>Workouts a week</h2><div id="pw"></div></div>` : h`<p class="muted" style="margin-top:22px">Want to see where this goes? <button class="btn small" data-do="example" style="margin-left:6px">Fill with example workouts</button></p>`}`));
  if ($('#pw')) chart($('#pw'), { rows: perWeek(s.workouts).map((w) => ({ label: fromKey(w.week).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }), tip: `week of ${prettyDate(w.week)}`, value: w.n })), label: 'Workouts in each of the last 12 weeks', whole: true, height: 150 });
}
function start(id) {
  store.update((s) => startWorkout(s, s.routines.find((r) => r.id === id)));
  go('live');
  if (!S().active.items.length) pickExercise(addToLive);
}
function routineSheet(id) {
  const r = structuredClone(S().routines.find((x) => x.id === id) || makeRoutine({ color: COLORS[S().routines.length % COLORS.length] }));
  const isNew = !id;
  const sh = sheet({ title: isNew ? 'New routine' : 'Edit routine', className: 'wide', body: h`<label class="field"><span>Name</span><input id="rn" value="${r.name}" maxlength="60" autocomplete="off" placeholder="Push day"></label><div class="field"><span>Exercises</span><div id="ri" style="display:flex;flex-direction:column;gap:10px"></div></div><button class="btn" data-x="add">${icon('plus')}Add exercise</button>`, foot: h`<button class="btn" data-close>Cancel</button><button class="btn primary" data-x="save">Save routine</button>` });
  const draw = () => render($('#ri', sh.el), r.items.length ? r.items.map((p, i) => h`<div class="rt-item"><span>${exercise(S(), p.ex).name}</span><input type="number" min="1" max="12" value="${p.sets}" data-f="sets" data-i="${i}" aria-label="Sets"><span>×</span><input value="${p.min === p.max ? p.min : `${p.min}-${p.max}`}" data-f="reps" data-i="${i}" inputmode="numeric" aria-label="Reps, such as 5 or 8-12"><button class="icon-btn" data-m="${i}" aria-label="More">${icon('more')}</button></div>`) : h`<p class="muted">Add the lifts you do on this day, in order.</p>`);
  draw();
  sh.el.addEventListener('change', (e) => {
    const p = r.items[e.target.dataset.i];
    if (!p) return;
    if (e.target.dataset.f === 'sets') p.sets = Math.min(12, Math.max(1, Math.round(+e.target.value) || 3));
    else { const m = e.target.value.match(/\d+/g)?.map(Number) || [p.min, p.max]; p.min = Math.min(100, Math.max(1, Math.min(...m.slice(0, 2)))); p.max = Math.min(100, Math.max(p.min, ...m.slice(0, 2))); }
    draw();
  });
  sh.el.addEventListener('click', (e) => {
    const m = e.target.closest('[data-m]');
    if (m) { const i = +m.dataset.m; const move = (d) => { r.items.splice(i + d, 0, r.items.splice(i, 1)[0]); draw(); }; menu(m, [...(i ? [{ label: 'Move up', icon: 'up', run: () => move(-1) }] : []), ...(i < r.items.length - 1 ? [{ label: 'Move down', icon: 'down', run: () => move(1) }] : []), { label: `Rest: ${fmtClock(r.items[i].rest)}`, icon: 'timer', run: async () => { const v = await promptSheet({ title: 'Rest between sets', label: 'Seconds', type: 'number', value: r.items[i].rest }); if (v) r.items[i].rest = Math.min(900, Math.max(0, Math.round(+v))); draw(); } }, { label: 'Remove', icon: 'trash', danger: true, run: () => { r.items.splice(i, 1); draw(); } }]); }
    const x = e.target.closest('[data-x]')?.dataset.x;
    if (x === 'add') pickExercise((ids) => { r.items.push(...ids.map((ex) => ({ ex, sets: 3, min: 8, max: 10, rest: exercise(S(), ex).kind === 'barbell' ? 150 : 90 }))); draw(); });
    if (x === 'save') {
      r.name = $('#rn', sh.el).value.trim() || 'Untitled routine';
      if (!r.items.length) { toast('Add at least one exercise'); return; }
      store.update((s) => { const at = s.routines.findIndex((k) => k.id === r.id); if (at < 0) s.routines.push(r); else s.routines[at] = r; });
      sh.close(); route();
    }
  });
}
function pickExercise(done) {
  const picked = new Set();
  const sh = sheet({ title: 'Choose exercises', body: h`<input type="search" id="q" placeholder="Search, or type a new one" aria-label="Search exercises" autocomplete="off"><div id="pl"></div>`, foot: h`<button class="btn" data-close>Cancel</button><button class="btn primary" data-ok disabled>Add</button>` });
  const draw = () => {
    const q = $('#q', sh.el).value.trim(); const all = [...S().custom, ...EXERCISES];
    const hits = all.filter((e) => `${e.name} ${e.muscle} ${KINDS[e.kind]}`.toLowerCase().includes(q.toLowerCase()));
    render($('#pl', sh.el), h`${MUSCLES.map((m) => { const l = hits.filter((e) => e.muscle === m); return l.length ? h`<h3 style="margin:14px 0 6px">${m}</h3><div class="exlist">${l.map((e) => h`<label class="ex"><span><b>${e.name}</b><small>${KINDS[e.kind]}</small></span><input type="checkbox" value="${e.id}" ${picked.has(e.id) ? 'checked' : ''}></label>`)}</div>` : ''; })}${q && !all.some((e) => e.name.toLowerCase() === q.toLowerCase()) ? h`<button class="btn" data-make style="width:100%;margin-top:14px">${icon('plus')}Make “${q}”</button>` : ''}`);
  };
  draw();
  const ok = $('[data-ok]', sh.el);
  const count = () => { ok.disabled = !picked.size; ok.textContent = picked.size ? `Add ${picked.size}` : 'Add'; };
  $('#q', sh.el).addEventListener('input', draw);
  sh.el.addEventListener('change', (e) => { if (e.target.type === 'checkbox') { if (e.target.checked) picked.add(e.target.value); else picked.delete(e.target.value); count(); } });
  ok.addEventListener('click', () => { sh.close(); done([...picked]); });
  sh.el.addEventListener('click', (e) => { if (e.target.closest('[data-make]')) customSheet($('#q', sh.el).value.trim(), (id) => { picked.add(id); $('#q', sh.el).value = ''; draw(); count(); }); });
}
function customSheet(name, done) {
  const sh = sheet({ title: 'New exercise', body: h`<form id="cf"><label class="field"><span>Name</span><input name="name" required maxlength="60" value="${name}"></label><div class="two"><label class="field"><span>Muscle</span><select name="muscle">${MUSCLES.map((m) => h`<option>${m}</option>`)}</select></label><label class="field"><span>Type</span><select name="kind">${Object.entries(KINDS).map(([v, t]) => h`<option value="${v}">${t}</option>`)}</select></label></div></form>`, foot: h`<button class="btn" type="button" data-close>Cancel</button><button class="btn primary" form="cf">Create</button>` });
  $('form', sh.el).addEventListener('submit', (e) => { e.preventDefault(); const f = e.target; const x = { id: `c-${uid()}`, name: f.elements.name.value.trim(), muscle: f.muscle.value, kind: f.kind.value }; if (!x.name) return; store.update((s) => s.custom.push(x)); sh.close(); done(x.id); });
}

/* ---------- Live workout ---------- */
let rest = null; let lock = null;
const keepAwake = async () => { try { lock ||= await navigator.wakeLock?.request('screen'); lock?.addEventListener('release', () => { lock = null; }); } catch { /* fine without it */ } };
function live() {
  const a = S().active;
  if (!a) { go(''); return; }
  keepAwake();
  const nowAt = a.items.findIndex((it) => it.sets.some((x) => !x.done));
  render(app, h`<div class="shell"><header class="live-top"><a class="icon-btn" href="#/" aria-label="Back, keep the workout going">${icon('left')}</a><h1 class="grow">${a.name}</h1><span class="num" id="elapsed"></span><button class="btn primary" data-do="finish">Finish</button></header><main>
    ${a.items.map((it, i) => lift(it, i, i === nowAt))}
    ${a.items.length ? '' : h`<p class="muted" style="padding:20px 0">Add your first exercise.</p>`}
    <div class="row wrap"><button class="btn" data-do="add-live">${icon('plus')}Add exercise</button><button class="btn quiet" data-do="discard">Discard workout</button></div></main></div><div id="rest"></div>`);
  tick();
}
function lift(it, i, now) {
  const s = S(); const ex = exercise(s, it.ex); const hist = historyOf(s.workouts, it.ex); const last = hist.at(-1);
  const next = it.sets.find((x) => !x.done) || it.sets.at(-1);
  const tip = it.tip ? loadText(it.tip, { ...it.plan, ex: it.ex }, coach.F) : { up: 'All reps last time, so the weight goes up.', down: 'Missed reps twice, so back off and build up.', same: 'Same weight: aim for more reps.' }[it.why];
  let n = 0;
  return h`<section class="lift ${now ? 'now' : ''}" data-item="${i}"><header><button class="name" data-lift="${it.ex}">${ex.name}</button><button class="icon-btn" data-imenu="${i}" aria-label="More for ${ex.name}">${icon('more')}</button></header>
    <p class="tipline">${it.plan ? h`<b class="num">${planText({ ...it.plan, ex: it.ex })}</b> ` : ''}${tip || (last ? '' : 'First time. Pick a weight you could lift a few more times.')}</p>
    ${now && ex.kind === 'barbell' && next ? h`<div data-bar>${barbell(next.kg, s.settings)}</div>` : ''}
    <div class="sets"><span class="hd">Set</span><span class="hd">Last time</span><span class="hd">${ex.kind === 'body' ? `+ ${U()}` : U()}</span><span class="hd">Reps</span><span class="hd">Done</span>
    ${it.sets.map((x, k) => { if (!x.warm) n += 1; const p = x.warm ? null : last?.sets[n - 1]; return h`<button class="k ${x.warm ? 'warm' : ''}" data-smenu data-i="${i}" data-k="${k}" aria-label="Set ${k + 1} options">${x.warm ? 'Warm' : n}</button>
      ${p ? h`<button class="prev num" data-copy data-i="${i}" data-k="${k}" title="Use these numbers">${setText(p, ex.kind)}</button>` : h`<span class="prev" style="display:grid;align-items:center">${x.pr ? '' : '–'}</span>`}
      <input type="number" inputmode="decimal" step="any" min="0" class="${x.done ? 'did' : ''}" data-f="kg" data-i="${i}" data-k="${k}" value="${x.kg || ex.kind === 'body' ? show(x.kg, U()) : ''}" placeholder="0" aria-label="Weight, set ${k + 1}"><input type="number" inputmode="numeric" min="0" class="${x.done ? 'did' : ''}" data-f="reps" data-i="${i}" data-k="${k}" value="${x.reps || ''}" placeholder="${it.plan && !x.warm ? it.plan.max : ''}" aria-label="Reps, set ${k + 1}">
      <button class="tick" data-tick data-i="${i}" data-k="${k}" aria-pressed="${x.done}" aria-label="Set ${k + 1} done">${icon('check')}</button>${x.pr ? h`<span></span><span class="pr" style="grid-column:2/-1;justify-self:start">New record: ${x.pr}</span>` : ''}`; })}</div>
    <footer><button class="btn small" data-addset="${i}">Add set</button>${ex.kind === 'barbell' && next?.kg && !it.sets.some((x) => x.warm || x.done) ? h`<button class="btn small" data-warm="${i}">Add warm-ups</button>` : ''}</footer></section>`;
}
function editSet(i, k, fn) { store.update((s) => fn(s.active.items[i].sets[k], s.active.items[i])); }
function tickSet(i, k) {
  const it = S().active.items[i]; const x = it.sets[k];
  if (!x.done && !x.reps && !it.plan && !x.warm) { toast('Enter how many reps you did'); $(`[data-f=reps][data-i="${i}"][data-k="${k}"]`).focus(); return; }
  if (!x.done && !x.kg && exercise(S(), it.ex).kind !== 'body') { toast('Enter the weight first'); $(`[data-f=kg][data-i="${i}"][data-k="${k}"]`).focus(); return; }
  let pr = '';
  editSet(i, k, (y) => {
    y.done = !y.done;
    delete y.pr;
    if (!y.done) return;
    if (!y.reps) y.reps = it.plan?.max || 1;
    // Compare with the past and with earlier sets today.
    const done = { id: 'now', start: Date.now(), items: [{ ex: it.ex, sets: S().active.items.filter((o) => o.ex === it.ex).flatMap((o) => o.sets).filter((o) => o !== y) }] };
    const past = historyOf(S().workouts, it.ex);
    if (past.length) pr = records([...past, ...historyOf([done], it.ex)], y).join(', ');
    if (pr) y.pr = pr;
  });
  if (S().active.items[i].sets[k].done) {
    if (pr) toast(`New record: ${pr}`);
    const secs = x.warm ? 45 : it.plan?.rest ?? 120;
    if (secs && S().active.items.some((o) => o.sets.some((y) => !y.done))) startRest(secs);
    else rest = null;
  }
  live();
}
let ctx;
function startRest(secs) { ctx ||= new AudioContext(); ctx.resume(); rest = { end: Date.now() + secs * 1000, total: secs, rang: false }; tick(); }
function ring() {
  navigator.vibrate?.([200, 100, 200]);
  if (!S().settings.sound || !ctx) return;
  [0, 0.22, 0.44].forEach((t, i) => { const o = ctx.createOscillator(); const g = ctx.createGain(); o.frequency.value = i === 2 ? 1175 : 880; g.gain.setValueAtTime(0.3, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.18); o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.2); });
}
function tick() {
  const a = S().active;
  if ($('#elapsed') && a) $('#elapsed').textContent = fmtClock((Date.now() - a.start) / 1000);
  const box = $('#rest');
  if (!box) return;
  if (!rest || !a) { if (box.children.length) box.replaceChildren(); return; }
  const left = (rest.end - Date.now()) / 1000;
  if (left <= 0 && !rest.rang) { rest.rang = true; ring(); }
  if (left < -30) { rest = null; tick(); return; }
  if (!box.children.length) render(box, h`<section class="rest" aria-label="Rest timer"><button class="btn small" data-rest="-15">−15 s</button><b role="timer"></b><button class="btn small" data-rest="15">+15 s</button><button class="btn small" data-rest="skip">Skip</button></section>`);
  const el = box.firstElementChild;
  el.style.setProperty('--p', Math.max(0, left / rest.total));
  el.classList.toggle('over', left <= 0);
  $('b', el).textContent = left <= 0 ? 'Go' : fmtClock(Math.ceil(left));
}
setInterval(tick, 250);
const addToLive = (ids) => { store.update((s) => s.active.items.push(...ids.map((ex) => { const h0 = historyOf(s.workouts, ex).at(-1); return h0 ? makeItem(s, { ex, sets: Math.min(8, h0.sets.length), min: Math.min(...h0.sets.map((x) => x.reps)), max: Math.max(...h0.sets.map((x) => x.reps)), rest: 120 }) : { ex, plan: null, why: null, sets: [{ kg: 0, reps: 0, done: false, warm: false }] }; }))); live(); };
async function finish() {
  const a = S().active;
  const done = setCount(a);
  if (!done) { if (await confirmSheet({ title: 'Nothing logged yet', text: 'Tick at least one set to save this workout, or discard it.', action: 'Discard workout', danger: true })) { store.update((s) => { s.active = null; }); go(''); } return; }
  const open = a.items.reduce((n, it) => n + it.sets.filter((x) => !x.done && !x.warm).length, 0);
  if (open && !await confirmSheet({ title: 'Finish here?', text: `${plural(open, 'set')} not ticked. They won't be saved.`, action: 'Finish workout' })) return;
  const w = store.update((s) => finishWorkout(s));
  rest = null; lock?.release();
  go('');
  summary(w.id, true);
}

/* ---------- Summary, history, lifts ---------- */
function summary(id, fresh) {
  const w = S().workouts.find((x) => x.id === id); const u = U();
  const prs = w.items.flatMap((it) => it.sets.filter((x) => x.pr).map((x) => `${exercise(S(), it.ex).name} ${setText(x)}`));
  const sh = sheet({ title: fresh ? 'Workout saved' : w.name, body: h`<div class="facts" style="padding:0;background:none"><div><b class="num">${Math.round(show(volume(w), u)).toLocaleString()}</b><span>${u} lifted</span></div><div><b>${setCount(w)}</b><span>working sets</span></div><div><b>${fmtMinutes(Math.max(1, (w.end - w.start) / 60000))}</b><span>${day(w.start)}</span></div></div>
    ${fresh && w.day && S().coach?.plan ? coach.feltBox() : ''}
    ${prs.length ? h`<p><span class="pr">${plural(prs.length, 'record')}</span> ${prs.join(', ')}</p>` : ''}
    <div>${w.items.map((it) => h`<div style="padding:9px 0;border-top:1px solid var(--line)"><b>${exercise(S(), it.ex).name}</b><div class="num muted">${it.sets.map((x) => `${setText(x, exercise(S(), it.ex).kind)}${x.warm ? ' (warm-up)' : ''}`).join(', ')}</div></div>`)}</div>`, foot: h`${fresh ? '' : h`<button class="btn quiet push" data-x="del">Delete</button>`}<button class="btn primary" data-close>Done</button>`, onClose: () => { if (fresh) route(); } });
  coach.wireFelt(sh, id);
  $('[data-x=del]', sh.el)?.addEventListener('click', () => { store.update((s) => { s.workouts = s.workouts.filter((x) => x.id !== id); }, 'Delete'); sh.close(); route(); undoToast('Workout deleted'); });
}
function historyPage() {
  const s = S(); const u = U(); const since = Date.now() - 28 * 864e5;
  const m = Object.entries(muscleSets(s, since)); const top = Math.max(1, ...m.map(([, n]) => n));
  render(app, chrome('history', h`<h1 style="margin:18px 0">History</h1>${s.workouts.length ? h`<div class="panel"><h2>Sets per muscle, last 4 weeks</h2><div class="bars">${m.map(([k, n]) => h`<span>${k}</span><i ${n ? '' : 'hidden'} style="width:${(n / top) * 100}%"></i>${n ? '' : h`<span></span>`}<b class="num">${n}</b>`)}</div></div>
    ${[...s.workouts].reverse().slice(0, 200).map((w) => h`<button class="log" data-w="${w.id}"><div class="row"><b>${w.name}</b><span class="num muted">${day(w.start)}</span></div><p class="num">${w.items.map((it) => exercise(s, it.ex).name).join(', ')}</p><p class="num">${plural(setCount(w), 'set')}, ${Math.round(show(volume(w), u)).toLocaleString()} ${u}, ${fmtMinutes(Math.max(1, (w.end - w.start) / 60000))}${w.items.some((it) => it.sets.some((x) => x.pr)) ? h` <span class="pr">Record</span>` : ''}</p></button>`)}` : h`<p class="muted">Finished workouts appear here.</p><button class="btn small" data-do="example" style="margin-top:12px">Fill with example workouts</button>`}`));
}
function liftsPage() {
  const s = S(); const used = [...new Set(s.workouts.flatMap((w) => w.items.map((i) => i.ex)))].map((id) => ({ e: exercise(s, id), hist: historyOf(s.workouts, id) })).filter((x) => x.hist.length).sort((a, b) => b.hist.at(-1).time - a.hist.at(-1).time);
  const bw = [...s.weights].sort((a, b) => (a.day < b.day ? -1 : 1));
  render(app, chrome('lifts', h`<h1 style="margin:18px 0">Lifts</h1>${used.length ? h`<div class="exlist">${used.map(({ e, hist }) => { const b = bests(hist); return h`<button class="ex" data-lift="${e.id}"><span><b>${e.name}</b><small>${plural(hist.length, 'time')}, last ${day(hist.at(-1).time).replace(/^(Today|Yesterday)$/, (d) => d.toLowerCase())}</small></span><span class="r num">${b.top ? fmt(b.top, U()) : `${b.reps} reps`}<small>${b.est ? `est. max ${Math.round(show(b.est, U()))}` : 'best'}</small></span></button>`; })}</div>` : h`<p class="muted">Each lift you log gets its own page with records and a chart.</p>`}
    <div class="panel" style="margin-top:22px"><div class="row"><h2 class="grow" style="margin:0">Body weight</h2><button class="btn small" data-do="weigh">Add today's</button></div>${bw.length > 1 ? h`<div id="bw" style="margin-top:12px"></div>` : bw.length ? h`<p class="num" style="margin-top:8px">${fmt(bw[0].kg, U())}, ${prettyDate(bw[0].day)}</p>` : h`<p class="muted" style="margin-top:8px">Weigh in now and then to see the trend.</p>`}</div>
    ${measures()}
    <button class="btn" data-do="plates">Plate calculator</button>`));
  if ($('#bw')) dated($('#bw'), bw.map((x) => ({ day: x.day, value: show(x.kg, U()) })), 'Body weight');
}
function measures() {
  const list = measureTrends(S()); const u = U(); const lu = lengthUnit(u);
  return h`<div class="panel" style="margin-top:22px"><div class="row"><h2 class="grow" style="margin:0">Measurements</h2><button class="btn small" data-do="measure">Add today's</button></div>${list.length ? h`<div class="sizes">${list.map((x) => { const d = x.change == null ? 0 : showLength(x.change, u); return h`<button data-part="${x.part}"><span>${PARTS[x.part]}</span><b class="num">${showLength(x.last.cm, u)} ${lu}</b><small class="num">${x.change == null ? prettyDate(x.last.day) : d ? `${d > 0 ? 'Up' : 'Down'} ${Math.abs(d)} ${lu}` : 'No change'}</small></button>`; })}</div>` : h`<p class="muted" style="margin-top:8px">Waist, chest, arms and more. Measure every few weeks, at the same time of day.</p>`}</div>`;
}
function measureSheet() {
  const u = U(); const lu = lengthUnit(u); const last = Object.fromEntries(measureTrends(S()).map((x) => [x.part, x.last.cm]));
  const sh = sheet({ title: "Today's measurements", body: h`<form id="mf"><p class="muted">In ${lu}. Leave out any you don't track.</p><div class="two">${Object.entries(PARTS).map(([k, t]) => h`<label class="field"><span>${t}</span><input name="${k}" inputmode="decimal" autocomplete="off" placeholder="${last[k] ? `Last ${showLength(last[k], u)}` : ''}"></label>`)}</div></form>`, foot: h`<button class="btn" type="button" data-close>Cancel</button><button class="btn primary" form="mf">Save</button>` });
  $('[name=waist]', sh.el).focus();
  $('form', sh.el).addEventListener('submit', (e) => {
    e.preventDefault(); const values = {};
    for (const k of Object.keys(PARTS)) { const t = e.target[k].value.trim(); if (!t) continue; const n = Number(t.replace(',', '.')); if (!(n > 0 && n < 400)) { toast(`Check the number for ${PARTS[k].toLowerCase()}`); e.target[k].focus(); return; } values[k] = u === 'lb' ? n * 2.54 : n; }
    if (!Object.keys(values).length) { toast('Enter at least one'); return; }
    store.update((s) => addMeasures(s, todayKey(), values), 'Measurements'); sh.close(); route(); undoToast('Measurements saved');
  });
}
function partSheet(part) {
  const u = U(); const lu = lengthUnit(u); const { list } = measureTrends(S()).find((x) => x.part === part);
  const sh = sheet({ title: PARTS[part], className: 'wide', body: h`${list.length > 1 ? h`<div id="pt"></div>` : ''}<div class="sizelog">${[...list].reverse().map((m) => h`<div><time>${prettyDate(m.day)}</time><b class="num">${showLength(m.cm, u)} ${lu}</b><button class="icon-btn" data-day="${m.day}" aria-label="Delete the measurement from ${prettyDate(m.day)}">${icon('close')}</button></div>`)}</div>` });
  if (list.length > 1) dated($('#pt', sh.el), list.map((m) => ({ day: m.day, value: showLength(m.cm, u) })), `${PARTS[part]}, ${lu}`);
  sh.el.addEventListener('click', (e) => { const d = e.target.closest('[data-day]')?.dataset.day; if (!d) return; store.update((s) => { s.measures = s.measures.filter((m) => m.part !== part || m.day !== d); }, 'Delete'); sh.close(); route(); undoToast('Measurement deleted'); });
}
function dated(el, rows, label) {
  const t = (d) => fromKey(d).getTime(); const span = Math.max(1, t(rows.at(-1).day) - t(rows[0].day));
  chart(el, { type: 'line', rows: rows.map((r) => ({ value: r.value, at: (t(r.day) - t(rows[0].day)) / span, label: fromKey(r.day).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) })), label });
}
function liftSheet(id) {
  const e = exercise(S(), id); const hist = historyOf(S().workouts, id); const b = bests(hist); const u = U();
  if (!hist.length) { toast('No history for this lift yet'); return; }
  const weighted = b.est > 0;
  const byDay = new Map(); hist.forEach((x) => { const d = toKey(new Date(x.time)); byDay.set(d, Math.max(byDay.get(d) || 0, weighted ? x.est : x.reps)); });
  const rows = [...byDay].filter(([, v]) => v).map(([d, v]) => ({ day: d, value: weighted ? Math.round(show(v, u) * 2) / 2 : v }));
  const table = weighted ? [1, 3, 5, 8, 10].map((n) => [n, n === 1 ? b.est : b.est / (1 + n / 30)]) : [];
  const sh = sheet({ title: e.name, className: 'wide', body: h`<div class="facts" style="padding:0;background:none">${weighted ? h`<div><b class="num">${show(b.top, u)}</b><span>heaviest (${u})</span></div><div><b class="num">${Math.round(show(b.est, u))}</b><span>estimated max (${u})</span></div>` : ''}<div><b>${b.reps}</b><span>most reps</span></div></div>
    ${rows.length > 1 ? h`<div><h3>${weighted ? `Estimated max, ${u}` : 'Best set, reps'}</h3><div id="lc"></div></div>` : ''}
    ${weighted ? h`<div><h3>What that means</h3><div class="platelist" style="margin-top:8px">${table.map(([n, kg]) => h`<span style="--c:var(--blue)" class="num">${n} × ${Math.floor(show(kg, u) / 2.5) * 2.5}</span>`)}</div></div>` : ''}
    <div><h3>Sessions</h3>${[...hist].reverse().slice(0, 30).map((x) => h`<div style="padding:8px 0;border-bottom:1px solid var(--line)"><b>${day(x.time)}</b> <span class="num muted">${x.sets.map((y) => setText(y, e.kind)).join(', ')}</span></div>`)}</div>`, foot: h`<button class="btn primary" data-close>Done</button>` });
  if ($('#lc', sh.el)) dated($('#lc', sh.el), rows, `${e.name} over time`);
}
function platesSheet() {
  const s = S().settings; const u = s.unit;
  const sh = sheet({ title: 'Plate calculator', body: h`<label class="field"><span>Weight on the bar (${u})</span><input type="number" id="pw2" inputmode="decimal" value="${u === 'kg' ? 100 : 225}" min="0" step="any"></label><div id="pb"></div><div class="platelist">${PLATES[u].map(([w, c]) => h`<span style="--c:var(--${c})">${w}</span>`)}</div><p class="muted">Counting a ${s.bar[u]} ${u} bar. Change it in Settings.</p>` });
  const draw = () => { const v = +$('#pw2', sh.el).value || 0; render($('#pb', sh.el), h`${barbell(toKg(v, u), s)}${loadBar(v, s.bar[u], u).light && v ? h`<p class="muted">That's lighter than the bar.</p>` : ''}`); };
  $('#pw2', sh.el).addEventListener('input', draw); draw(); $('#pw2', sh.el).select();
}
function settingsSheet() {
  const s = S().settings;
  const sh = sheet({ title: 'Settings', body: h`<div class="settings">${tourRow}<div class="setting"><b>Theme</b>${segmented('theme', s.theme, [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']])}</div><div class="setting"><div><b>Units</b><p>Past workouts convert too.</p></div>${segmented('unit', s.unit, [['kg', 'kg'], ['lb', 'lb']])}</div><div class="setting"><b>Bar weight (<span id="bu">${s.unit}</span>)</b><input type="number" id="bar" min="0" max="100" step="any" value="${s.bar[s.unit]}" style="width:100px"></div><label class="setting"><b>Sound when rest ends</b><input type="checkbox" id="snd" ${s.sound ? 'checked' : ''}></label>${coach.settingsRow()}<div class="setting"><div><b>Export</b><p>Every set as a spreadsheet file.</p></div><button class="btn small" data-x="csv">Export CSV</button></div><div class="setting"><div><b>Backup</b><p>Workouts live only in this browser.</p></div><div class="row"><button class="btn small" data-x="b">Back up</button><button class="btn small" data-x="r">Restore</button></div></div><div class="setting"><div><b>Keys</b><p>1 to 4 switch screens, S starts the next workout and P opens the plate calculator. During a workout, Enter ticks off a set, A adds an exercise and R skips the rest.</p></div></div></div>`, onClose: () => route() });
  coach.wireSettings(sh);
  sh.el.addEventListener('change', (e) => store.update((st) => { if (e.target.id === 'bar') st.settings.bar[st.settings.unit] = Math.min(100, Math.max(0, +e.target.value || 0)); if (e.target.id === 'snd') st.settings.sound = e.target.checked; }));
  sh.el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-seg]'); const x = e.target.closest('[data-x]')?.dataset.x;
    if (b) { store.update((st) => { st.settings[b.dataset.seg] = b.dataset.value; }); $$(`[data-seg=${b.dataset.seg}]`, sh.el).forEach((k) => k.setAttribute('aria-pressed', k === b)); applyTheme(S().settings.theme); $('#bu', sh.el).textContent = U(); $('#bar', sh.el).value = S().settings.bar[U()]; }
    if (x === 'csv') download(`hundredweight-${todayKey()}.csv`, toCsv(S()), 'text/csv');
    if (x === 'b') download(`hundredweight-backup-${todayKey()}.json`, JSON.stringify(S()));
    if (x === 'r') { const [f] = await pickFiles('.json,application/json'); if (!f) return; try { const d = JSON.parse(await f.text()); if (!Array.isArray(d.workouts) || !Array.isArray(d.routines)) throw new Error(); store.replace(d); sh.close(); undoToast('Backup restored'); } catch { toast("That file isn't a Hundredweight backup"); } }
  });
}

/* ---------- Events ---------- */
const acts = {
  settings: settingsSheet, routine: () => routineSheet(), plates: platesSheet, finish, open: () => start(null), 'add-live': () => pickExercise(addToLive),
  discard: async () => { if (setCount(S().active) && !await confirmSheet({ title: 'Discard this workout?', text: `${plural(setCount(S().active), 'set')} will be lost.`, action: 'Discard', danger: true })) return; store.update((s) => { s.active = null; }); rest = null; go(''); },
  measure: measureSheet, example: () => { store.update((s) => addExample(s), 'Example'); route(); undoToast('Example workouts added'); }, noexample: () => { store.update((s) => dropExample(s), 'Remove example'); route(); undoToast('Example workouts removed'); },
  weigh: async () => { const last = [...S().weights].sort((a, b) => (a.day < b.day ? -1 : 1)).at(-1); const v = await promptSheet({ title: 'Body weight', label: `Today, in ${U()}`, type: 'text', value: last ? show(last.kg, U()) : '' }); const n = parseFloat(String(v).replace(',', '.')); if (!(n > 0 && n < 1500)) { if (v) toast('Enter a number'); return; } store.update((s) => { s.weights = s.weights.filter((x) => x.day !== todayKey()); s.weights.push({ day: todayKey(), kg: toKg(n, U()) }); }); route(); },
};
app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t || coach.click(e)) return;
  const d = t.dataset; const i = +d.i;
  if (d.planned) { store.update((s) => startPlanned(s, s.coach.plan.days.find((x) => x.id === d.planned))); go('live'); } const k = +d.k;
  if (d.do) acts[d.do]();
  if (d.start) start(d.start);
  if (d.w) summary(d.w);
  if (d.lift) liftSheet(d.lift);
  if (d.part) partSheet(d.part);
  if (d.rmenu) { const r = S().routines.find((x) => x.id === d.rmenu); menu(t, [{ label: 'Edit', icon: 'edit', run: () => routineSheet(r.id) }, { label: 'Duplicate', icon: 'copy', run: () => { store.update((s) => s.routines.push({ ...structuredClone(r), id: uid(), name: `${r.name} copy` })); route(); } }, { label: 'Delete', icon: 'trash', danger: true, run: () => { store.update((s) => { s.routines = s.routines.filter((x) => x.id !== r.id); }, 'Delete routine'); route(); undoToast('Routine deleted. Past workouts are kept.'); } }]); }
  if ('tick' in d) tickSet(i, k);
  if ('copy' in d) { const it = S().active.items[i]; const n = it.sets.slice(0, k).filter((x) => !x.warm).length; const p = historyOf(S().workouts, it.ex).at(-1).sets[n]; editSet(i, k, (x) => { x.kg = p.kg; x.reps = p.reps; }); live(); }
  if (d.addset) { store.update((s) => { const it = s.active.items[d.addset]; const l = it.sets.at(-1); it.sets.push({ kg: l?.kg || 0, reps: 0, done: false, warm: false }); }); live(); }
  if (d.warm) { store.update((s) => { const it = s.active.items[d.warm]; const bar = toKg(s.settings.bar[U()], U()); it.sets.unshift(...warmups(it.sets[0].kg, bar, stepFor('barbell', U()))); }); live(); }
  if ('smenu' in d) menu(t, [{ label: S().active.items[i].sets[k].warm ? 'Make it a working set' : 'Make it a warm-up', icon: 'swap', run: () => { editSet(i, k, (x) => { x.warm = !x.warm; delete x.pr; }); live(); } }, { label: 'Remove set', icon: 'trash', danger: true, run: () => { store.update((s) => { s.active.items[i].sets.splice(k, 1); }); live(); } }]);
  if (d.imenu) { const n = +d.imenu; const its = S().active.items; const move = (by) => { store.update((s) => { const a = s.active.items; a.splice(n + by, 0, a.splice(n, 1)[0]); }); live(); }; menu(t, [...(n ? [{ label: 'Move up', icon: 'up', run: () => move(-1) }] : []), ...(n < its.length - 1 ? [{ label: 'Move down', icon: 'down', run: () => move(1) }] : []), { label: 'Swap exercise', icon: 'swap', run: () => pickExercise(([ex]) => { store.update((s) => { const old = s.active.items[n]; s.active.items[n] = makeItem(s, { ex, ...(old.plan || { sets: old.sets.length || 3, min: 8, max: 10, rest: 120 }) }); }); live(); }) }, { label: 'Remove', icon: 'trash', danger: true, run: () => { store.update((s) => s.active.items.splice(n, 1)); live(); } }]); }
  if (d.rest) { if (d.rest === 'skip') rest = null; else { rest.end += +d.rest * 1000; rest.total = Math.max(1, rest.total + +d.rest); rest.rang = false; } tick(); }
});
app.addEventListener('input', (e) => {
  const t = e.target; const { f, i, k } = t.dataset;
  if (!f) return;
  const v = Math.min(5000, Math.max(0, parseFloat(t.value) || 0));
  editSet(i, k, (x, it) => {
    const was = x.kg;
    x[f] = f === 'kg' ? toKg(v, U()) : Math.round(v);
    // Changing one set's weight carries down to the sets below that matched it.
    if (f === 'kg' && !x.warm) it.sets.slice(+k + 1).forEach((y, j) => { if (!y.done && !y.warm && y.kg === was) { y.kg = x.kg; $(`[data-f=kg][data-i="${i}"][data-k="${+k + 1 + j}"]`).value = t.value; } });
  });
  const bar = $(`[data-item="${i}"] [data-bar]`);
  const next = S().active.items[i].sets.find((x) => !x.done);
  if (bar && next && f === 'kg') render(bar, barbell(next.kg, S().settings));
});
app.addEventListener('focusin', (e) => { if (e.target.dataset?.f) e.target.select(); });
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || $('dialog[open]')) return;
  const training = location.hash === '#/live' && S().active; const box = e.target.dataset?.f ? e.target.dataset : null;
  // Enter in a weight or reps box ticks that set; anywhere else it ticks the next one.
  if (e.key === 'Enter' && training && !e.target.closest('button, a')) {
    e.preventDefault(); let i = box ? +box.i : S().active.items.findIndex((it) => it.sets.some((x) => !x.done)); const k = box ? +box.k : S().active.items[i]?.sets.findIndex((x) => !x.done);
    if (i < 0 || S().active.items[i].sets[k].done) return;
    tickSet(i, k); if (!S().active.items[i].sets[k].done) return;
    let n = S().active.items[i].sets.findIndex((x) => !x.done); if (n < 0) { i = S().active.items.findIndex((it) => it.sets.some((x) => !x.done)); n = i < 0 ? -1 : S().active.items[i].sets.findIndex((x) => !x.done); }
    if (box && n >= 0) $(`[data-f="${box.f}"][data-i="${i}"][data-k="${n}"]`)?.focus();
    return;
  }
  if (isTyping(e)) return;
  const key = e.key.toLowerCase();
  if ('1234'.includes(key)) go(['', 'coach', 'history', 'lifts'][key - 1]);
  if (key === 'p') platesSheet();
  if (key === 's' && !training) { if (S().active) go('live'); else { const d = nextDay(S()); const r = nextRoutine(S()); if (d) { store.update((s) => startPlanned(s, s.coach.plan.days.find((x) => x.id === d.id))); go('live'); } else if (r) start(r.id); } }
  if (key === 'a' && training) { e.preventDefault(); pickExercise(addToLive); }
  if (key === 'r' && training && rest) { rest = null; tick(); }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && location.hash === '#/live') keepAwake(); });
function route() {
  applyTheme(S().settings.theme);
  const v = location.hash.split('/')[1] || '';
  if (v !== 'live') lock?.release();
  ({ live, history: historyPage, lifts: liftsPage, coach: () => (location.hash === '#/coach/setup' ? coach.setup() : coach.page()) }[v] || train)();
}
addEventListener('popstate', () => { scrollTo(0, 0); route(); });
addEventListener('store:save-error', () => toast("This browser is out of space, so that wasn't saved. Back up now."));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyTheme(S().settings.theme));
route();
setupTour(TOUR);
registerServiceWorker();
