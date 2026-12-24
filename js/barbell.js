// Draws the bar as you'd load it.
import { h } from './ui.js';
import { loadBar, show } from './lifts.js';

export function barbell(kg, settings, { labels = true } = {}) {
  const unit = settings.unit;
  const bar = settings.bar[unit];
  const total = Math.max(show(kg, unit), bar);
  const { plates, left } = loadBar(total, bar, unit);
  const W = 640; const H = 140; const mid = 70;
  const thick = (p) => (p.size === 1 ? 25 : p.size > 0.7 ? 20 : 13);
  const side = (dir) => {
    let x = W / 2 + dir * 170;
    return plates.map((p) => {
      const t = thick(p); const hgt = 128 * p.size;
      const r = h`<rect class="edge" x="${dir > 0 ? x : x - t}" y="${mid - hgt / 2}" width="${t}" height="${hgt}" rx="4" style="fill:var(--${p.color})"/>`;
      x += dir * (t + 2);
      return r;
    });
  };
  const groups = [];
  for (const p of plates) { const g = groups.find((y) => y.w === p.w); if (g) g.n += 1; else groups.push({ w: p.w, n: 1 }); }
  const text = plates.length ? `${groups.map((g) => (g.n > 1 ? `${g.n} × ${g.w}` : g.w)).join(', ')} each side` : 'Empty bar';
  return h`<svg class="bar" viewBox="0 0 ${W} ${H}" role="img" aria-label="${total} ${unit}: ${text}">
    <rect class="shaft" x="${W / 2 - 170}" y="${mid - 5}" width="340" height="10"/><rect class="shaft" x="6" y="${mid - 8}" width="${W / 2 - 176}" height="16" rx="3"/><rect class="shaft" x="${W / 2 + 170}" y="${mid - 8}" width="${W / 2 - 176}" height="16" rx="3"/>
    <rect class="shaft" x="${W / 2 - 169}" y="${mid - 15}" width="10" height="30" rx="2"/><rect class="shaft" x="${W / 2 + 159}" y="${mid - 15}" width="10" height="30" rx="2"/>
    ${side(-1)}${side(1)}</svg>
    ${labels ? h`<p class="load num">${text}${left ? ` (${left} ${unit} short)` : ''}</p>` : ''}`;
}
