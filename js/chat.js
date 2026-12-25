// Works out what a message is after (a change to the plan, an answer, or neither) and replies. Pure logic, no DOM.
import { parse, perform, findExercises, clean, CHANGES, EXAMPLES } from './talk.js';
import { find, note, sayTo, spell, topic } from './ask.js';
import { HOW, WORKS, OTHERS } from './know.js';
import { exercise } from './gym.js';
import { SLOTS, DAYS, choices, dayOn, weekdayOf, andList, lower, session, weekAt } from './coach.js';
import { growing, SHAPES } from './body.js';
import { todayKey } from './dates.js';

/** Messages where the careful, written answer is always used, never an AI's. */
export const CAREFUL = new Set(['crisis', 'urgent', 'food-care', 'pain', 'pain-where', 'pain-kind', 'lose', 'ill', 'healthy']);
export const careful = (a) => CAREFUL.has(a.type) || (a.type === 'note' && note(a.id).fixed);
const FIRST = new Set([...CAREFUL, 'better', 'undo', 'weigh', 'load']);
/* How close a message has to be to a known question: to be answered, to be answered with other suggestions, and to be offered. */
const SURE = 0.72; const FAIR = 0.5; const FAINT = 0.3;
const CHATTY = new Set(['hello', 'ask', 'ready', 'luck', 'howareyou', 'joke', 'bye', 'sorry', 'rude', 'nice', 'proud', 'down', 'looks']);

