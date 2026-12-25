// Profile, goals and the checks that keep them healthy. Pure logic, no DOM. Kilograms and centimetres throughout.
import { oneRep } from './lifts.js';

export const SHAPES = {
  muscle: { name: 'Build muscle', line: 'More size, mostly from sets of 6 to 12.' },
  strength: { name: 'Get stronger', line: 'Heavier squat, press and pull, in low reps.' },
  lean: { name: 'Lose fat', line: 'Keep your muscle while your weight comes down slowly.' },
  athletic: { name: 'Athletic and fit', line: 'Strength, some speed, and single-leg work.' },
  health: { name: 'General health', line: 'The whole body, at an effort you can keep up for years.' },
};
export const LEVELS = { new: 'New to it', some: 'Some experience', experienced: 'Experienced' };
export const KITS = { gym: 'Full gym', dumbbells: 'Dumbbells only', body: 'Bodyweight' };
export const SEXES = { '': 'Rather not say', female: 'Female', male: 'Male' };
export const AREAS = { shoulder: 'Shoulder', elbow: 'Elbow', wrist: 'Wrist', back: 'Lower back', hip: 'Hip', knee: 'Knee', ankle: 'Ankle', neck: 'Neck' };
export const MAIN = { squat: ['back-squat', 'Squat'], bench: ['bench-press', 'Bench press'], deadlift: ['deadlift', 'Deadlift'], press: ['overhead-press', 'Overhead press'], pull: ['pull-up', 'Pull-ups'] };

export const emptyProfile = () => ({ age: null, sex: '', height: null, weight: null, level: 'new', days: 3, minutes: 60, kit: 'gym', bar: false, limits: [], max: {}, pullups: null });
export const emptyGoal = () => ({ shape: 'health', target: { type: 'none' } });

export const bmi = (kg, cm) => kg / (cm / 100) ** 2;
export const HEALTHY = [18.5, 25];
/** The adult healthy range for a height, in kg. */
export const healthyWeights = (cm) => HEALTHY.map((b) => b * (cm / 100) ** 2);
export const growing = (p) => p.age != null && p.age < 18;

/** What's wrong with a profile, as a list of { field, text }. Empty means it can be used. */
export function checkProfile(p) {
  const out = [];
  if (!(p.age >= 10 && p.age <= 100)) out.push({ field: 'age', text: 'Enter an age from 10 to 100.' });
  if (!(p.height >= 120 && p.height <= 230)) out.push({ field: 'height', text: 'Check your height.' });
  if (!(p.weight >= 25 && p.weight <= 350)) out.push({ field: 'weight', text: 'Check your weight.' });
  return out;
}

/** A max from a recent set, by Epley. Sets over 12 reps say little about a max, so they give nothing. */
export const maxFromSet = (kg, reps) => (kg > 0 && reps >= 1 && reps <= 12 ? oneRep(kg, reps) : null);

/** Safe rates in kg a week for a body weight. */
export const RATES = { lose: { usual: 0.005, most: 0.01 }, gain: { new: 0.004, some: 0.0025, experienced: 0.0015, most: 0.005 } };
const LIFT_MONTH = { new: 0.05, some: 0.02, experienced: 0.01 };
const r1 = (n) => Math.round(n * 10) / 10;

/**
 * Looks a goal over. Returns the target that will be used, how fast to go, and anything worth saying.
 * target: { type: 'none' } | { type: 'lift', lift, kg } | { type: 'weight', lo, hi, weeks? } | { type: 'waist', cm }
 * notes: [{ kind: 'stop' | 'care' | 'plan', key, ...numbers }], worded by goalText.
 */
