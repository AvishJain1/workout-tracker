<div align="center">

<img src="icons/icon.svg" width="88" alt="Hundredweight icon">

# Hundredweight

**A lifting log that loads the bar for you, with a coach that plans your weeks and listens when you say how they went.**

Free, works offline, installs to your home screen, and needs no account.

[**Open Hundredweight →**](https://avishjain1.github.io/workout-tracker/)

<img src="docs/screenshots/coach.png" width="760" alt="The coach's plan for the week, and the chat">

</div>

## Why

Workout apps love feeds and subscriptions. In the gym you need three things: what you did last time, what to lift now, and which plates to grab. Hundredweight shows all three on one screen, with the bar drawn in competition plate colours. If you'd like a plan too, its coach writes one from your details and your goal, tells you why it chose each lift, and changes it when you say "make Thursday easier". It all runs on your device.

## Features

**In the gym**
- The next lift is drawn as a loaded barbell, with the plates listed per side
- Last time's numbers sit beside every set: tap to reuse them
- Ticking a set starts the rest timer, with sound, vibration and a big clock
- Warm-up sets worked out from your working weight
- Swap, add or reorder exercises mid-workout; the workout survives a closed tab
- The screen stays awake

**The coach**
- A weekly plan from your age, height and weight, plus whatever else you want to add: experience, days, time, equipment, injuries, what you lift now
- Five goals (muscle, strength, fat loss, athletic, general health), with an optional target lift, weight range or waist size
- Weights worked out from your maxes, which follow what you actually lift. No numbers yet? The first week finds them.
- Three weeks that build, then an easier one
- One plain line on why each exercise and each weight was chosen
- After a session, say if it was too easy, about right, too hard, or if something hurt, and the plan changes
- Type to it: "I only have 30 minutes today", "my shoulder hurts on bench", "swap lunges for step-ups", "I'm travelling, just dumbbells". Every change can be undone.
- Ask it anything about training: 184 written answers, and how to do 75 exercises, found however you word the question, typos included. It's free, works offline and needs no account.

**Progression**
- Hit every rep and the weight goes up next time. Miss twice running and it backs off 10%.
- New records are spotted as you tick the set: heaviest, best estimated max, most reps
- Routines take turns, so the app opens on the next one

**Looking back**
- Each lift has records, a chart of your estimated one-rep max (1RM) and what it means for 3, 5, 8 and 10 reps
- Sets per muscle over four weeks, workouts per week, body weight
- Body measurements, from waist to calf, each with its own chart
- A plate calculator, kilograms or pounds, and any bar weight
- 75 built-in exercises, plus your own
- CSV export, backup and restore, light and dark themes


New here? A guided tour starts the first time you open it, and lives in Settings after that.

## Screenshots

<img src="docs/screenshots/chat.png" width="420" alt="Asking the coach a question">
<img src="docs/screenshots/live.png" width="" alt="A workout in progress with the bar loaded and rest timer running">
<img src="docs/screenshots/train.png" width="420" alt="The next routine">
<img src="docs/screenshots/lift.png" width="420" alt="Strength over time for one lift">
<img src="docs/screenshots/measure.png" width="420" alt="Waist measurements over time">
<img src="docs/screenshots/history.png" width="420" alt="Workout history">
<img src="docs/screenshots/dark.png" width="420" alt="Hundredweight in dark theme">
<img src="docs/screenshots/phone-train.png" width="200" alt="The next routine on a phone">
<img src="docs/screenshots/phone-live.png" width="200" alt="Logging sets on a phone">

## How the coach stays careful

- **Pain:** it takes out the exercises that load the sore area, swaps in others, and points you to a doctor or physio if it goes on. It never says to train through it. Chest pain, fainting or numbness gets one answer: stop, and get medical help.
- **Weight goals:** it won't aim below a body mass index (BMI) of 18.5, and slows down any goal that needs more than about 1% of body weight a week. Under 18s don't get weight or waist targets at all.
- **These rules always run on the device**, before anything else reads the message.

It follows general training principles. It isn't medical advice.

## How the chat works

It isn't an AI. It works out whether you're asking for a change or asking a question, then uses fixed rules for the change or finds the closest written answer. On questions worded in ways it hadn't seen, it got 81% right first time, and in 88% the right answer was among its suggestions. If it doesn't know, it says so.

There are three ways to go further, all optional:

- **The AI in your browser.** Chrome 148 or later on a computer has one built in. It's free and runs on the device, but it needs about 22 GB of free space and a fairly strong computer. Turn it on in **Settings**. It only gets questions the written answers don't cover, never ones about pain, medicines or eating less, and it can't change your plan.
- **Another chatbot.** One press copies a summary of your plan to paste into any chatbot you use. Your age, height and weight are left out.
- **Claude, with your own key.** See below.

## Claude for the chat (optional)

If you add your own Anthropic API key in **Settings**, Claude answers instead, so you can type anything. Then:

- your messages, profile, plan and recent lifts are sent to Anthropic, who keep them for up to 30 days, and each message costs you a little
- the key is stored only in this browser, and never goes into backups or exports
- Claude can only ask for changes the app already knows how to make, and each one is checked first
- messages about pain, illness or fast weight loss are still answered by the rules

It uses Claude Opus 5.6 unless you pick a cheaper model. If its safety filter declines a message, Anthropic's API may hand that message to another Claude model.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `1` `2` `3` `4` | Train, Coach, History, Lifts |
| `S` | Start the next workout, or carry on with this one |
| `P` | Plate calculator |
| `Enter` | In a workout, tick off a set and move to the next |
| `A` | In a workout, add an exercise |
| `R` | In a workout, skip the rest |

To see it full of data, press **Fill with example workouts** on the first screen. One press takes them out again.

## How it's built

Plain HTML, CSS and JavaScript modules, with no framework, build step or dependencies.

```
js/lifts.js      units, plates, estimated max, records, progression (pure logic, tested)
js/gym.js        exercises, routines, workouts, CSV (tested)
js/body.js       profile checks, healthy goals (tested)
js/coach.js      builds the plan, works out weights, makes changes (tested)
js/talk.js       reads changes you ask the coach for (tested)
js/chat.js       decides what a message means, and replies (tested)
js/ask.js        finds the answer that fits a question (tested)
js/know.js       184 written answers     js/words.js  words that mean the same
js/localai.js    the browser's own AI, if it has one (tested)
js/coachroom.js  the coach's screens
js/claude.js     the optional Claude connection (tested)
js/barbell.js    draws the loaded bar
js/charts.js     bar and line charts in SVG
js/app.js        screens, rest timer and events
js/store.js      saving to localStorage, undo and redo
sw.js            offline cache
```

- **Weights are stored in kilograms** and converted for display, so switching units never rewrites your history.
- **Estimated max** uses Epley's formula and ignores sets above 12 reps, where it stops being reliable.
- **Records** need something to beat: the first time you do a lift sets the baseline.

## Limits

- The rest timer can only sound while the app is open. A phone with its screen off may delay it.
- Workouts live in this browser. Use **Settings → Back up** to keep a copy or move to another device.
- The coach can't see your form or feel your joints. Suggested weights follow rules, so change any that look wrong.
- Weights for lifts you haven't logged are guessed from your other lifts, on the low side.

## Run it locally

```bash
git clone https://github.com/AvishJain1/workout-tracker.git
cd workout-tracker
npm start   # serves http://localhost:8080 (needs Python 3)
npm test    # runs the logic tests (Node 20+)
```

There is nothing to install or build. If you change a file, bump `VERSION` in `sw.js` so installed copies update.

Fonts are bundled under the SIL Open Font License; the licence texts are in `fonts/`.
