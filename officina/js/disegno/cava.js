// Disegno costruttivo della cava: vista di fronte, con faccia di riferimento A, posizione, larghezza H9, profondità.
import { Foglio, it, segno } from './foglio.js';
import { DATI as D } from '../missioni/cava-fresata-dati.js';
export function cava(i, o = {}) {
  const f = new Foglio(o), v = i.v, a = v.e - v.B / 2, b = v.e + v.B / 2, T = f.testi, P = [[0, 0], [a, 0], [a, v.p], [b, v.p], [b, 0], [v.w, 0], [v.w, v.h], [0, v.h]]; f.tratteggio('tcava', P, 4.5); f.poli('gr', P); f.linea('fi asse', v.e, -5, v.e, v.p + 4);
  f.oriz({ k: 'e', t: String(v.e), es: D.tolE, ei: -D.tolE }, 0, v.e, -11, 0, -5); f.oriz({ k: 'B', t: String(v.B), es: v.es, ei: v.ei }, a, b, -25, 0); f.vert({ k: 'p', t: String(v.p), es: D.tolP, ei: 0 }, 0, v.p, v.w + 14, v.w, b); f.vert({ k: 'h', t: String(v.h) }, 0, v.h, v.w + 29, v.w); f.oriz({ k: 'w', t: String(v.w) }, 0, v.w, v.h + 11, v.h);
  { const y = v.h * .72; f.gruppo('A', `<path d="M0 ${y - 3} L-5 ${y} L0 ${y + 3} Z M-5 ${y} H-9"/><rect x="-17" y="${y - 4.5}" width="8" height="9" fill="none" stroke="#8d9a9f" stroke-width=".35"/><text x="-13" y="${y + 2.4}">A</text>`, -9, y, 18, 15); }
  { const x = v.e - 4, y = v.p + 12, t = 'Ra ' + it(v.Ra); T.Ra = t; f.gruppo('Ra', `<rect x="${x - 10}" y="${y - 11.5}" width="32" height="13" style="fill:#1d2022;stroke:none"/><path d="M${b} ${v.p * .55} L${v.e + v.B / 2 + 6} ${y - 1} M${x - 9} ${y - 5} L${x - 6} ${y} L${x} ${y - 10} H${x + 20}"/>${f.fr(b, v.p * .55, 240)}<text x="${x + 10}" y="${y - 1}">${t}</text>`, v.e + 2, y - 4, 32, 14); }
  Object.assign(T, { Bes: segno(v.es), Bei: '0', p: v.p + ' mm', h: v.h + ' mm', e: v.e + ' mm' }); f.cartiglio(i.nome, i.M.nome, `Lunga ${v.l} mm`, Math.min(0, v.w / 2 - 46), v.h + 19); return f.fine('Disegno costruttivo della cava');
}
