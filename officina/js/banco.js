// Parti comuni alle missioni in cui si lavora su un disegno grande: valori di base, pannello, avvisi con penalità.
import { officina, macchina, colpa, avvia, pronto, tasto, num, Su, avvisa, foglio, $ } from './kit.js';
export * from './kit.js';
export { trascina, nodi } from './tocco.js';
export { schedaLab } from './disegno/scheda-lab.js';
export { stanza } from './grafica/stanza.js';
export { BANCO } from './grafica/laboratorio.js';
export const it = (x, k = 2) => (+x).toLocaleString('it-IT', { maximumFractionDigits: k, useGrouping: false }).replace('-', '−'), segue = C => !C.lib() && !C.S.ver, uno = x => `<div class="doppio uno">${x}</div>`, due = (a, b) => `<div class="doppio">${a}${b}</div>`;
export const nuova = (v, altro) => ({ ...macchina(v), guanti: false, chiave: false, bloccato: false, occhiali: false, riparo: false, f: 0, ...altro });
export const vivo = (C, Z) => { const d = $('#disegno'); if (d) d.innerHTML = Z.schermo(C); }, scrivi = (id, t) => { const e = $('#' + id); if (e) e.textContent = t; };
// Avviso con penalità dalla seconda volta. Torna sempre true: «se sbagliato, fermati»
export function nega(C, che, t, senza) { const q = senza ? 0 : colpa(C, che); Su.no(); avvisa(t + (q ? ' −3' : ''), 4200); C.salva(); return true; }
export const lett = (...L) => { const R = L.filter(Boolean); return R.length ? `<div class="lett">${R.map(([t, v, id]) => `<div>${t} <b${id ? ` id="${id}"` : ''}>${v}</b></div>`).join('')}</div>` : ''; };
export const prevedi = (t, L) => `<div class="tit">${t}</div><div class="prev tre">${L.map(([k, q]) => `<button data-prev="${k}">${q}</button>`).join('')}</div>`;
// Selettore del comando a passi che avvicina di d; negli altri livelli lampeggiano tutti
export const passi_ = (C, k, d, L) => C.oss() ? [`[data-sposta=${k}][data-d="${(d > 0 ? 1 : -1) * (L.find(x => x <= Math.abs(d) + 1e-6) || L.at(-1))}"]`] : [`[data-sposta=${k}]`];
export const fini = (k, t, v, un, P, sotto = '') => `<div class="fino"><div class="ft"><span><b>${t}</b>${sotto ? `<small>${sotto}</small>` : ''}</span><output id="v_${k}">${v}${un ? ' ' + un : ''}</output></div><div class="fb ${P.length === 2 ? 'q4' : ''}">${[...P.map(x => -x), ...[...P].reverse()].map(d => `<button data-sposta="${k}" data-d="${d}" aria-label="${d < 0 ? 'meno' : 'più'} ${it(Math.abs(d), 3)}, ${t}">${d < 0 ? '−' : '+'}${it(Math.abs(d), 3)}</button>`).join('')}</div></div>`;
export const tab = (t, righe, testa) => `${t ? `<h3>${t}</h3>` : ''}<table>${testa ? `<tr>${testa.map((x, k) => `<th${k ? ' class="n"' : ''}>${x}</th>`).join('')}</tr>` : ''}${righe.map(r => `<tr>${r.map((x, k) => `<td${k ? ' class="n"' : ''}>${x}</td>`).join('')}</tr>`).join('')}</table>`;
export function salvaE(C, Z) { C.salva(); C.disegna(); Z.ridisegna(C); }
// Avvio dopo i controlli di sicurezza: passa alla fase f
export function comincia(C, Z, f, altro) { if (!avvia(C, Z)) return false; const m = C.S.m; m.gira = false; m.f = f; Object.assign(m, altro); pronto(C, Z); salvaE(C, Z); return true; }
export function banco(Z) {
  const base = { schermoSempre: true, sic: ['bloccato', 'occhiali', 'riparo'], prese: [], battito: () => false, vista: () => 'insieme', occupato: () => false, riprendi: () => {}, nomeControlla: 'Controlla', lettoTesto: 'Hai letto la richiesta.', misuraTesto: 'Confronta i controlli.', colonne: ['richiesto', 'trovato'], accese: () => [], senzaDisegno: C => C.S.scheda === 'lavora' && C.S.m.f >= 1, lascia(C) { delete C.tenuti.fermo; C.salva(); C.adesso(); }, sottoCalcola: () => tasto('tabelle', 'Tabelle'), corse: {}, tieni: {} };
  for (const k in base) if (!(k in Z)) Z[k] = base[k]; Z.azioni = { tabelle: C => foglio(`<h2>Tabelle</h2>${Z.tabelle(C)}<p class="tenue">Valori tipici: confrontali con quelli del reparto.</p>`), ...Z.azioni }; officina(Z);
}
void num;
