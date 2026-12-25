// Talks to Claude with the person's own API key. The key is kept in its own localStorage entry on this device:
// it isn't in backups or exports, and it's only ever sent to api.anthropic.com.
const URL_ = 'https://api.anthropic.com/v1/messages';
export const MODELS = { 'claude-opus-5-6': 'Claude Opus 5.6 (best)', 'claude-sonnet-5-6': 'Claude Sonnet 5.6 (cheaper)', 'claude-haiku-5-5': 'Claude Haiku 5.5 (cheapest)' };
export function createClaude(name, storage = globalThis.localStorage) {
  const read = () => { try { return JSON.parse(storage.getItem(name)) || {}; } catch { return {}; } };
  return {
    get on() { return !!read().key; }, get model() { const m = read().model; return MODELS[m] ? m : 'claude-opus-5-6'; }, get ending() { return read().key?.slice(-4) || ''; },
    save(o) { storage.setItem(name, JSON.stringify({ ...read(), ...o })); }, forget() { storage.removeItem(name); },
    /** One question, one checked JSON answer. Throws an Error with a message that can be shown. */
    async ask({ system, messages, schema, effort = 'low', maxTokens = 16000, signal, fetch: get = globalThis.fetch }) {
      const { key } = read(); if (!key) throw new Error('Add an API key in Settings first.'); const model = this.model; const back = !model.includes('haiku'); let res;
      const body = { model, max_tokens: maxTokens, system, messages, output_config: { effort, format: { type: 'json_schema', schema } }, ...(back ? { fallbacks: 'default' } : {}) };
      try { res = await get(URL_, { method: 'POST', signal, headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true', ...(back ? { 'anthropic-beta': 'server-side-fallback-2026-07-01' } : {}) }, body: JSON.stringify(body) }); } catch (e) { if (e.name === 'AbortError') throw e; throw new Error('Couldn\'t reach Claude. Check your connection.'); }
      if (!res.ok) throw new Error({ 401: 'Claude didn\'t accept that API key. Check it in Settings.', 402: 'Your Anthropic account needs credit.', 403: 'That API key isn\'t allowed to do this.', 404: 'Your account can\'t use that model. Pick another in Settings.', 429: 'Too many requests, or you\'ve reached your spend limit. Try again in a minute.', 529: 'Claude is busy. Try again in a minute.' }[res.status] || `Claude couldn't answer (error ${res.status}).`);
      const d = await res.json(); if (d.stop_reason !== 'end_turn') throw new Error(d.stop_reason === 'refusal' ? 'Claude wouldn\'t answer that one.' : 'Claude\'s answer didn\'t come through whole. Try again.');
      try { return JSON.parse(d.content.filter((b) => b.type === 'text').at(-1).text); } catch { throw new Error('Claude\'s answer couldn\'t be read. Try again.'); }
    },
  };
}
