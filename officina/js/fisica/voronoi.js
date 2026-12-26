// Grani: celle di Voronoi in un quadrato, area, vicinanza. Nessuna grafica.
export function semi(g, n, L) { const S = [], d = L / Math.sqrt(n) * .62; for (let k = 0; S.length < n && k < n * 60; k++) { const x = g.n() * L, y = g.n() * L; if (S.every(q => Math.hypot(q[0] - x, q[1] - y) > d)) S.push([x, y]); } return S; }
export function celle(S, L, r = 0) {
  return S.map((a, i) => { let P = [[-r, -r], [L + r, -r], [L + r, L + r], [-r, L + r]]; for (let j = 0; j < S.length && P.length; j++) { if (j === i) continue; const b = S[j], nx = b[0] - a[0], ny = b[1] - a[1], c = (b[0] * b[0] + b[1] * b[1] - a[0] * a[0] - a[1] * a[1]) / 2, f = p => p[0] * nx + p[1] * ny - c, Q = []; for (let k = 0; k < P.length; k++) { const p = P[k], q = P[(k + 1) % P.length], u = f(p), v = f(q); if (u <= 0) Q.push(p); if (u * v < 0) { const t = u / (u - v); Q.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } P = Q; } return P; });
}
export const area = P => Math.abs(P.reduce((s, p, k) => { const q = P[(k + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// Le due celle più vicine a un punto e quanto dista il confine fra loro
export function dove(S, x, y) { let a = -1, b = -1, da = 1e9, db = 1e9; S.forEach((s, i) => { const d = Math.hypot(s[0] - x, s[1] - y); if (d < da) { b = a; db = da; a = i; da = d; } else if (d < db) { b = i; db = d; } }); const D = b < 0 ? 1 : Math.hypot(S[a][0] - S[b][0], S[a][1] - S[b][1]); return { a, b, margine: (db * db - da * da) / (2 * D) }; }
