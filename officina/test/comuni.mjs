// Controlli comuni ai conti di tutte le missioni
import { controlla, legenda, lettere, cerca, leggi, FATT } from '../js/conti.js';
export const vic = (a, b, t = 1e-3) => Math.abs(a - b) <= t * Math.abs(b) + 1e-12;
export function prova() {
  let ok = 0, ko = 0; const v = (n, c, d = '') => { if (c) ok++; else if (ko++ < 25) console.log('NO', n, d); };
  return { v, fine(st) { if (st) console.log(JSON.stringify(st)); console.log(ok, 'superati,', ko, 'falliti'); process.exit(ko ? 1 : 0); },
    conti(t, L, G, altri = [], fini = []) { for (const p of L) { const x = `${t} ${p.id}`, un = p.un[0], w = y => String(+y.toPrecision(6)).replace('.', ','); v(x + ' giusto', controlla(p, w(p.val), un).tipo === 'ok', p.val); v(x + ' tre cifre', fini.includes(p.id) || controlla(p, w(+p.val.toPrecision(4)), un).tipo === 'ok'); for (const u of p.un) v(x + ' ' + u, FATT[u] !== undefined && controlla(p, w(p.val * (p.base || 1) / FATT[u]), u).tipo === 'ok', u); for (const [a, m] of p.alt) v(x + ' errore: ' + m, controlla(p, w(a), un).tipo !== 'ok', a + ' ' + p.val); v(x + ' una giusta', p.formule.filter(f => f.ok).length === 1); const k = legenda(p); v(x + ' legenda', lettere(p).every(y => k.some(z => z[0] === y)), lettere(p) + ' | ' + k.map(z => z[0])); v(x + ' testi', k.every(z => z[1] && !/undefined/.test(z[1])) && p.slot.every(s => cerca(p, s[0]).startsWith(s[0]))); v(x + ' dati ci sono', p.slot.every(s => G[s[1]] || L.some(q => q.id === s[1]) || p.disegno?.includes(s[1]) || altri.includes(s[1])), p.slot.map(s => s[1])); } } };
}
void leggi;
