<div align="center">

<img src="icons/icon.svg" width="88" alt="Hundredweight icon">

# Hundredweight

**A lifting log that loads the bar for you.**

Free, works offline, installs to your home screen, and needs no account.

[**Open Hundredweight →**](https://avishjain1.github.io/workout-tracker/)

<img src="docs/screenshots/live.png" width="760" alt="A workout in progress with the bar loaded and rest timer running">

</div>

## Why

Workout apps love feeds, coaches and subscriptions. In the gym you need three things: what you did last time, what to lift now, and which plates to grab. Hundredweight shows all three on one screen, with the bar drawn in competition plate colours.

## Features

**In the gym**
- The next lift is drawn as a loaded barbell, with the plates listed per side
- Last time's numbers sit beside every set: tap to reuse them
- Ticking a set starts the rest timer, with sound, vibration and a big clock
- Warm-up sets worked out from your working weight
- Swap, add or reorder exercises mid-workout; the workout survives a closed tab
- The screen stays awake

**Progression**
- Hit every rep and the weight goes up next time. Miss twice running and it backs off 10%.
- New records are spotted as you tick the set: heaviest, best estimated max, most reps
- Routines take turns, so the app opens on the next one

**Looking back**
- Each lift has records, a chart of your estimated one-rep max (1RM) and what it means for 3, 5, 8 and 10 reps
- Sets per muscle over four weeks, workouts per week, body weight
- Body measurements, from waist to calf, each with its own chart
- A plate calculator, kilograms or pounds, and any bar weight
- 48 built-in exercises, plus your own
- CSV export, backup and restore, light and dark themes

## Screenshots

<img src="docs/screenshots/train.png" width="420" alt="The next routine">
<img src="docs/screenshots/lift.png" width="420" alt="Strength over time for one lift">
<img src="docs/screenshots/measure.png" width="420" alt="Waist measurements over time">
<img src="docs/screenshots/history.png" width="420" alt="Workout history">
<img src="docs/screenshots/dark.png" width="420" alt="Hundredweight in dark theme">
<img src="docs/screenshots/phone-train.png" width="200" alt="The next routine on a phone">
<img src="docs/screenshots/phone-live.png" width="200" alt="Logging sets on a phone">

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `1` `2` `3` | Train, History, Lifts |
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
- Suggested weights follow simple rules. They aren't medical or coaching advice.

## Run it locally

```bash
git clone https://github.com/AvishJain1/workout-tracker.git
cd workout-tracker
npm start   # serves http://localhost:8080 (needs Python 3)
npm test    # runs the logic tests (Node 20+)
```

There is nothing to install or build. If you change a file, bump `VERSION` in `sw.js` so installed copies update.

Fonts are bundled under the SIL Open Font License; the licence texts are in `fonts/`.