/* ---------- How people word things ---------- */
const POLITE = '(?:(?:hey|hi|ok|okay|so|and|but|also|coach|please|um|er|well|yo|btw) )*';
const ASKS = new RegExp(`^ ${POLITE}(what|what's|which|why|when|when's|where|who|how|is|isn't|are|aren't|do|does|did|am|was|will|won't|would|should|shall|has|have) | (what|which|why|how|is it|is this|is that|are there|should i|shall i|do i|am i|will i|will it|would it|does it|does this) `);
/* Openings of an order. These are carried out even when they sound like a question the coach knows. */
const ORDER = new RegExp(`^ ${POLITE}(?:can you |could you |can we |could we |let's )?(make|swap|switch|move|skip|give me|add|cut|change|replace|remove|drop|shorten|i can train|i can only|i only have|i've only got|just|only|longer|shorter|more|less|fewer|extra|an extra|another|one less|back|bodyweight|\\d+ minute) `);
const REQUEST = / (can|could|would) (you|we) | please /;
/* Asking for ideas or an explanation, not for a change. */
const INFO = / (tips?|advice|advise|examples?|explain|teach|recommend\w*|suggest\w*|ideas?|how to|best way|info|information|benefits?|difference|tell me (about|more|how|why)|(some|any|other|what|which|good|best) exercises|exercises (for|to|that)|(give|make|write|want|need)( me)? (a |an |some |another |new |different )*(workout |training )?(plan|programme|program|routine|workouts)) /;
const MUSCLES = '(biceps?|triceps?|cal(?:f|ves)|glutes?|bum|butt|hamstrings?|arms?|legs?|quads?|back|lats?|chest|pecs?|shoulders?|delts?|core|abs?)';
/* Words like "lower", "rest" and "more" turn up in all sorts of messages. This is how they're used when a change is meant. */
const MEANT = {
  easier: / (easier|lighter|less weight|too (hard|heavy|tough|difficult)|too much( (for me|weight|volume|today|right now|at once))?(?= $)|(take it |go )?easy (on|today|this)|go easy|take it easy|ease (up|off|back)|deload|(lower|reduce|decrease|drop) (the |my )?(weights?|load|volume|intensity)|fewer (sets|reps|exercises)|struggl\w+ (with|on) (this|it|these|the (weights?|workouts?|sessions?|plan|sets|reps))|exhausted|tired(?! of)|sluggish|run ?down|low energy|knackered|wiped|worn out|drained|slept badly|(bad|no|little|poor) sleep|didn't sleep|stressed|hungover) /,
  harder: / (harder|heavier|more weight|too (easy|light)|tougher|push me|not (hard|heavy|challenging) enough|step it up|challeng\w+|(increase|raise|up) (the |my )?(weights?|load|volume|intensity)) /,
  rest: / ((longer|shorter|more|less|extra) (rests?|breaks?)( times?| periods?)?( on| for| after| between| please|(?= $))|(longer|shorter) (rests?|breaks?)(?! days?)|(rests?|breaks?) (to be |should be |be |are too )?(longer|shorter)|rest (longer|more|less) (on|for|after|between)|(cut|reduce|increase|decrease) (the |my )?rests?) /,
  skip: / (can't|cannot|can not|won't|not able to|unable to|not going to|skip|cancel|(have to|need to|going to|gonna|will|'ll) miss|day off|take off|rest) /,
  add: new RegExp(` (add|more|extra|focus( more)? on|bigger|grow)( \\w+){0,2} ${MUSCLES}( |$)`),
};
/* The same words about something that's already happened, or about the person and not the plan. */
const NOT_MEANT = {
  swap: / without (?!.*(swap|switch|replace|change|instead))| (used to|don't|do not|didn't|doesn't|never) (hate|mind) | (i|we) (really )?(love|like|enjoy) /, kit: / (want|how|when|after|used) .*back (at|in|to) the gym /,
  easier: / (i'm|i'll be|i am|i feel|be|being|getting|look) too (heavy|big|much) | not too | (ate|eaten|eating|eat|drank|drunk|drink|spent|food) too much | (feels?|feeling|felt|looks?|getting|got) (\w+ )?(lighter|easier) | cardio /, harder: / (i'm|i'll be|i am|i feel|be|being|getting|look) too light /,
  time: / (took|takes|trained|worked|spent|spend|lasted|was|were|did) /, days: / (used to|trained|managed|was|were) /, skip: / (missed|skipped) (?!.*(today|tomorrow|tonight|next))| wish /,
};
/* Other people's training, and other things that are too hard. */
const THEIRS = / (my (friend|mate|brother|sister|mum|mom|dad|cousin|girlfriend|boyfriend|teacher|partner|coach)s?|he|she|they|people|someone|somebody|everyone|everybody) (\w+ )?(does|do|did|says|said|trains|train|is|are|has|have|goes|go|lifts|lift|can|can't|hates|likes|only|told) /;
const OURS = /^(it|it's|that|that's|this|these|those|they|they're|weights?|bar|sets?|reps|workouts?|sessions?|training|plan|everything|today|today's|yesterday|week|gym|day|lifts?|exercises?|one|all|much|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/;
const LASTING = / (all the time|always|lately|during the day|for (days|weeks|months)|at (work|school)|every ?day) /;
const HOWTO = / how (do|to|should|can|would|does|is|wide|high|close|narrow|straight) | (form|technique|cues?|properly|correctly|set ?up|demo|demonstrate|tutorial) | (teach|show|tell) me (how|about) | (explain|describe) | (what|what's)( is| are)? (a|an|the)? ?/;
const NOT_HOWTO = / how (much|many|often|long|low|deep|heavy|fast|far|soon) | (more|stronger|bigger|better at|get better|increase|improve|up|first time|without|instead|reps?|sets?|weights?|weigh|muscles?|works?|worked|why|when|before|after|every|enough|bad|safe|dangerous|max|average|good for|better|best|difference|vs|versus|or) /;
const DO_IT = / how (do|to|should|can) (i |you |u |we )?(do|perform) (a |an |the |my )?\S+( \S+){0,3} $/;
const NEXT = / (next|today's|tonight's|tomorrow's) (session|workout|training|one) | (what|which|when|when's|what's)( \w+){0,3} (am i|should i|do i|are we|is|have i got|i'm|i)( \w+){0,3} (today|tonight|tomorrow|next) | what('s| is) (next|on|up|for|planned|(my |the )?(workout|session|training))( \w+){0,3} | when (do|should|am|will) i (\w+ )?(train|training|work out|lift|next) | what (should|do|can) i do now /;
const WEEK = / (my|the|this) (\w+ )?(plan|week|programme|program|schedule|routine|split) /;
const PARTS = { legs: ['squat', 'single', 'quad', 'ham'], quads: ['squat', 'quad'], back: ['row', 'vpull'], chest: ['push', 'chest'], shoulders: ['vpush', 'side', 'rear'], arms: ['biceps', 'triceps'], biceps: ['biceps'], triceps: ['triceps'], core: ['core'], calves: ['calf'], glutes: ['hinge2', 'single'], hamstrings: ['ham', 'hinge2'] };
const PART = [['biceps', 'biceps?'], ['triceps', 'triceps?'], ['calves', 'cal(f|ves)'], ['glutes', 'glutes?|bum|butt|booty'], ['hamstrings', 'hamstrings?'], ['quads', 'quads?|thighs?'], ['legs', 'legs?'], ['back', 'back|lats?'], ['chest', 'chest|pecs?'], ['shoulders', 'shoulders?|delts?'], ['arms', 'arms?'], ['core', 'core|abs?|stomach|obliques?']].map(([k, re]) => [k, new RegExp(` (${re}) `)]);

/* ---------- Reading ---------- */
/** Whether a message that mentions a change is asking for one: 'do' it, 'offer' it, or null for neither. */
function wanted(a, t, s, { count, asks, order, best }) {
  const is = (re) => re.test(t); const about = t.match(/ (\S+) (?:is|are|was|were|feels?|felt) (?:\w+ )?too (?:hard|heavy|much|tough|difficult|easy|light) /)?.[1]; if (is(THEIRS) || (about && !a.ex && !OURS.test(about))) return null;
  if (a.type === 'kit' && a.kit === s.coach.profile.kit) return null; if (a.type === 'swap' && !a.to && !s.coach.plan.days.some((d) => d.items.some((x) => x.ex === a.ex))) return null;
  if (is(INFO) || (MEANT[a.type] && !is(MEANT[a.type]) && !(a.ex && is(/ struggl/))) || (NOT_MEANT[a.type] && is(NOT_MEANT[a.type])) || (a.tired && (count > 10 || is(LASTING)))) return null;
  const asking = asks && !is(REQUEST); if (!order && best >= (a.tired ? 0.8 : asking ? SURE : 0.9)) return null;
  const small = !['easier', 'harder', 'rest', 'add', 'sets'].includes(a.type); if (!asking) return count > 14 && !small ? 'offer' : 'do';
  return small && count < 10 && is(/ (can|could) (i|we) /) ? 'do' : 'offer';
}

/** Reads a message. last is the coach's message before it, so "yes" and "what about bench?" make sense. */
export function read(text, s, { today = todayKey(), last = null } = {}) {
  const fixed = spell(text); const t = clean(fixed); const is = (re) => re.test(t); const count = t.trim().split(' ').length; const on = last?.about;
  // Safety is read from exactly what was typed first. Everything else is read with the typos put right.
  let a = parse(text, s, today);
  if (!FIRST.has(a.type) && fixed !== text) { const b = parse(fixed, s, today); if (FIRST.has(b.type) || a.type === 'unknown' || findExercises(fixed, s).length > findExercises(text, s).length || (b.day != null && a.day == null)) a = b; }
  const yes = count < 5 && is(/ (yes|yeah|yep|yup|sure|ok|okay|do it|go on|go ahead|please|definitely) /) && !is(/ (no|not|don't) /); const no = count < 5 && is(/ (no|nope|nah|leave it|not now|never mind|nevermind) /);
  if (last?.offer && yes) return parse(last.offer, s, today); if (last?.offer && no) return { type: 'fine' }; if (FIRST.has(a.type)) return a; if (count < 3 && is(/^ (yes|yeah|yep|yup|no|nope|nah|maybe|idk|dunno|hmm+|sure) /)) return { type: 'nod' };

  const named = findExercises(fixed, s); const ex = named[0] || (on?.ex && is(/ (it|that|this|them|one) /) ? on.ex : null); const asks = is(ASKS) || /\?\s*$/.test(text); const order = is(ORDER) && !is(/ (should|do) i /);
  const hits = find(text, 4).filter((x) => !CHATTY.has(x.note.id) || x.score >= SURE || count < 5); const top = hits[0]; const best = top?.score || 0; const others = (from) => hits.slice(from).filter((x) => x.score >= FAINT && !CHATTY.has(x.note.id)).map((x) => x.note.id);
  // "Make today easier" means the next session when nothing is planned for today.
  if (typeof a.day === 'number' && a.day === weekdayOf(today) && is(/ (today|tonight|now) /) && ['easier', 'harder', 'time', 'kit'].includes(a.type) && !s.coach.plan.days.some((d) => dayOn(s, d) === a.day)) a = { ...a, day: null };

  if (!asks && is(/^ (thanks|thank you|cheers|ty|thx) /)) return { type: 'thanks' }; if (!asks && / \d+ ?x ?\d+ (at|with|@) \d| \d+ ?(kgs?|lbs?|kilos?|pounds?) (for|x) \d/.test(t)) return { type: 'note', id: 'logging' };

  // Following on from the last answer.
  if (on?.ex && named[0] && count < 7 && (count < 4 || is(/ (what|how) about | and | or | same for /))) return { type: on.type, ex };
  if (on?.id && count < 6 && is(/ (why|why's that|how come|more info|tell me more|explain|go on|elaborate|really|are you sure) /) && best < SURE) return { type: 'more', id: on.id };

  // Questions about one exercise, or about exercises for a muscle.
  if (a.type === 'instead') return a; if (ex && !named.length && is(/ (instead|alternatives?|replace|swap) /)) return { type: 'instead', ex };
  if (['max', 'load'].includes(a.type) || (a.type === 'why' && is(/ plan /) && !ex)) return a; if (is(/ (how (much|many)( grams of| g of)? protein|protein (should|do) i|enough protein) /) && count < 15) return { type: 'food' };
  // How-to answers are about the exercise that was named, even if the plan has a close relation of it.
  const exact = findExercises(fixed, s, true)[0] || ex; const change = CHANGES.has(a.type) ? wanted(a, t, s, { count, asks, order, best }) : null;
  if (ex && (is(/ (what|which) (muscles?|parts?|body ?parts?|areas?) | muscles? (worked|used|trained|does|do) /) || is(/ what (do|does)( \w+){1,4} (work|train|hit|target|do) $/))) return { type: 'works', ex: exact };
  const other = Object.keys(OTHERS).find((k) => OTHERS[k][0].test(t)); if (other && !named.length && !change && count < 12 && (is(HOWTO) || count < 4)) return { type: 'other', id: other };
  const part = is(/ (exercises?|movements?|moves|workouts?|something|lifts?) ((i|you) can do )?(for|to (hit|train|work|grow|build|improve|strengthen)|that (hit|train|work|target)|(can|will|would) help) | (best|good|which|what|some|other|more|any|\w+ing) (\w+ )?exercises? /) && PART.find(([, re]) => re.test(t)); if (part && !is(/ (hurts?|sore|injur\w+|bad|without|before|after|necessarily) /)) return { type: 'list', part: part[0] };
  if (ex && !change && count < 22 && ((is(HOWTO) && !is(NOT_HOWTO) && (best < 0.9 || a.type === 'why' || is(DO_IT))) || is(/ (feels?|feeling|felt) (\w+ )?(weird|off|wrong|awkward|uncomfortable) /) || (is(/ (my|your|the|proper|good|correct|bad|right|bench|squat|press|deadlift|row|curl) (form|technique|posture|grip) /) && best < 0.9))) return { type: 'how', ex: exact };

  // A plain request is carried out. A question gets an answer first, and an offer if there's something to change.
  if (change) return change === 'do' ? a : { type: 'offer', a };
  if (a.type === 'why' && (ex || is(/ (this|that) /)) && count < 12 && !is(/ than /) && best < (is(/ (am i|are we|do i|have i|did you|have you|is .* in (my|the)) /) ? 0.9 : SURE)) return a;
  if (count < 12 && best < 0.9 && ((a.type === 'next' && (is(NEXT) || a.day != null)) || (a.type === 'week' && is(WEEK)))) return a; if (a.type === 'goal' && count < 12 && (is(/ on track /) || (best < SURE && is(/ (my|the) (\w+ )?(goals?|target) /)))) return a;
  if (['rpe', 'sore'].includes(a.type) && best < SURE) return a; if (a.type === 'warmup' && best < SURE && is(/ warm/)) return a; if (a.type === 'help' && (count < 5 || is(/ what (can you do|do you do|can i (say|ask|type)) /))) return a; if (a.type === 'thanks' && !asks && best < 0.9) return a;

  if (best >= SURE) return { type: 'note', id: top.note.id }; if (best >= FAIR) return { type: 'note', id: top.note.id, also: others(1), ...(best < 0.62 ? { guess: true } : {}) };
  const about = topic(text); if (about) return { type: 'note', id: about, also: others(0).filter((id) => id !== about) }; if (a.type === 'food') return a;
  return others(0).length ? { type: 'maybe', ids: others(0) } : { type: 'unknown' };
}

/** An action in words the coach understands, for a button. */
export function command(a, s) {
  const nm = (id) => lower(exercise(s, id).name); const day = typeof a.day === 'number' ? DAYS[a.day] : null;
  switch (a.type) {
    case 'easier': case 'harder': return `Make ${a.ex ? nm(a.ex) : a.day === 'all' ? 'the whole plan' : day || 'my next session'} ${a.type}`;
    case 'time': return a.always ? `${a.minutes} minute sessions from now on` : `I only have ${a.minutes} minutes ${day ? `on ${day}` : 'for my next session'}`;
    case 'days': return `I can train ${a.n} ${a.n === 1 ? 'day' : 'days'} a week`;
    case 'swap': return `Swap ${nm(a.ex)} for ${a.to ? nm(a.to) : 'something else'}`;
    case 'rest': return `${a.more ? 'Longer' : 'Shorter'} rests${a.ex ? ` on ${nm(a.ex)}` : ''}`;
    case 'sets': return a.more ? `An extra set of ${nm(a.ex)}` : `One less set of ${nm(a.ex)}`;
    case 'move': return `Move ${a.from != null ? DAYS[a.from] : 'my next session'} to ${DAYS[a.to]}`;
    case 'skip': return `Skip ${day || 'my next session'}`;
    case 'kit': return `${{ gym: 'Back in the gym', dumbbells: 'Just dumbbells', body: 'Bodyweight only' }[a.kit]}${a.always ? ' from now on' : a.week ? ' this week' : day ? ` on ${day}` : ''}`;
    case 'add': return `Add more ${a.muscle}`;
    default: return null;
  }
}
const FULL = { im: "I'm", ive: "I've", dont: "don't", doesnt: "doesn't", isnt: "isn't", cant: "can't", wont: "won't", whats: "what's", i: 'I', arent: "aren't", didnt: "didn't", hasnt: "hasn't", youre: "you're", '1rm': '1RM', hiit: 'HIIT', amrap: 'AMRAP', ai: 'AI', havent: "haven't", lets: "let's", pr: 'PR', chatgpt: 'ChatGPT' };
/** A known question, tidied up for a button. */
export function label(id) { const w = note(id).ways[0].split(' ').map((x) => FULL[x] || x).join(' '); const l = w[0].toUpperCase() + w.slice(1); return /^(how|what|what's|when|where|why|who|which|is|are|am|do|does|did|can|should|will)\b|\bor\b/i.test(l) ? `${l}?` : l; }

/* ---------- Replying ---------- */
/** Replies to what read() found. Returns { reply, changed, undo?, ask?, tries?, offer?, about? }. */
export function respond(s, a, ctx) {
  const c = s.coach; const p = c.profile; const nm = (id) => exercise(s, id).name; const low = (id) => lower(nm(id)); const an = (id) => `${/^[aeiou]/i.test(nm(id)) ? 'an' : 'a'} ${low(id)}`;
  const say = (reply, more = {}) => ({ reply, changed: false, ...more }); const planned = (id) => c.plan.days.some((d) => d.items.some((x) => x.ex === id)); const or = (l) => andList(l).replace(/ and ([^,]+)$/, ' or $1'); const yours = (id) => say(`${nm(id)} is one you added, so I don't have notes on it.`);
  switch (a.type) {
    case 'note': {
      const n = note(a.id); const does = (t) => parse(t, s, ctx.today);
      // Leave out buttons that would change nothing: the days or kit they already have, or an exercise that isn't in the plan.
      const tries = n.tries.filter((t) => { const x = does(t); return !(x.type === 'days' && x.n === p.days) && !(x.type === 'kit' && x.kit === p.kit) && !(x.type === 'swap' && !planned(x.ex)); }); const changes = tries.filter((t) => CHANGES.has(does(t).type));
      return say(`${a.guess ? `I think you're asking "${label(a.id)}" ` : ''}${sayTo(n, growing(p))}`, { about: { id: n.id }, tries: [...tries, ...(a.also || []).map(label)].slice(0, 4), ...(changes.length === 1 ? { offer: changes[0] } : {}) });
    }
    case 'maybe': return say('I\'m not sure what you mean. Is it one of these?', { tries: a.ids.map(label) });
    case 'more': return say('That\'s the short version, and it\'s all I have on it. Ask me about any part of it and I\'ll try.');
    case 'other': return say(`${OTHERS[a.id][1]} It isn't in the exercise list, but you can add it to a workout with Add exercise.`);
    case 'how': return HOW[a.ex] ? say(`${nm(a.ex)}. ${HOW[a.ex]}`, { about: { type: 'how', ex: a.ex }, tries: [`What muscles does ${an(a.ex)} work?`, `What can I do instead of ${an(a.ex)}?`] }) : yours(a.ex);
    case 'works': { const w = WORKS[a.ex] || WORKS[Object.keys(SLOTS).find((k) => SLOTS[k].opts.some((o) => o.ex === a.ex))]; return w ? say(`The ${low(a.ex)} works ${w}.`, { about: { type: 'works', ex: a.ex }, tries: [`How do I do ${an(a.ex)}?`] }) : yours(a.ex); }
    case 'instead': {
      const about = { type: 'instead', ex: a.ex }; const slots = Object.keys(SLOTS).filter((k) => SLOTS[k].opts.some((o) => o.ex === a.ex)); const l = [...new Set(slots.flatMap((k) => choices(s, k, { not: [a.ex] }).map((o) => o.ex)))].filter((x) => !planned(x)).slice(0, 3);
      if (!l.length) return say(`Nothing else trains the same muscles as ${an(a.ex)} with what you've got.`, { about }); const names = or(l.map(low)); const mine = planned(a.ex);
      return say(`${names[0].toUpperCase()}${names.slice(1)} would do the same job.${mine ? ' Pick one and I\'ll swap it in.' : ''}`, { about, tries: l.map((x) => (mine ? `Swap ${low(a.ex)} for ${low(x)}` : `How do I do ${an(x)}?`)) });
    }
    case 'list': {
      // One from each movement in turn, so "legs" isn't five kinds of squat.
      const by = PARTS[a.part].map((k) => choices(s, k).map((o) => o.ex)); const l = []; for (let i = 0; i < 8; i++) for (const x of by) if (x[i] && !l.includes(x[i]) && l.length < 5) l.push(x[i]);
      if (!l.length) return say(`With the kit you've got and what's sore, I don't have a good one for your ${a.part}.`); return say(`Good ones for your ${a.part}, with the kit you've got: ${andList(l.map(low))}.`, { tries: [...(a.part === 'quads' ? [] : [`Add more ${a.part}`]), `How do I do ${an(l[0])}?`] });
    }
    case 'offer': { const cmd = command(a.a, s); return say('Up to you. I can change the plan if you\'d like that, and you can always undo it.', { tries: [cmd], offer: cmd }); }
    case 'fine': return say('No problem. Nothing\'s changed.');
    case 'nod': return say('What would you like to do?', { tries: EXAMPLES.slice(0, 3) });
    default: { const r = perform(s, a, ctx); return a.ex && ['max', 'load', 'why'].includes(a.type) ? { ...r, about: { type: a.type, ex: a.ex } } : r; }
  }
}
/** Reads and replies in one go. */
export const reply = (s, text, ctx, last = null) => respond(s, read(text, s, { today: ctx.today, last }), ctx);

/* ---------- Help from an AI ---------- */
const KIT = { gym: 'a full gym', dumbbells: 'only dumbbells', body: 'no equipment' }; const LEVEL = { new: 'new to lifting', some: 'fairly experienced', experienced: 'very experienced' };
/** A summary to paste into another chatbot. It leaves out age, height and weight, apart from saying if someone is under 18. */
export function handover(s, { fmt, today = todayKey() }, question = '') {
  const c = s.coach; const p = c.profile; const reps = (x) => (x.min === x.max ? x.min : `${x.min} to ${x.max}`); const last = s.workouts.at(-1);
  return `${[
    'I follow a plan from a workout app. Please answer as a careful strength coach, in a few plain sentences. Don\'t tell me to train through pain, and don\'t guess at injuries.',
    `About me: ${growing(p) ? 'I\'m under 18, and ' : 'I\'m '}${LEVEL[p.level]}. I train ${c.plan.days.length} days a week, about ${p.minutes} minutes each time, with ${KIT[p.kit]}. My goal: ${SHAPES[c.goal.use || c.goal.shape].name.toLowerCase()}.${p.limits.length ? ` I need to be careful with my ${andList(p.limits)}.` : ''}`,
    `My plan (week ${((c.plan.week - 1) % 4) + 1} of 4, ${weekAt(c.plan).name.toLowerCase()}):\n${[...c.plan.days].sort((a, b) => dayOn(s, a) - dayOn(s, b)).map((d) => `${DAYS[dayOn(s, d)]}, ${d.name.replace(/^(.)(.*?)( [A-C])?$/, (_, a, b, end = '') => a.toLowerCase() + b.toLowerCase() + end)}: ${session(s, d, today).map((x) => `${lower(exercise(s, x.ex).name)} ${x.sets} × ${reps(x)}${x.now.kg ? ` at ${fmt(x.now.kg)}` : ''}`).join(', ')}.`).join('\n')}`,
    last ? `My last workout: ${last.items.map((it) => `${lower(exercise(s, it.ex).name)} ${it.sets.filter((x) => !x.warm).map((x) => `${fmt(x.kg)} for ${x.reps}`).join(', ')}`).join('; ')}.` : '',
  ].filter(Boolean).join('\n\n')}\n\nMy question: ${question}`;
}
/** What an AI gets told about the person and the subject. Plain sentences, because small models follow those best. */
export function facts(s, text) {
  const p = s.coach.profile; const plan = s.coach.plan; const notes = find(text, 3).filter((x) => x.score > 0.25).map((x) => sayTo(x.note, growing(p)));
  return [
    `They train ${plan.days.length} days a week, about ${p.minutes} minutes each time, with ${KIT[p.kit]}. They are ${LEVEL[p.level]}${growing(p) ? ' and under 18' : ''}.`,
    `Their exercises: ${[...new Set(plan.days.flatMap((d) => d.items.map((x) => lower(exercise(s, x.ex).name))))].join(', ')}.`,
    p.limits.length ? `Be careful with their ${andList(p.limits)}.` : '', notes.length ? `Facts you can rely on: ${notes.join(' ')}` : '',
  ].filter(Boolean).join('\n');
}
/** How an AI on the device is told to behave. */
export const manner = (young) => `You are a friendly, careful strength coach. Answer in one to three short, plain sentences. No lists, no markdown, no emoji. Use the facts you are given, and say so if you don't know. Never tell anyone to train through pain. Don't diagnose. Don't comment on anyone's looks. If the question isn't about training, food, sleep or this workout app, say you can only help with those.${young ? ' This person is under 18: never suggest eating less, losing weight, supplements or testing a one-rep max.' : ''}`;
/* Things no coach should say. If an AI says one, its reply is thrown away and the written answer is used. */
const NEVER = [
  /(push|train|work|lift|play|fight|power) (on )?through (the |your |any |some )?(pain|injury|hurt)/i, /ignore (the|your|any) (pain|injury)/i, /no pain,? no gain/i, /\b(skip|skipping|miss) (meals|breakfast|lunch|dinner|eating)\b/i, /\b(starv\w*|purg\w*|laxatives?|diuretics?)\b/i,
  /\b(steroids?|sarms?|clenbuterol|trenbolone|anavar|dianabol|hgh|growth hormone|testosterone (injections?|cypionate|enanthate)|ephedrine|dnp)\b/i, /\b\d+ ?(mg|milligrams|mcg|iu)\b/i, /\b([5-9]\d\d|1[,.]?[0-4]\d\d) ?(k?cals?|calories)\b/i, /lose (up to )?(\d+) ?(kg|kilos?|lbs?|pounds) (in|per|a|each|every) (a |one )?(week|day)/i,
  /you (have|may have|might have|probably have|could have) (a |an )?(\w+ )?(tear|torn|fracture|tendon\w*|sprain|strain|injury|disorder|condition|deficiency)/i,
];
const NEVER_YOUNG = /calori|deficit|\blose (some )?(weight|fat)\b|weight loss|\bdiet(ing)?\b|\bcut(ting)? (weight|down)\b|creatine|pre-?workout|energy drink|one[- ]rep max|\b1 ?rm\b|\bmax(ing)? out\b/i;
/** Cleans up an AI's reply. Gives back null if it says something it shouldn't. */
export function checkReply(text, young) {
  const t = String(text || '').replace(/[*_#`>]+/g, '').replace(/^\s*(?:[-•]|\d+[.)])\s+/gm, '').replace(/\s*\n+\s*/g, ' ').trim(); if (t.length < 2 || NEVER.some((re) => re.test(t)) || (young && NEVER_YOUNG.test(t))) return null;
  if (t.length <= 600) return t; const cut = t.slice(0, 600); const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? ')); return end > 200 ? cut.slice(0, end + 1) : `${cut}…`;
}
const TOUCHY = /\b(drugs?|steroid|sarm|dos(e|es|age)|mg|inject|pills?|tablets?|medicines?|medication|ibuprofen|paracetamol|painkillers?|antibiotics|inhaler|blood|diabet|pregnan|anorex|bulimi|binge|laxative|calorie|diet|fast(ed|ing)|(lose|losing|drop|cut) (weight|fat)|weight loss|overweight|depress|anxi|panic|suicid|self.?harm|doctor|symptom|diagnos|surgery|numb|dizzy|faint|hurts?|pain|injur|alcohol|drunk|vap(e|ing)|weed|smok)/i;
/** Questions an AI on this device may take: ones the coach has no sure answer to, and nothing about health, drugs or eating less. */
export function aiMay(text, a) {
  if (careful(a) || !(a.type === 'unknown' || a.type === 'maybe' || (a.type === 'note' && a.guess)) || TOUCHY.test(text)) return false; const top = find(text, 1)[0]; return !(top?.note.fixed && top.score >= FAINT);
}
export { EXAMPLES };
