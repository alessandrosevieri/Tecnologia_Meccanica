// Diagramma Fe-C fino all'eutettoide: A3, leva, provino, campi al microscopio con griglia di punti. Nessuna grafica. %, °C, min.
import { dado } from './casuale.js';
import { DATI as D } from '../missioni/ferro-carbonio-dati.js';
import { semi, celle, area, dove } from './voronoi.js';
const it = (x, k = 2) => (+x).toLocaleString('it-IT', { maximumFractionDigits: k, useGrouping: false }); export const c3 = x => Math.round(x * 1000) / 1000, N = D.campi * D.lato * D.lato, LATO = 120;
export const A3 = C => D.A0 - D.kA3 * Math.sqrt(C), Cgamma = T => ((D.A0 - T) / D.kA3) ** 2;
export const leva = (C, Cg) => Math.max(0, Math.min(1, (C - D.Cf) / (Cg - D.Cf)));                  // parte di perlite (o di austenite)
export const austenite = (C, T) => T >= A3(C) ? 1 : T <= D.A1 ? 0 : leva(C, Cgamma(T));
export function limiti(ac, due) { const [a, b] = D.acciai[ac], Cg = due ? Cgamma(D.Tmax[ac]) : D.Ce; return { fa: leva(a, Cg), fb: leva(b, Cg), Cg }; }
const punti = (C, ac, due) => Math.min(N - 1, Math.round(leva(C, limiti(ac, due).Cg) * N));
export function incarico(n, livello = 'guidato', due = false) {
  const g = dado(n * 4591 + 77), ac = g.scegli(Object.keys(D.acciai)), [a, b] = D.acciai[ac], caso = g.scegli(['ok', 'ok', 'ok', 'su', 'su', 'giu', 'giu']), va = (C, d) => { const l = limiti(ac, d), p = punti(C, ac, d); return caso === 'ok' ? p >= l.fa * N + 1.2 && p <= l.fb * N - 1.2 : caso === 'su' ? p >= l.fb * N + 2.4 : p <= l.fa * N - 2.4; }, L = [];
  for (let c = 12; c <= 76; c++) { const C = c / 100, u = caso === 'ok' ? C >= a && C <= b : caso === 'su' ? C >= b + .06 && C <= b + .16 : C <= a - .06 && C >= a - .16; if (u && va(C, false) && va(C, true)) L.push(C); }
  const C = g.scegli(L); return { numero: n, livello, due, ac, caso, C, nome: g.scegli(D.nomi), v: { a, b }, T: due ? D.Tmax[ac] : 0, snello: false, M: {}, mat: ac };
}
export function conti(i) { const l = limiti(i.ac, i.due), a3 = A3(i.v.a); return { a3, T: i.due ? i.T : a3 + D.piu, Cg: l.Cg, pa: l.fa * 100, pb: l.fb * 100, na: l.fa * N, nb: l.fb * N }; }
// ---------- Provino. P: { T, min, raf }
export function tipo(i, P) {
  if (P.T <= D.A1) return 'niente'; if (i.due) return P.T < i.T - 6 ? 'bassa' : P.T > i.T + 6 ? 'bassa' : P.min < D.min ? 'poco' : P.raf !== 'acqua' ? 'lenta' : '';
  const a = A3(i.v.a); return P.T < a + D.meno ? 'freddo' : P.T > a + D.troppo ? 'grano' : P.min < D.min ? 'poco' : P.raf === 'acqua' ? 'acqua' : P.raf === 'aria' ? 'aria' : '';
}
export const contabile = (i, P) => !['niente', 'acqua'].includes(tipo(i, P));
// Punti scuri veri nei tre campi insieme
export function veri(i, P) { const t = tipo(i, P), q = x => Math.max(1, Math.min(N - 1, Math.round(x))), base = punti(i.C, i.ac, i.due); return t === '' ? base : t === 'lenta' ? q(leva(i.C, D.Ce) * N + (P.raf === 'aria' ? 3 : 0)) : t === 'bassa' ? q(austenite(i.C, P.T) * N) : t === 'aria' ? q(base + 5) : t === 'grano' ? q(base + 4) : q(base - 6); }
export const divisi = (n, seme) => { const g = dado(seme), b = Math.floor(n / D.campi), o = Array.from({ length: D.campi }, (_, k) => b + (k < n - b * D.campi ? 1 : 0)), m = D.lato * D.lato; const s = g.intero(0, 2); if (o[0] + s <= m && o[2] - s >= 0) { o[0] += s; o[2] -= s; } return o; };
export const griglia = Array.from({ length: D.lato * D.lato }, (_, k) => [(k % D.lato + .5) * LATO / D.lato, (Math.floor(k / D.lato) + .5) * LATO / D.lato]);
const memo = new Map();
// Un campo: celle con fase scura o chiara, scelte in modo che i punti della griglia sul grano scuro siano proprio quelli voluti
export function campo(i, P, k) {
  const t = tipo(i, P), n = divisi(veri(i, P), i.numero * 31 + 7)[k], chi = [i.numero, i.due, t, P.raf, n, k].join(); if (memo.has(chi)) return memo.get(chi); let best = null; const G = griglia.length, conta = contabile(i, P);
  for (let q = 0; q < 160; q++) { const g = dado(i.numero * 977 + k * 131 + q * 17 + 5), S = semi(g, t === 'grano' ? 16 : 46, LATO), J = griglia.map(p => dove(S, p[0], p[1])), per = S.map(() => 0), sc = S.map(() => false); J.forEach(j => per[j.a]++); const ch = S.map(() => g.n()), ord = S.map((_, z) => z).sort((a, b) => ch[a] - ch[b]); let c = 0; const f = n / G; for (const z of ord) if (per[z] && c + per[z] <= n) { sc[z] = true; c += per[z]; } if (c !== n) continue; let u = 0; for (const z of ord) if (!per[z]) { sc[z] = u / 97 % 1 < f; u += 37; } const m = Math.min(...J.map(j => sc[j.a] !== sc[j.b] ? j.margine : 9)); if (!best || m > best.m) best = { m, S, sc, s: J.map(j => sc[j.a]), g }; if (m > 2.6) break; }
  const cc = celle(best.S, LATO), o = { m: best.m, conta, celle: cc.map((p, z) => ({ p, scura: best.sc[z], ang: (z * 47) % 180, area: area(p) })), nodi: best.s, n }; if (memo.size > 60) memo.clear(); memo.set(chi, o); return o;
}
// ---------- Conteggio dello studente. m.segni: per ogni campo l'elenco dei punti toccati
export const contati = m => m.segni.reduce((s, q) => s + q.length, 0);
export const sbagliati = (i, P, m, k) => { const c = campo(i, P, k); return c.nodi.filter((s, j) => s !== m.segni[k].includes(j)).length; };
export function difetto(i, P, m) { const t = tipo(i, P); if (t) return t; if (m.rinuncia) return 'rinuncia'; return Math.abs(contati(m) - veri(i, P)) > 1 || [0, 1, 2].reduce((s, k) => s + sbagliati(i, P, m, k), 0) > 3 ? 'conta' : ''; }
export const giudica = (i, n) => { const q = conti(i); return n < q.na ? 'giu' : n > q.nb ? 'su' : 'ok'; };
export const esito = (i, P, m) => difetto(i, P, m) ? 'riprendere' : giudica(i, contati(m)) === 'ok' ? 'buono' : 'scarto';
export const causa = (i, P, m) => difetto(i, P, m) || (i.caso === 'ok' ? '' : i.caso);
export function misure(i, P, m) { const q = conti(i), n = contati(m), v = !m.rinuncia; return [{ id: 'n', t: `Punti scuri, su ${N}`, nom: Math.ceil(q.na), es: Math.floor(q.nb) - Math.ceil(q.na), ei: 0, v: n, un: '', dis: `${Math.ceil(q.na)}–${Math.floor(q.nb)}`, mostra: v ? String(n) : 'non contati' }, { id: 'p', t: 'Provino', nom: 0, es: 0, ei: 0, v: tipo(i, P) ? 1 : 0, dis: 'valido', mostra: `${P.T} °C, ${P.raf || '…'}`, con: 'Rileggi' }]; }
export const provino = i => ({ T: 10 * Math.round(conti(i).T / 10 - (i.due ? .01 : 0)), min: D.min, raf: i.due ? 'acqua' : 'forno' });
export const conteggio = (i, P) => ({ rinuncia: 0, segni: [0, 1, 2].map(k => campo(i, P, k).nodi.flatMap((s, j) => s ? [j] : [])) });
// ---------- Conti dello studente
export function passi(i) {
  const q = conti(i), v = i.v, o = [], W = x => o.push(x), lungi = (L, x, t) => L.filter(y => Math.abs(y[0] - x) > t * Math.abs(x)), g = i.due ? 'Ca' : 'Ce', cosa = i.due ? 'austenite' : 'perlite', inv = (c, u = 1) => (q.Cg - c) / (q.Cg - D.Cf) * 100 * u;
  if (i.due) W({ id: 'Cg', sim: 'Ca', luce: ['T'], nome: 'Carbonio nell’austenite', serve: `Il forno arriva a ${i.T} °C. Quanto carbonio ha l’austenite lì?`, un: ['%'], tol: .01, val: q.Cg, formule: [{ t: 'Ca = ((912 − T) / 211)²', ok: 1 }, { t: 'Ca = (912 − T) / 211', no: 'Manca il quadrato: nella formula di A3 il carbonio è sotto radice.' }, { t: 'Ca = 0,77', no: '0,77 % vale solo a 727 °C.' }], slot: [['T', 'T', 'T è la temperatura del forno.']], alt: [[(D.A0 - i.T) / D.kA3, 'Manca il quadrato.'], [D.Ce, 'Questo vale solo a 727 °C.']] });
  else { W({ id: 'a3', sim: 'A3', luce: ['C'], nome: 'Temperatura A3', serve: 'Sopra A3 è tutto austenite. Si usa il carbonio che dà la temperatura più alta.', un: ['°C'], tol: .003, val: q.a3, formule: [{ t: 'A3 = 912 − 211 · √C', ok: 1 }, { t: 'A3 = 912 + 211 · √C', no: 'Con più carbonio A3 si abbassa, non sale.' }, { t: 'A3 = 727 + C', no: '727 °C è A1, uguale per tutti gli acciai.' }], slot: [['C', 'ca', 'Meno carbonio, A3 più alta: serve il minimo della bolla.']], alt: [[A3(v.b), 'Hai usato il carbonio massimo: dà la temperatura più bassa.'], [D.A0 - D.kA3 * v.a, 'Manca la radice.']] });
    W({ id: 'T', sim: 'T', luce: [], nome: 'Temperatura del forno', serve: 'Quanto scaldare per una ricottura completa?', un: ['°C'], tol: .003, val: q.T, formule: [{ t: 'T = A3 + 50', ok: 1 }, { t: 'T = A3 − 50', no: 'Così resta ferrite vecchia.' }, { t: 'T = 727 + 50', no: 'Così si supera A1, ma forse non A3.' }], slot: [['A3', 'a3', 'A3 è la temperatura appena calcolata.']], alt: [[q.a3, 'Mancano i 50 °C di sicurezza.'], [q.a3 - 50, 'Bisogna andare sopra A3.']] }); }
  const P = (id, sim, tk, c, nome, val, no) => W({ id, sim, luce: ['C'], nome, serve: 'Usa la regola della leva.', un: ['%'], tol: .012, ass: .4, val, formule: [{ t: `${sim} = (C − Cf) / (${g} − Cf) · 100`, ok: 1 }, { t: `${sim} = (${g} − C) / (${g} − Cf) · 100`, no: 'Questo è l’altro braccio: dà la ferrite.' }, { t: `${sim} = C / Cf · 100`, no: 'La leva è lunga da Cf a ' + g + '.' }], slot: [['C', tk, no], [g, i.due ? 'Cg' : 'Ce', i.due ? 'Ca è il carbonio dell’austenite a quella temperatura.' : 'Ce è il carbonio della perlite.'], ['Cf', 'Cf', 'Cf è il carbonio della ferrite.']], alt: lungi([[inv(c), 'Questa è la ferrite: serve l’altro braccio.'], ...(i.due ? [[leva(c, D.Ce) * 100, 'Hai usato 0,77 %: qui l’austenite ne ha un’altra quantità.']] : [])], val, .03) });
  P('pa', 'p1', 'ca', v.a, `Parte di ${cosa} con il carbonio minimo`, q.pa, 'Qui serve il carbonio minimo della bolla.'); P('pb', 'p2', 'cb', v.b, `Parte di ${cosa} con il carbonio massimo`, q.pb, 'Qui serve il carbonio massimo della bolla.');
  const R = (id, sim, tk, nome, val, no) => W({ id, sim, luce: [], nome, serve: `Quanti punti su ${N} cadranno nel grano scuro?`, un: ['punti'], tol: .015, ass: .3, val, formule: [{ t: `${sim} = p / 100 · N`, ok: 1 }, { t: `${sim} = p · N`, no: 'p è in percento: va diviso per 100.' }, { t: `${sim} = N − p`, no: 'Punti e percentuali non si sottraggono.' }], slot: [['p', tk, no], ['N', 'N', 'N è il numero totale dei punti.']], alt: [] });
  R('na', 'n1', 'pa', 'Punti, limite minimo', q.na, 'Qui serve la parte minima.'); R('nb', 'n2', 'pb', 'Punti, limite massimo', q.nb, 'Qui serve la parte massima.'); return o;
}
export const gettoni = i => ({ ca: { nome: 'carbonio minimo', txt: it(i.v.a) + ' %' }, cb: { nome: 'carbonio massimo', txt: it(i.v.b) + ' %' }, Cf: { nome: 'ferrite', txt: it(D.Cf) + ' %' }, Ce: { nome: 'perlite', txt: it(D.Ce) + ' %' }, N: { nome: 'punti totali', txt: `${D.campi} campi da ${D.lato * D.lato} = ${N}` }, ...(i.due ? { T: { nome: 'forno', txt: i.T + ' °C' } } : {}) });
export const riassunto = i => { const q = conti(i), P = provino(i); return `${i.nome}, bolla ${i.ac} (carbonio ${it(i.v.a)}–${it(i.v.b)} %). Forno ${P.T} °C per ${D.min} min, poi ${i.due ? 'acqua' : 'raffreddamento nel forno'}. Limiti ${it(q.na, 1)}–${it(q.nb, 1)} punti su ${N}. Punti veri ${veri(i, P)}, carbonio vero ${it(i.C)} %. ${i.caso === 'ok' ? 'È l’acciaio della bolla.' : 'Non è quell’acciaio: ' + (i.caso === 'su' ? 'più' : 'meno') + ' carbonio.'}`; };
