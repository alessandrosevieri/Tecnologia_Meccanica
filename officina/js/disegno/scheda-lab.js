// Fogli del laboratorio: righe di una tabella da toccare, con il provino disegnato sotto. righe: [[chiave, nome, valore, valore2]]
import { Foglio } from './foglio.js';
export function schedaLab(titolo, sotto, colonne, righe, o = {}, extra) {
  const f = new Foglio(o), W = 150, h = 13, y0 = 22; f.testo(titolo, 0, 0, 'isc forte', 0, 7, 'start'); f.testo(sotto, 0, 8.5, 'isc', 0, 5.4, 'start'); f.largo(0, -6); f.largo(W, 0);
  colonne.forEach((t, k) => f.testo(t, [0, 78, 122][k], y0 - 4, 'isc', 0, 5.2, 'start')); f.linea('fi', 0, y0 - 1.5, W, y0 - 1.5);
  righe.forEach(([k, n, a, b], j) => { const y = y0 + 8 + j * h; if (n) f.P.push(`<text x="0" y="${y}" style="text-anchor:start">${n}</text>`); f.testi[k] = a; const T = (t, x) => `<text x="${x}" y="${y}" style="text-anchor:start">${t}</text>`; f.gruppo(k, T(a, 78), 98, y - 2.3, 42, 11); if (b) f.P.push(T(b, 122)); f.linea('fi', 0, y + 4.2, W, y + 4.2); });
  extra?.(f, y0 + 8 + righe.length * h + 4); return f.fine(titolo);
}