export function checkGoal(p, goal, now = {}) {
  const t = { ...goal.target }; const notes = []; let shape = goal.shape; const say = (kind, key, more = {}) => notes.push({ kind, key, ...more }); const [low, high] = healthyWeights(p.height); const w = p.weight; let rate = null; let weeks = null; let target = t;
  if (growing(p)) { if (t.type === 'weight' || t.type === 'waist') { say('stop', 'growing'); target = { type: 'none' }; } else if (shape === 'lean') say('care', 'growing-lean'); }
  else if (shape === 'lean' && w <= low) { say('stop', 'already-light', { low }); shape = 'health'; if (t.type !== 'lift') target = { type: 'none' }; }
  if (target.type === 'weight') {
    let lo = Math.min(t.lo, t.hi ?? t.lo); let hi = Math.max(t.lo, t.hi ?? t.lo);
    if (lo < low) { say('stop', 'too-low', { low, asked: lo }); lo = low; hi = Math.max(hi, low); }
    // Aiming down is always fine as far as the healthy range. Aiming up past it isn't something to push towards.
    if (hi > w && hi > high * 1.08) { const top = Math.max(high * 1.08, w); if (hi > top) { say('care', 'too-high', { high: top, asked: hi }); hi = top; lo = Math.min(lo, hi); } }
    lo = r1(Math.ceil(lo * 10 - 1e-6) / 10); hi = Math.max(lo, r1(hi)); target = { type: 'weight', lo, hi }; const go = w > hi ? hi - w : w < lo ? lo - w : 0;
    if (!go) say('plan', 'in-range');
    else {
      const down = go < 0; const usual = w * (down ? RATES.lose.usual : RATES.gain[p.level]); const most = w * (down ? RATES.lose.most : RATES.gain.most); weeks = Math.ceil(Math.abs(go) / usual); rate = down ? -usual : usual;
      if (t.weeks > 0) { const asked = Math.abs(go) / t.weeks; if (asked > most) { say('stop', down ? 'too-fast' : 'gain-fast', { asked, usual, weeks }); } else { rate = down ? -asked : asked; weeks = t.weeks; } target.weeks = weeks; }
      say('plan', 'rate', { rate, weeks });
    }
  }
  if (target.type === 'waist') {
    const least = Math.ceil(p.height * 0.42); let cm = t.cm; if (cm < least) { say('stop', 'waist-low', { least }); cm = least; } target = { type: 'waist', cm }; const from = now.waist; const gap = from ? from - cm : 0;
    if (from && gap > 0) { weeks = Math.ceil(gap / 0.5); rate = -0.5; say('plan', 'waist-rate', { rate, weeks }); } else if (from) say('plan', 'in-range');
  }
  if (target.type === 'lift') {
    const have = now.maxes?.[t.lift]; const k = LIFT_MONTH[p.level];
    if (have && t.kg > have) { weeks = Math.ceil((Math.log(t.kg / have) / Math.log(1 + k)) * 4.33); if (weeks > 78) say('care', 'lift-far', { weeks }); else say('plan', 'lift-rate', { weeks, from: have }); } else if (have) say('plan', 'lift-done', { from: have }); else say('plan', 'lift-test');
  }
  return { shape, target, rate, weeks, notes, ok: !notes.some((n) => n.kind === 'stop') };
}
const span = (weeks) => (weeks > 60 ? `about ${Math.round((weeks / 52) * 2) / 2} years` : weeks > 10 ? `about ${Math.round(weeks / 4.33)} months` : `about ${weeks} ${weeks === 1 ? 'week' : 'weeks'}`);
/** Words for a note. kg and cm turn a stored number into the user's unit. */
export function goalText(n, { kg, cm }) {
  switch (n.key) {
    case 'growing': return "You're still growing, so the coach doesn't set weight or waist targets. Eat enough, sleep, and train to get strong. If your weight worries you, talk to a parent or a doctor.";
    case 'growing-lean': return "You're still growing, so this plan builds fitness and strength. It won't ask you to eat less or lose weight.";
    case 'already-light': return `Losing weight wouldn't be good for you. A healthy weight for your height starts at about ${kg(n.low)}, so the plan is for general health instead.`;
    case 'too-low': return `That's below the healthy range for your height, which starts at about ${kg(n.low)}. The target now stops there.`;
    case 'too-high': return `That's a long way above the usual range for your height, so the target stops at ${kg(n.high)}. You can look again when you get there.`;
    case 'too-fast': return `That would mean losing ${kg(n.asked)} a week. Losing that fast costs muscle and rarely lasts. About ${kg(n.usual)} a week is steadier, and gets you there in ${span(n.weeks)}.`;
    case 'gain-fast': return `That would mean gaining ${kg(n.asked)} a week, and most of it wouldn't be muscle. About ${kg(n.usual)} a week gets you there in ${span(n.weeks)}.`;
    case 'rate': return `About ${kg(Math.abs(n.rate))} a week ${n.rate < 0 ? 'down' : 'up'}, so ${span(n.weeks)}. Go by the trend over a few weeks. Single days jump around.`;
    case 'waist-low': return `That's narrower than is healthy for your height, so the target stops at ${cm(n.least)}.`;
    case 'waist-rate': return `Waists change slowly: about ${cm(Math.abs(n.rate))} a week, so ${span(n.weeks)}.`;
    case 'in-range': return "You're already there. The plan is to hold it while you get stronger.";
    case 'lift-rate': return `Your max is about ${kg(n.from)} now. At a normal pace that's ${span(n.weeks)}.`;
    case 'lift-far': return `That's a long road, ${span(n.weeks)} at a normal pace. A nearer number on the way is easier to train for.`;
    case 'lift-done': return `Your max is already about ${kg(n.from)}. Pick a bigger number when you're ready.`;
    case 'lift-test': return 'The first week finds out what you can lift now. Then the coach can say how long it might take.';
    default: return '';
  }
}

/** How body weight has been moving, in kg a week, from the last four weeks. Null without enough to go on. */
export function weightTrend(weights, today) {
  const day = (k) => new Date(`${k}T12:00`).getTime() / 864e5; const now = day(today); const l = weights.filter((x) => now - day(x.day) <= 28 && x.day <= today).map((x) => [day(x.day), x.kg]); if (l.length < 3) return null; const xs = l.map((x) => x[0]); if (Math.max(...xs) - Math.min(...xs) < 10) return null;
  const mx = xs.reduce((a, b) => a + b, 0) / l.length; const my = l.reduce((a, b) => a + b[1], 0) / l.length; return (l.reduce((a, [x, y]) => a + (x - mx) * (y - my), 0) / l.reduce((a, [x]) => a + (x - mx) ** 2, 0)) * 7;
}
/** Something to say about that trend, or null. */
export function trendNote(p, goal, trend, weight) {
  if (trend == null || growing(p)) return null; const [low] = healthyWeights(p.height);
  if (weight <= low && trend < -0.05) return { kind: 'stop', text: "Your weight is at the bottom of the healthy range and still going down. Eat more for now. If you're not trying to lose it, see a doctor." };
  if (trend < -weight * RATES.lose.most) return { kind: 'care', text: "You're losing weight quite fast. Eat a little more: you'll keep more muscle and have more energy to train." };
  if (goal.shape === 'muscle' && trend > weight * RATES.gain.most) return { kind: 'care', text: 'Your weight is going up faster than muscle can. Eating slightly less is fine.' };
  return null;
}
