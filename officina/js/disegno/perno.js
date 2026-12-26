// Disegno del perno: vista di fianco, diametro con tolleranza, cilindricità, lunghezza, temperatura di riferimento.
import { Foglio, segno } from './foglio.js';
export function perno(i, o = {}) {
  const f = new Foglio(o), v = i.v, r = v.D / 2, T = f.testi, s = 1.5; f.poli('gr', [[0, -r + s], [s, -r], [v.L - s, -r], [v.L, -r + s], [v.L, r - s], [v.L - s, r], [s, r], [0, r - s]]); f.linea('gr', s, -r, s, r); f.linea('gr', v.L - s, -r, v.L - s, r); f.linea('fi asse', -5, 0, v.L + 5, 0);
  f.richiamo({ k: 'D', t: 'Ø' + v.D, es: v.es, ei: v.ei }, v.L * .74, -r, v.L * .74 + 24, -r - 11); f.oriz({ k: 'L', t: String(v.L) }, 0, v.L, r + 13, r);
  { const x = v.L * .18, y = -r - 17; f.gruppo('cil', `<path d="M${x - 8} ${-r} V${y + 4.5} H${x}"/>${f.fr(x - 8, -r, 90)}<path d="M${x} ${y} H${x + 28} V${y + 9} H${x} Z M${x + 11} ${y} V${y + 9} M${x + 2.6} ${y + 7.2} L${x + 5} ${y + 1.8} M${x + 6} ${y + 7.2} L${x + 8.4} ${y + 1.8}"/><circle cx="${x + 5.5}" cy="${y + 4.5}" r="2.1" fill="none" stroke="#8d9a9f" stroke-width=".35"/><text x="${x + 19.5}" y="${y + 6.6}" style="font-size:5.4px">${segno(v.tc / 1000).slice(1)}</text>`, x + 10, y + 5, 42, 14); }
  { const x = v.L + 15, y = r + 8; f.gruppo('T', `<g ${o.scelte ? `class="tocca ${o.prese?.includes('T') ? 'presa' : ''}" data-dato="T" tabindex="0" role="button" aria-label="20 °C"` : ''}><text x="${x}" y="${y}" style="font-size:5.6px">a 20 °C</text></g>`, x, y - 2, 27, 11); }
  Object.assign(T, { D: v.D + ' mm', Des: segno(v.es) + ' mm', Dei: segno(v.ei) + ' mm', T: '20 °C', cil: v.tc + ' µm' }); f.cartiglio(i.nome, i.mat, 'Ø' + v.D + ' ' + i.cl, 0, r + 21); return f.fine('Disegno del perno');
}
