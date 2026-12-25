// What the guided tour says. tour.js does the pointing.
export const TOUR = { key: 'hundredweight.v1', name: 'Hundredweight', when: '#app > *', steps: [
  { on: ['h1'], at: '#/', title: 'Your next workout', text: 'Hundredweight remembers what you did last time and says which workout comes next. The bar shows the plates to load.' },
  { on: ['.btn.primary[data-start]', '[data-start]'], at: '#/', title: 'Start', text: 'Opens the workout. Tick off each set as you finish it, and a rest timer begins.' },
  { on: ['.routine', '.routines', '[data-rmenu]'], at: '#/', title: 'Routines', text: 'Your saved workouts. The three dots let you change one, copy it or delete it.' },
  { on: ['main'], at: '#/coach', title: 'Coach', text: 'Answer a few questions and get a plan that suits you, with the reason for every choice. Then tell it how sessions went, or ask it anything about training, in your own words.' },
  { on: ['main'], at: '#/history', title: 'History', text: 'Every workout you\'ve logged.' },
  { on: ['main'], at: '#/lifts', title: 'Lifts', text: 'Each exercise, your best sets, and whether you\'re getting stronger.' },
  { on: ['[data-do=settings]'], at: '#/', title: 'Settings', text: 'Kilograms or pounds, the plates you own, rest times and backups. This tour is in here too.' },
] };
