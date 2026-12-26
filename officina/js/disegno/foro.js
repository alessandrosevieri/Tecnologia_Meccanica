// Disegno costruttivo del foro: sezione della piastra, diametro H7, posizione, spessore, rugosità.
import { Foglio, it, segno } from './foglio.js';
import { DATI as D } from '../missioni/foro-alesato-dati.js';
export function foro(i, o = {}) {
  const f = new Foglio(o), v = i.v, a = v.e - v.D / 2, b = v.e + v.D / 2, T = f.testi; for (const [k, x, y] of [['s', 0, a], ['d', b, v.w]]) { const P = [[x, 0], [y, 0], [y, v.t], [x, v.t]]; f.tratteggio('tforo' + k, P, 4.5); f.poli('gr', P); } f.linea('gr', a, 0, b, 0); f.linea('gr', a, v.t, b, v.t); f.linea('fi asse', v.e, -5, v.e, v.t + 5);
  f.oriz({ k: 'e', t: String(v.e), es: D.tolE, ei: -D.tolE }, 0, v.e, -11, 0, -5); f.oriz({ k: 'D', t: 'Ø' + v.D, es: v.es, ei: v.ei }, a, b, -26, 0); f.vert({ k: 't', t: String(v.t) }, 0, v.t, v.w + 13, v.w); f.oriz({ k: 'w', t: String(v.w) }, 0, v.w, v.t + 12, v.t);
  { const x = b + 11, y = -7, t = 'Ra ' + it(v.Ra); T.Ra = t; f.gruppo('Ra', `<path d="M${b} ${v.t * .3} L${x - 5} ${y} L${x - 2} ${y - 5} M${x - 5} ${y} L${x + 1} ${y - 10} H${x + 21}"/><text x="${x + 11}" y="${y - 1.4}">${t}</text>`, x + 9, y - 4, 30, 14); }
  Object.assign(T, { Des: segno(v.es), Dei: '0', D: v.D + ' mm', t: v.t + ' mm', e: v.e + ' mm' }); f.cartiglio(i.nome, i.M.nome, 'Foro passante', Math.min(0, v.w / 2 - 46), v.t + 20); return f.fine('Disegno costruttivo del foro');
}
