// Grani che nascono e crescono nel liquido, e curva di raffreddamento con cursore. SVG.
import { sezione, curva, solido, TM, TS } from '../fisica/metallo-gela.js';
const f1 = x => x.toFixed(1), TINTE = ['#aeb8bd', '#8f9ba1', '#c5cdd0', '#7f8b91', '#9dabb0', '#b9b4a6', '#889aa8'];
// Un quadrato di 10 mm. x: tempo da 0 a 1; d: grano; difetto: pori, grumi
export function campo(X, Y, L, d, seme, x, { pori, grumi, vuoto } = {}) {
  const k = L / 100, s = solido(x), P = [`<clipPath id="cgr${X | 0}"><rect x="${X}" y="${Y}" width="${L}" height="${L}"/></clipPath><rect x="${X}" y="${Y}" width="${L}" height="${L}" fill="${x >= TS ? '#3c4448' : '#e08a35'}"/><g clip-path="url(#cgr${X | 0})">`];
  if (s > 0) sezione(d, seme).forEach(({ s: c, p }, j) => {
    const rit = (j * 37 % 100) / 100 * .16, u = Math.max(0, Math.min(1, (s - rit) / (1 - rit))); if (!u || !p.length) return; const q = p.map(([a, b]) => [X + (c[0] + (a - c[0]) * u) * k, Y + (c[1] + (b - c[1]) * u) * k]), cx = X + c[0] * k, cy = Y + c[1] * k;
    if (u >= .99) P.push(`<path d="M${q.map(z => f1(z[0]) + ' ' + f1(z[1])).join('L')}Z" fill="${TINTE[j % 7]}" stroke="#2a3033" stroke-width=".7"/>`);
    else { const r = Math.min(...q.map(z => Math.hypot(z[0] - cx, z[1] - cy))) * 1.15 + .6, a = j * 1.3 % 1.57; let t = ''; for (let b = 0; b < 4; b++) { const w = a + b * Math.PI / 2, ux = Math.cos(w), uy = Math.sin(w); t += `M${f1(cx)} ${f1(cy)}l${f1(ux * r)} ${f1(uy * r)}`; if (r > 3) for (const m of [.35, .6, .82]) { const l = r * (1 - m) * .75; t += `M${f1(cx + ux * r * m - uy * l)} ${f1(cy + uy * r * m + ux * l)}L${f1(cx + ux * r * m + uy * l)} ${f1(cy + uy * r * m - ux * l)}`; } } P.push(`<path d="${t}" stroke="${TINTE[j % 7]}" stroke-width="${f1(Math.max(.8, Math.min(2.2, r * .17)))}" stroke-linecap="round" fill="none"/>`); }
  });
  if (pori) for (let j = 0; j < 16; j++) P.push(`<circle cx="${f1(X + (j * 61 % 97) * k)}" cy="${f1(Y + (j * 37 % 93 + 3) * k)}" r="${f1(1 + j % 3 * .6)}" fill="#14181a"/>`); if (grumi) for (let j = 0; j < 7; j++) P.push(`<path d="M${f1(X + (j * 53 % 90 + 4) * k)} ${f1(Y + (j * 71 % 88 + 5) * k)}l3 -1.500 2 2.500-2.500 2.500-3-.8z" fill="#ffd98a" stroke="#6b4a14" stroke-width=".5"/>`); if (vuoto) P.push(`<path d="M${X} ${Y}h${L}v${L * .42}q-${L * .25} ${L * .16}-${L * .5} 0t-${L * .5} ${L * .04}z" fill="#14181a"/>`);
  return P.join('') + `</g><rect x="${X}" y="${Y}" width="${L}" height="${L}" fill="none" stroke="#5b666b"/>`;
}
const GX = 128, GW = 108, GY = 8, GH = 84; export const tempo = x => Math.max(0, Math.min(1, (x - GX) / GW));
// zoom: solo la zona della sosta. x: fin dove è arrivata la curva; cur: cursore; segni { b minimo, a sosta }
export function curve(o) {
  const F = curva(o.dT, o.e || 0, o.su), [lo, hi] = o.zoom ? [642, 670] : [620, 725], y = T => GY + GH - Math.max(0, Math.min(1, (T - lo) / (hi - lo))) * GH, xx = t => GX + t * GW, P = [`<rect x="${GX}" y="${GY}" width="${GW}" height="${GH}" fill="#0f1d1a" stroke="#3a4448"/>`];
  for (const T of o.zoom ? [645, 650, 655, 660, 665] : [640, 660, 680, 700]) P.push(`<path d="M${GX} ${f1(y(T))}h${GW}" stroke="#2f4540" stroke-width=".6"/><text x="${GX - 3}" y="${f1(y(T) + 2.8)}" text-anchor="end">${T}</text>`); P.push(`<text x="${GX + 2}" y="${GY + 7}" style="font-size:7px">°C</text><text x="${GX + GW}" y="${GY + GH + 9}" text-anchor="end" style="font-size:7px">tempo</text>`);
  let d = ''; for (let t = 0; t <= o.x + 1e-9; t += .005) { const T = F(t); if (T > hi + 1 || T < lo - 1) continue; d += `${d ? 'L' : 'M'}${f1(xx(t))} ${f1(y(T))}`; } P.push(`<path d="${d}" stroke="#74dcc6" stroke-width="1.7" fill="none"/>`);
  if (o.cur == null && o.x > 0) P.push(`<circle cx="${f1(xx(o.x))}" cy="${f1(y(F(o.x)))}" r="3" fill="#fff"/>`); for (const [k, c, t] of [['b', '#ff9c8d', 'minimo'], ['a', '#fff', 'sosta']]) if (o.segni?.[k] != null) { const T = F(o.segni[k]), Y0 = y(T); P.push(`<path d="M${GX} ${f1(Y0)}h${GW}" stroke="${c}" stroke-width=".9" stroke-dasharray="4 2.500"/><text x="${GX + GW - 2}" y="${f1(k === 'b' ? Y0 + 8 : Y0 - 2.5)}" text-anchor="end" style="fill:${c}">${t}</text>`); }
  if (o.cur != null) { const X = xx(o.cur), Y0 = y(F(o.cur)); P.push(`<path d="M${f1(X)} ${GY}v${GH + 4}" stroke="#f29a2e" stroke-width="1.2"/><circle cx="${f1(X)}" cy="${f1(Y0)}" r="3.6" fill="none" stroke="#f29a2e" stroke-width="1.5"/><g class="man"><circle cx="${f1(X)}" cy="${GY + GH + 9}" r="7.500"/><path d="M${f1(X - 1.5)} ${GY + GH + 6}l-3 3 3 3M${f1(X + 1.5)} ${GY + GH + 6}l3 3-3 3" stroke="#1d2022" stroke-width="1.300" fill="none"/></g>`); }
  return P.join('');
}
export const quadro = (o, c) => `<svg class="ban cri1 ${o.muovi ? 'muovi' : ''}" viewBox="0 0 244 112" role="img" aria-label="Grani e curva di raffreddamento">${campo(6, 6, 92, c.d, c.seme, c.x ?? o.x, c)}<path d="M6 104h9.200M6 102v4M15.200 102v4" stroke="#c9d1d4" stroke-width=".8"/><text x="19" y="107">1 mm</text>${curve(o)}</svg>`;
export { TM, TS };
