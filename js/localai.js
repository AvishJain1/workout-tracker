// The AI that's built into some browsers, such as Chrome on a computer. It runs on the device and costs nothing.
// Off until someone turns it on in Settings. The choice is kept on this device and isn't part of backups.
const TEXT = [{ type: 'text', languages: ['en'] }]; const OPTIONS = { expectedInputs: TEXT, expectedOutputs: TEXT, samplingMode: 'predictable' };
export function createLocal(name, { storage = globalThis.localStorage, model = () => globalThis.LanguageModel } = {}) {
  let state = 'none'; const wanted = () => { try { return storage.getItem(name) === 'on'; } catch { return false; } };
  /** Asks the browser. 'none' means this browser has no AI, 'unavailable' that the device can't run it, 'downloadable' that it needs fetching first. */
  async function check() { const M = model(); try { state = M?.availability ? await M.availability(OPTIONS) : 'none'; } catch { state = 'unavailable'; } return state; }
  return {
    check, get state() { return state; }, get wanted() { return wanted(); }, get on() { return wanted() && state === 'available'; },
    /** Has to follow a click, because the browser may need to download it. progress gets a number from 0 to 1. */
    async turnOn(progress, signal) {
      const M = model(); if (!M?.create) throw new Error('This browser doesn\'t have a built-in AI.');
      const s = await M.create({ ...OPTIONS, signal, monitor(m) { m.addEventListener('downloadprogress', (e) => progress?.(Math.min(1, e.loaded / (e.total || 1)))); } }); s.destroy?.(); state = 'available'; storage.setItem(name, 'on');
    },
    turnOff() { storage.removeItem(name); },
    /** One question, one plain-text answer. Gives up after a while, so a slow computer doesn't leave someone waiting. */
    async ask({ system, history = [], text, signal, wait = 45000 }) {
      const stop = new AbortController(); const end = () => stop.abort(); const timer = setTimeout(end, wait); signal?.addEventListener('abort', end); let s = null;
      try { s = await model().create({ ...OPTIONS, initialPrompts: [{ role: 'system', content: system }, ...history], signal: stop.signal }); return await s.prompt(text, { signal: stop.signal }); } finally { clearTimeout(timer); signal?.removeEventListener('abort', end); s?.destroy?.(); }
    },
  };
}
