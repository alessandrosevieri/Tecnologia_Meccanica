// Dita, mouse e tastiera sopra i disegni SVG. fn riceve il punto nelle unità del disegno.
const punto = (s, e) => { const r = s.getBoundingClientRect(), v = s.viewBox.baseVal, k = Math.min(r.width / v.width, r.height / v.height); return { x: (e.clientX - r.left - (r.width - v.width * k) / 2) / k + v.x, y: (e.clientY - r.top - (r.height - v.height * k) / 2) / k + v.y }; };
// Il disegno viene rifatto mentre si trascina: il dito resta legato al riquadro, che non cambia
export function tieniDito(e) { try { document.querySelector('#disegno')?.setPointerCapture(e.pointerId); } catch { /* il puntatore non c'è più */ } }
// Trascinamento: sel è il selettore dell'SVG (può essere ridisegnato mentre si trascina)
export function trascina(sel, fn, fine, inizia) {
  let g = null; document.addEventListener('pointerdown', e => { const s = e.target.closest?.(sel); if (!s || e.target.closest('.nodo')) return; const p = punto(s, e); if (inizia && inizia(p, e) === false) return; g = { p, id: e.pointerId }; e.preventDefault(); tieniDito(e); fn(p, p, true); });
  addEventListener('pointermove', e => { if (!g || e.pointerId !== g.id) return; const s = document.querySelector(sel); if (!s) { g = null; fine?.(); return; } const p = punto(s, e), q = g.p; g.p = p; fn(p, q, false); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (g) { g = null; fine?.(); } });
}
// Tocco o tasto sopra un punto del disegno: <g class="nodo" data-n="…" tabindex="0" role="button">
export function nodi(fn) {
  document.addEventListener('click', e => { const n = e.target.closest?.('.nodo'); if (n) fn(n.dataset.n); });
  document.addEventListener('keydown', e => { const n = e.target.closest?.('.nodo'); if (!n || !(e.key === ' ' || e.key === 'Enter')) return; e.preventDefault(); const j = n.dataset.n; fn(j); document.querySelector(`.nodo[data-n="${j}"]`)?.focus({ preventScroll: true }); });
}
