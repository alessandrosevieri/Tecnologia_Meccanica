import * as F from '../js/fisica/laminazione-passate.js'; import { DATI as D } from '../js/missioni/laminazione-passate-dati.js'; import { prova, vic } from './comuni.mjs';
const { v, conti, fine } = prova(), st = { tipo: {}, lega: {}, n: {}, ric: {} };
v('forza a mano', (() => { const i = { tipo: 'lam', Q: { Km: 500 } }; return vic(F.forza(i, 1), 250 * 500 * Math.sqrt(150) / 1000); })()); v('riduzione del filo', vic(F.riduzione({ tipo: 'tra' }, 2, 1), 75));
for (const due of [false, true]) for (let n = 1; n <= 3000; n++) {
  const i = F.incarico(n, 'guidato', due), q = F.conti(i), t = `${n}${due ? ' due' : ''} ${i.tipo} ${i.lega}`, j = F.incarico(n, 'libero', !due), m = F.lavora(i), z = F.lavora(i, { senza: 1 }), E = o => { const w = { ...m, ...o }; return F.esito(i, w) + ' ' + F.causa(i, w); }; st.tipo[i.tipo] = (st.tipo[i.tipo] || 0) + 1; st.lega[i.lega] = (st.lega[i.lega] || 0) + 1; st.n[m.n] = (st.n[m.n] || 0) + 1; st.ric[m.ric] = (st.ric[m.ric] || 0) + 1;
  v(t + ' stesso pezzo', j.x0 === i.x0 && j.xf === i.xf && j.Fm === i.Fm); v(t + ' buono', F.esito(i, m) === 'buono' && !m.no.length, F.esito(i, m) + F.causa(i, m) + JSON.stringify(m) + JSON.stringify(i.v) + JSON.stringify(q)); v(t + ' una ricottura', m.ric === 1, m.ric); v(t + ' poche passate', m.n <= 9, m.n); v(t + ' senza ricottura si crepa', z.crepa === 1 && F.esito(i, z) === 'scarto', JSON.stringify(z)); v(t + ' hi sopra hr', !due || q.hi > q.hr, q.hi + ' ' + q.hr);
  v(t + ' sottile', E({ x: i.xf - .1 }) === 'scarto sottile'); v(t + ' spesso', E({ x: i.xf + .15 }) === 'riprendere spesso'); if (due) { v(t + ' tenera', E({ xa: m.x * 1.05 }) === 'scarto tenera'); v(t + ' dura', E({ xa: m.x * 2 }) === 'scarto dura'); }
  if (i.tipo === 'lam') { v(t + ' slitta', F.passata(i, { x: i.x0, g: i.x0 - 2.4 }).no === 'slitta'); v(t + ' forza', F.passata(i, { x: i.x0, g: i.x0 - q.Df * 1.12 - i.Fm / D.C }).no === 'forza', q.Df); const r = F.passata(i, { x: i.x0, g: i.x0 - .8 }); v(t + ' la gabbia cede', r.no || (r.x > i.x0 - .8 && r.x < i.x0), JSON.stringify(r)); } else v(t + ' strappo', F.passata(i, { x: i.x0, g: i.x0 * .8 }).no === 'strappo');
  conti(t, F.passi(i), F.gettoni(i));
}
fine(st);
