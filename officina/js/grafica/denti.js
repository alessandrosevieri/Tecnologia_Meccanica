// Tre denti e un martello: tutto duro, tutto tenero, duro solo fuori. Usato nella prova iniziale.
import { THREE, mat, scatola, cilindro, vuota } from './utili.js';
import { BANCO } from './stanza.js';
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), W = .2, H = .3, S = .16, Y = BANCO + .1;
export const POS = [-.42, 0, .42];
export class Denti {
  constructor(s) {
    const g = this.g = new THREE.Group(); s.add(g); scatola(g, mat.telaio, 1.3, .1, .4, 0, BANCO + .05, 0, .01); this.d = POS.map(x => { const q = new THREE.Group(); q.position.set(x, Y, 0); g.add(q); return q; }); this.m = new THREE.MeshStandardMaterial({ color: 0xa4adb1, metalness: .7, roughness: .36 }); this.sez = new THREE.MeshStandardMaterial({ color: 0xb9c2c6, metalness: .3, roughness: .6 }); this.pel = new THREE.MeshStandardMaterial({ color: 0x3c4a55, metalness: .3, roughness: .55 });
    this.mar = new THREE.Group(); g.add(this.mar); scatola(this.mar, mat.scuro, .26, .1, .1, 0, 0, 0, .012); cilindro(this.mar, mat.legno, .018, .6, .02, 0, .34, 'z'); this.f = '';
  }
  forma(pt, m, dep = S, z = 0) { const s = new THREE.Shape(); pt.forEach(([x, y], k) => k ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); const o = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: dep, bevelEnabled: false }), m); o.position.z = z - dep / 2; o.castShadow = o.receiveShadow = true; return o; }
  // fatti: quanti denti sono già stati colpiti; t: colpo in corso 0..1
  stato(fatti, t) {
    const f = String(fatti); if (f !== this.f) { this.f = f; const a = W / 2, b = W * .3, T = [[-a, 0], [a, 0], [b, H], [-b, H]]; this.d.forEach((q, k) => { vuota(q); const col = k < fatti; if (k === 0 && col) { q.add(this.forma([[-a, 0], [a, 0], [a * .86, H * .3], [.02, H * .42], [-.03, H * .3], [-a * .88, H * .36]], this.m)); const p = this.forma([[-b, 0], [b, 0], [b * .8, .13], [-b * .9, .15]], this.m); p.rotation.set(.2, .7, 1.35); p.position.set(.2, .055, .12); q.add(p); const r = this.forma([[-.03, 0], [.035, 0], [.01, .05]], this.m, .07); r.rotation.set(1.3, 0, .6); r.position.set(-.13, .035, .15); q.add(r); } else if (k === 1 && col) q.add(this.forma([[-a, 0], [a, 0], [a * .98, H * .45], [b + .1, H * .86], [-b + .1, H * .95], [-a * .7, H * .5]], this.m)); else q.add(this.forma(T, this.m)); if (k === 2 && fatti > 2) { const z = S / 2 + .002, o = this.forma(T, this.pel, .003, z), n = this.forma([[-a + .024, 0], [a - .024, 0], [b - .022, H - .024], [-b + .022, H - .024]], this.sez, .003, z + .003); q.add(o, n); } }); }
    const k = Math.min(2, fatti), u = fatti > 2 ? 0 : t < .5 ? t * 2 : (1 - t) * 2; this.mar.visible = fatti < 3; this.mar.position.set(POS[k], Y + H + .08 + (1 - u * u) * .26, .02); this.mar.rotation.x = -(1 - u) * .5; this.punta = V(POS[k], Y + H + .1, .1);
  }
}
