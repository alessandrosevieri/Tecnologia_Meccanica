// Il tornio della missione «L'albero dal disegno»: contropunta, truciolo, usura dell'inserto. Le griffe finiscono in x = 0.
import { THREE, mat, scatola, cilindro, vuota, tela } from './utili.js';
import { Tornio, Tornito, ASSE, K } from './stanza.js';
export { ASSE, K };
const COL = { S235JR: 0xb4bcc0, C45: 0xaeb6bb, '42CrMo4': 0x9aa2a8, 6082: 0xd3d8da };
export class TornioAlbero extends Tornio {
  constructor(s) {
    super(s); this.pz = new Tornito(); this.g.add(this.pz.g); this.pz.g.position.y = ASSE; this.tex = {};
    // Contropunta: punta in x = 0 del suo gruppo, corpo appoggiato alle guide
    const c = this.contro = new THREE.Group(); this.g.add(c); const p = (m, r, l, x, r2) => cilindro(c, m, r * K, l * K, x * K, ASSE, 0, 'x', r2 === undefined ? r * K : r2 * K); p(mat.acciaio, .4, 11, 5.5, 6); p(mat.acciaio, 9, 60, 41); p(mat.zinco, 12, 6, 74); scatola(c, mat.telaio, 60 * K, .3, .34, 104 * K, ASSE - .06, -.04, .03); scatola(c, mat.telaio, 70 * K, .22, .42, 106 * K, ASSE - .26, -.05, .01); p(mat.zinco, 30, 5, 142); p(mat.scuro, 5, 16, 138); cilindro(c, mat.scuro, 4 * K, 22 * K, 154 * K, ASSE + 22 * K, 0, 'x');
    // Truciolo
    this.tru = Array.from({ length: 14 }, () => { const o = new THREE.Mesh(new THREE.TorusGeometry(2.2 * K, .55 * K, 5, 12, 4.6), new THREE.MeshStandardMaterial({ color: 0xc9a25a, metalness: .7, roughness: .35 })); o.visible = false; this.g.add(o); return { o, v: new THREE.Vector3(), t: 0 }; }); this.nt = 0;
    this.usato = new THREE.MeshStandardMaterial({ color: 0x3b3230, roughness: .9 }); this.sano = mat.giallo;
  }
  // tratti: [[xa, xb, R, chiave, f, Ra, ruvido]] dal mandrino alla punta, mm
  pezzo(tr, matK, luce) { this.pz.costruisci(tr.map(([a, b, R, k]) => [a, b, R, 0, k]), COL[matK] || 0xb4bcc0); this.pz.accendi(luce); for (const p of this.pz.parti) { const t = tr.find(q => q[3] === p.k), m = p.m.material; if (!t) { m.color.multiplyScalar(.86); continue; } const [, , , k0, f, Ra] = t; if (k0 === 'g') { m.color.multiplyScalar(.6); m.roughness = .72; m.metalness = .45; continue; } m.bumpMap = this.righe(f, p.m.geometry, Ra > 6); m.bumpScale = Ra > 6 ? Math.min(9, .6 + Ra * 1.05) : .03 + Ra * .09; m.roughness = Math.min(.66, .15 + Ra * .05); m.needsUpdate = true; } }
  righe(f, geo, onde) {
    const b = onde ? 'o' : 'f'; this.tex[b] ||= (() => { const t = tela(64, 64, c => { const g = c.createLinearGradient(0, 0, 0, 64); for (let i = 0; i <= 10; i++) { const u = i / 10 - .5, v = Math.round(255 * 4 * u * u); g.addColorStop(i / 10, `rgb(${v},${v},${v})`); } c.fillStyle = g; c.fillRect(0, 0, 64, 64); if (onde) for (let x = 0; x < 64; x += 8) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, 0, 4, 64); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t; })();
    const p = geo.attributes.position, h = Math.abs(p.getY(1) - p.getY(0)) / K || 30, n = Math.max(3, Math.round(h / (f * (onde ? 5 : 9)))), t = this.tex[b + n] ||= this.tex[b].clone(); t.repeat.set(onde ? 9 : 1, n); t.needsUpdate = true; return t;
  }
  attrezza(m, D0, s, punta) { this.stato(m, D0 / 2, 20); for (const o of this.griffe) o.position.x = 0; this.contro.visible = true; this.contro.position.x = (s + (punta ? 0 : 150)) * K; }
  utensile(x, r, inserto) { this.esterno(x, r); this.ut.children[0].material = inserto === 'ok' || !inserto ? this.sano : this.usato; this.ut.children[0].scale.setScalar(inserto === 'rotto' ? .55 : 1); this.punta = new THREE.Vector3(x * K, ASSE, r * K); }
  truciolo(dt, taglia, caldo) {
    if (taglia && (this.nt += dt) > .07) { this.nt = 0; const q = this.tru.find(x => !x.o.visible); if (q) { q.o.visible = true; q.t = 0; q.o.position.copy(this.punta).add(new THREE.Vector3(2 * K, 3 * K, 2 * K)); q.v.set(.25 + Math.random() * .3, .35 + Math.random() * .3, .3 + Math.random() * .3); q.o.material.color.set(caldo ? 0x33507a : 0xc2a878); } }
    let vivi = false; for (const q of this.tru) if (q.o.visible) { vivi = true; q.t += dt; q.v.y -= 2.6 * dt; q.o.position.addScaledVector(q.v, dt); q.o.rotation.x += dt * 9; q.o.rotation.y += dt * 6; if (q.o.position.y < ASSE - .3 || q.t > 1.4) q.o.visible = false; } return vivi;
  }
  puliscitrucioli() { for (const q of this.tru) q.o.visible = false; }
}
void vuota;
