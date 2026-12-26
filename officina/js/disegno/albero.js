// Disegno costruttivo dell'albero: testa Ø barra, codolo h9, lunghezze, rugosità.
import { Foglio, it, segno } from './foglio.js';
import { DATI as D } from '../missioni/albero-tornito-dati.js';
export function albero(i, o = {}) {
  const f = new Foglio(o), v = i.v, h = v.L - v.l, r0 = v.D0 / 2, r = v.d / 2, T = f.testi;
  f.poli('gr', [[0, -r0], [h, -r0], [h, -r], [v.L, -r], [v.L, r], [h, r], [h, r0], [0, r0]]); f.linea('gr', h, -r, h, r); f.linea('fi asse', -5, 0, v.L + 5, 0);
  { const x = h + v.l * .5, y = -r, t = 'Ra ' + it(v.Ra), k = 'Ra'; T[k] = t; f.gruppo(k, `<path d="M${x - 3} ${y - 5} L${x} ${y} L${x + 6} ${y - 10} H${x + 24} M${x - 3} ${y - 5} H${x + 3}"/><g ${o.scelte ? `class="tocca ${o.prese?.includes(k) ? 'presa' : ''}" data-dato="${k}" tabindex="0" role="button" aria-label="${t}"` : ''}><text x="${x + 15}" y="${y - 11.6}">${t}</text></g>`, x + 11, y - 9, 30, 19); }
  f.vert({ k: 'd', t: 'Ø' + v.d, es: v.es, ei: v.ei }, -r, r, v.L + 15, v.L); f.vert({ k: 'D0', t: 'Ø' + v.D0 }, -r0, r0, -11, 0); f.oriz({ k: 'l', t: String(v.l), es: D.tolL, ei: -D.tolL }, h, v.L, r0 + 12, r0, r); f.oriz({ k: 'L', t: String(v.L) }, 0, v.L, r0 + 25, r0, r);
  Object.assign(T, { des: '0', dei: segno(v.ei), l: v.l + ' mm', L: v.L + ' mm' }); const cy = r0 + 32; f.cartiglio(i.nome, i.M.nome, 'ISO 2768-m', Math.max(-6, v.L / 2 - 52), cy); return f.fine('Disegno costruttivo dell’albero');
}
