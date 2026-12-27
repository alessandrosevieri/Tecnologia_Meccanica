// Preparazione metallografica: graffi e carte, attacco, fuoco, bordi incontrati da una linea. Nessuna grafica.
import { dado } from './casuale.js';
import { DATI as D } from '../missioni/grano-microscopio-dati.js';
import { semi, celle, dove } from './voronoi.js';
const it = (x, k = 2) => (+x).toLocaleString('it-IT', { maximumFractionDigits: k, useGrouping: false }); export const LATO = 120, L0 = 10, L1 = 110, RIGHE = [24, 60, 96], Ltot = D.linee * D.lung;
export const elle = G => 10 ** (-(G + D.b) / D.a), indice = l => -D.a * Math.log10(l) - D.b;
export function incarico(n, livello = 'guidato', due = false) { const g = dado(n * 6151 + 41), lega = g.scegli(Object.keys(D.leghe)), a = g.scegli([3, 5, 7]), caso = g.scegli(['ok', 'ok', 'ok', 'su', 'giu', 'giu']), veri = caso === 'ok' ? g.intero(10, 14) : caso === 'su' ? g.intero(19, 21) : g.intero(4, 5); return { numero: n, livello, due, lega, caso, veri, M: D.campi[a], fuoco: g.intero(30, 70), v: { a, b: a + 2 }, nome: g.scegli(D.nomi), mat: lega, snello: false }; }
export function conti(i) { const la = elle(i.v.a), lb = elle(i.v.b); return { la, lb, na: Ltot / (la * i.M), nb: Ltot / (lb * i.M) }; }
// ---------- Graffi. strati: [{ s, ang, r }], r da 1 (interi) a 0 (spariti)
export const grezzo = () => [{ s: D.sega, ang: 0, r: 1 }];
export const tempo = (s, c) => s / c > D.saltoMax * (c < 2 ? 1.6 : 1) ? Infinity : D.ritmo * (s / c) ** .8 * (c < 2 ? .5 : 1);     // secondi per cancellare graffi s con abrasivo c
export function strofina(S, carta, ang, dt) { const c = D.carte[carta], o = S.map(q => { if (q.s <= c) return q; const T = tempo(q.s, c) * (q.ang === ang ? 4 : 1); return { ...q, r: Math.max(0, q.r - dt / T) }; }).filter(q => q.r > .004); if (c > 1.5) { const n = o.find(q => q.s === c && q.ang === ang); if (n) n.r = Math.min(1, n.r + dt * 2.5); else o.push({ s: c, ang, r: Math.min(1, dt * 2.5) }); for (const q of o) if (q.s === c && q.ang !== ang) q.r = Math.max(0, q.r - dt / 1.2); } return o.filter(q => q.r > .004); }
export const graffiato = S => S.some(q => q.r > .06), peggio = S => S.reduce((m, q) => q.r > .06 && q.s > m ? q.s : m, 0);
export const attacco = (i, t) => { const q = t / D.leghe[i.lega].att; return q < D.finestra[0] ? 'poco' : q > D.finestra[1] ? 'bruciato' : ''; };
// ---------- Immagine: celle e ascisse dei bordi sulle tre linee
const bordi = (S, y) => { const o = []; let p = dove(S, L0, y).a; for (let x = L0 + .5; x <= L1; x += .5) { const a = dove(S, x, y).a; if (a !== p) { const A = S[p], B = S[a], xb = ((B[0] ** 2 + B[1] ** 2 - A[0] ** 2 - A[1] ** 2) / 2 - y * (B[1] - A[1])) / (B[0] - A[0]); o.push(xb > x - 1 && xb < x + .5 ? xb : x - .25); p = a; } } return o; };
const memo = new Map();
export function immagine(i, M) {
  const v = Math.round(i.veri * i.M / M), k = [i.numero, v].join(); if (memo.has(k)) return memo.get(k); const gi = M === i.M; let best = null;
  for (let q = 0; q < 240; q++) { const g = dado(i.numero * 389 + q * 23 + v), n = Math.max(5, Math.round((v / 3 * .98) ** 2 * 1.32 * (.85 + .3 * g.n()))), S = semi(g, n, LATO), B = RIGHE.map(y => bordi(S, y)), t = B.reduce((s, b) => s + b.length, 0), gap = Math.min(...B.flatMap(b => [b[0] - L0, L1 - b.at(-1), ...b.slice(1).map((x, j) => x - b[j])]).filter(x => !Number.isNaN(x)), 99), e = Math.abs(t - v) * 100 - Math.min(gap, 5) + (B.some(b => !b.length) ? 20 : 0); if (!best || e < best.e) best = { e, S, B, t, gap }; if (t === v && (!gi || gap > 4.2 - q * .01) && B.every(b => b.length)) break; }
  const o = { celle: celle(best.S, LATO), B: best.B, n: best.t, gap: best.gap }; if (memo.size > 40) memo.clear(); memo.set(k, o); return o;
}
export const TOCCO = 2.6;
export function errori(B, segni) { const l = [...segni]; let e = 0; for (const x of B) { const k = l.findIndex(s => Math.abs(s - x) <= TOCCO); if (k < 0) e++; else l.splice(k, 1); } return e + l.length; }
export const contati = m => m.segni.reduce((s, q) => s + q.length, 0);
export function difetto(i, m) { if (graffiato(m.g)) return 'graffi'; const a = attacco(i, m.att); if (a) return a; if (m.M !== i.M) return 'ingr'; const B = immagine(i, m.M).B; return B.reduce((s, b, k) => s + errori(b, m.segni[k]), 0) > 2 || Math.abs(contati(m) - i.veri) > 1 ? 'conta' : ''; }
export const giudica = (i, n) => { const q = conti(i); return n < q.na ? 'giu' : n > q.nb ? 'su' : 'ok'; };
export const esito = (i, m) => difetto(i, m) ? 'riprendere' : giudica(i, contati(m)) === 'ok' ? 'buono' : 'scarto', causa = (i, m) => difetto(i, m) || (i.caso === 'ok' ? '' : i.caso);
export function misure(i, m) { const q = conti(i), a = Math.ceil(q.na), b = Math.floor(q.nb); return [{ id: 'n', t: 'Bordi contati', nom: a, es: b - a, ei: 0, v: contati(m), un: '', dis: `${a}–${b}`, mostra: String(contati(m)) }, { id: 'p', t: 'Campione', nom: 0, es: 0, ei: 0, v: ['conta', ''].includes(difetto(i, m)) ? 0 : 1, dis: 'valido', mostra: `×${m.M}, ${it(m.att, 0)} s`, con: 'Rileggi' }]; }
// ---------- Conti dello studente
export function passi(i) {
  const q = conti(i), o = [], W = x => o.push(x), G = (id, sim, tk, g, nome, val, no, a) => W({ id, sim, luce: ['G'], nome, serve: a, un: ['mm', 'µm'], tol: .015, val, formule: [{ t: `${sim} = 10^(−(G + 3,288) / 6,644)`, ok: 1 }, { t: `${sim} = 10^((G + 3,288) / 6,644)`, no: 'Così un indice alto darebbe grani grossi: manca il segno meno.' }, { t: `${sim} = (G + 3,288) / 6,644`, no: 'Questo è solo l’esponente.' }], slot: [['G', tk, no]], alt: [[10 ** ((g + D.b) / D.a), 'Manca il segno meno nell’esponente.'], [(g + D.b) / D.a, 'Questo è solo l’esponente.'], [elle(g === i.v.a ? i.v.b : i.v.a), 'Hai usato l’altro indice.']] });
  G('la', 'ℓ1', 'ga', i.v.a, 'Grano più grosso ammesso', q.la, 'Il grano più grosso ha l’indice più basso.', 'Viene dall’indice minimo.'); G('lb', 'ℓ2', 'gb', i.v.b, 'Grano più fine ammesso', q.lb, 'Il grano più fine ha l’indice più alto.', 'Viene dall’indice massimo.');
  const R = (id, sim, tk, nome, val, no, l) => W({ id, sim, luce: ['L'], nome, serve: 'Quanti bordi incontreranno le tre linee insieme?', un: ['bordi'], tol: .02, val, formule: [{ t: `${sim} = L / (ℓ · M)`, ok: 1 }, { t: `${sim} = L / ℓ`, no: 'Sull’immagine i grani sono ingranditi: manca M.' }, { t: `${sim} = L · M / ℓ`, no: 'L’ingrandimento rende i grani più grandi: se ne incontrano meno.' }], slot: [['L', 'L', 'L è la lunghezza totale delle linee.'], ['ℓ', tk, no], ['M', 'M', 'M è l’ingrandimento.']], alt: [[Ltot / l, 'Manca l’ingrandimento.'], [D.lung / (l * i.M), 'Le linee sono tre.']] });
  R('na', 'n1', 'la', 'Bordi, limite minimo', q.na, 'Qui serve il grano più grosso: dà meno bordi.', q.la); R('nb', 'n2', 'lb', 'Bordi, limite massimo', q.nb, 'Qui serve il grano più fine: dà più bordi.', q.lb); return o;
}
export const gettoni = i => ({ ga: { nome: 'G minimo', txt: String(i.v.a) }, gb: { nome: 'G massimo', txt: String(i.v.b) }, M: { nome: 'ingrandimento', txt: '×' + i.M }, L: { nome: 'linee', txt: `${D.linee} da ${D.lung} mm = ${Ltot} mm` } });
export const sequenza = i => Object.keys(D.carte).filter(k => !i.due || k !== 'P320');
export const riassunto = i => { const q = conti(i); return `${i.nome}, ${i.lega}. Grano richiesto G ${i.v.a}–${i.v.b} a ×${i.M}. Carte ${sequenza(i).join(', ')}, girando ogni volta di 90°. Attacco ${D.leghe[i.lega].att} s. Limiti ${it(q.na, 1)}–${it(q.nb, 1)} bordi, veri ${i.veri} (G circa ${it(indice(Ltot / (i.veri * i.M)), 1)}). ${i.caso === 'ok' ? 'Conforme.' : i.caso === 'su' ? 'Non conforme: troppo fine.' : 'Non conforme: troppo grosso.'}`; };
export function prova(i, o = {}) { let g = grezzo(), ang = 0; for (const c of o.carte || sequenza(i)) { if (!o.fermo) ang = 90 - ang; for (let k = 0; k < (o.t || 6) * 20; k++) g = strofina(g, c, ang, .05); } const M = o.M || i.M; return { g, att: (o.att || 1) * D.leghe[i.lega].att, M, segni: immagine(i, M).B.map(b => [...b]) }; }
