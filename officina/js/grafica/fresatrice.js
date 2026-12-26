// Fresatrice verticale. Il mandrino sta fermo in x = 0, z = 0 e scende. La tavola porta morsa e pezzo. 1 mm = K.
// Pezzo: faccia di riferimento in x = 0 (locale), faccia superiore a quota alta(), cava lungo z.
import { THREE, mat, scatola, cilindro, vuota, tela } from './utili.js';
import { K } from './stanza.js';
export { K };
export const TAV = .6, GAN = TAV + .09, V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const COL = { S235JR: 0xb4bcc0, C45: 0xaeb6bb, '42CrMo4': 0x9aa2a8, 6082: 0xd3d8da };
export class Blocco {
  constructor() { this.g = new THREE.Group(); }
  // prof: funzione x -> profondità; X: punti di stacco. Torna la sagoma in mm
  sagoma(P, w, h, F) { const X = F.tagli(P, 0, w), S = [[0, -h], [0, 0]]; S.length = 0; S.push([0, -h]); for (let k = 0; k < X.length - 1; k++) { const y = -F.fondo(P, (X[k] + X[k + 1]) / 2); S.push([X[k], y], [X[k + 1], y]); } S.push([w, -h]); return S.filter((q, k) => !k || Math.hypot(q[0] - S[k - 1][0], q[1] - S[k - 1][1]) > 1e-4); }
  // tratti: [[P, za, zb]] in mm, z verso chi guarda
  costruisci(tr, w, h, F, col) {
    const firma = JSON.stringify([tr, w, h, col]); if (firma === this.firma) return; this.firma = firma; vuota(this.g); const A = new THREE.MeshStandardMaterial({ color: col, metalness: .62, roughness: .42 }), B = new THREE.MeshStandardMaterial({ color: new THREE.Color(col).multiplyScalar(.9), metalness: .7, roughness: .3 }), L = new THREE.LineBasicMaterial({ color: 0x20272b, transparent: true, opacity: .55 });
    for (const [P, za, zb] of tr) { if (zb - za < .05) continue; const s = new THREE.Shape(); this.sagoma(P, w, h, F).forEach(([x, y], k) => k ? s.lineTo(x * K, y * K) : s.moveTo(x * K, y * K)); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: (zb - za) * K, bevelEnabled: false }), o = new THREE.Mesh(g, [A, B]); o.castShadow = o.receiveShadow = true; o.position.z = za * K; this.g.add(o); if (tr.length < 2) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), L); e.position.z = za * K; this.g.add(e); } }
  }
}
export class Fresatrice {
  constructor(s) {
    const g = this.g = new THREE.Group(); s.add(g); scatola(g, mat.telaio, .72, 2.7, .6, 0, .75, -1.25, .04); scatola(g, mat.telaio, .5, .42, 1.3, 0, 1.98, -.55, .04); this.testa = scatola(g, mat.telaio, .4, .5, .42, 0, 1.92, 0, .04); cilindro(g, mat.zinco, .13, .1, 0, 1.63, 0); scatola(g, mat.telaio, .62, .5, 1.0, 0, .1, -.4, .03);
    const t = this.tav = new THREE.Group(); g.add(t); scatola(t, mat.ghisa, 1.7, .1, .56, .15, TAV - .05, 0, .008); for (const z of [-.16, 0, .16]) scatola(t, mat.scuro, 1.7, .004, .03, .15, TAV + .0005, z, 0); scatola(t, mat.telaio, 1.2, .1, .4, .15, TAV - .15, 0, .01);
    // Morsa: ganascia fissa a sinistra, mobile a destra
    this.mor = new THREE.Group(); t.add(this.mor); scatola(this.mor, mat.telaio, 1.02, .086, .36, .22, TAV + .046, 0, .01); scatola(this.mor, mat.scuro, .1, .2 + .02, .4, -.0502, GAN + .09, 0, .004); this.mob = new THREE.Group(); this.mor.add(this.mob); scatola(this.mob, mat.scuro, .1, .22, .4, .0502, GAN + .09, 0, .004); cilindro(this.mob, mat.zinco, .024, .3, .24, GAN + .06, 0, 'x'); this.vol = new THREE.Group(); this.vol.position.set(.4, GAN + .06, 0); this.mob.add(this.vol); cilindro(this.vol, mat.acciaio, .034, .05, 0, 0, 0, 'x'); cilindro(this.vol, mat.acciaio, .01, .26, .01, 0, 0);
    this.par = [0, 1].map(() => scatola(this.mor, mat.acciaio, .03, 1, .34, 0, 0, 0, 0)); this.pz = new Blocco(); this.mor.add(this.pz.g);
    // Martello di gomma sulla tavola
    this.maz = new THREE.Group(); t.add(this.maz); cilindro(this.maz, mat.gomma, .04, .12, 0, .042, 0, 'x'); cilindro(this.maz, mat.legno, .012, .24, 0, .042, .14, 'z'); this.maz.position.set(-.5, TAV, -.05);
    const u = this.ut = new THREE.Group(); g.add(u); this.pun = new THREE.Group(); u.add(this.pun); this.man = new THREE.Group(); u.add(this.man); cilindro(this.man, mat.acciaio, .09, .1, 0, 0, 0, 'y', .105); cilindro(this.man, mat.zinco, .06, .7, 0, .4, 0); for (let k = 0; k < 6; k++) { const o = scatola(this.man, mat.scuro, .012, .06, .02, .095 * Math.cos(k * Math.PI / 3), 0, .095 * Math.sin(k * Math.PI / 3), 0); o.rotation.y = -k * Math.PI / 3; }
    this.chi = new THREE.Group(); u.add(this.chi); scatola(this.chi, mat.scuro, .2, .03, .05, .17, 0, .06, .006);
    this.rip = new THREE.Group(); g.add(this.rip); const c = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .34, 40, 1, true, -1.25, 2.5), new THREE.MeshStandardMaterial({ color: 0xe8c65a, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false })); this.rip.add(c); for (const y of [-.17, .17]) { const q = new THREE.Mesh(new THREE.TorusGeometry(.36, .007, 6, 30, 2.5), mat.giallo); q.rotation.set(Math.PI / 2, 0, .32); q.position.y = y; this.rip.add(q); }
    this.tru = Array.from({ length: 16 }, () => { const o = new THREE.Mesh(new THREE.TorusGeometry(1.6 * K, .5 * K, 4, 8, 3), new THREE.MeshStandardMaterial({ color: 0xc2a878, metalness: .7, roughness: .35 })); o.visible = false; g.add(o); return { o, v: V(0, 0), t: 0 }; }); this.nt = 0;
  }
  monta(cosa, D, stato) { // 'cerca' | 'fresa' | ''
    const k = cosa + D + stato; if (k === this.cosa) return; this.cosa = k; vuota(this.pun); this.tip = null; const L = cosa === 'cerca' ? 46 : 44; this.lung = L; if (cosa === 'cerca') { cilindro(this.pun, mat.acciaio, D / 2 * K, 30 * K, 0, 31 * K, 0); this.tip = new THREE.Group(); this.pun.add(this.tip); cilindro(this.tip, mat.zinco, D / 2 * K, 12 * K, 0, 6 * K, 0); cilindro(this.tip, mat.scuro, D / 2 * K * .86, 3 * K, 0, 13.4 * K, 0); }
    else if (cosa) { const h = stato === 'rotta' ? 9 : 26, da = 0; cilindro(this.pun, this.tagliente(stato), D / 2 * K, h * K, 0, (da + h / 2) * K, 0); if (stato !== 'rotta') { cilindro(this.pun, mat.acciaio, D / 2 * K * .97, 20 * K, 0, 36 * K, 0); } this.pun.position.y = stato === 'rotta' ? 30 * K : 0; } if (cosa !== 'fresa' || stato !== 'rotta') this.pun.position.y = 0; this.man.position.y = (L + 9) * K; this.chi.position.y = (L + 9) * K;
  }
  tagliente(st) { const usa = st === 'usurata'; return this['m' + st] ||= new THREE.MeshStandardMaterial({ map: tela(64, 64, c => { c.fillStyle = usa ? '#6d625a' : '#c9ced1'; c.fillRect(0, 0, 64, 64); c.strokeStyle = usa ? '#2c2523' : '#6d777c'; c.lineWidth = 7; for (const d of [-64, -32, 0, 32, 64]) { c.beginPath(); c.moveTo(d, 64); c.lineTo(d + 64, 0); c.stroke(); } }), metalness: .7, roughness: .35 }); }
  alta(h, hp) { return GAN + (hp + h) * K; }
  // o: { hp, w, h, bloccato, batt, tratti, col, F }
  pezzo(o) { this.mob.position.x = (o.w + (o.bloccato ? 0 : 7)) * K; this.par.forEach((q, k) => { q.scale.y = o.hp * K; q.position.set((k ? o.w - 7 : 7) * K, GAN + o.hp * K / 2, 0); q.visible = o.hp > 0; }); this.pz.costruisci(o.tratti, o.w, o.h, o.F, COL[o.col] || 0xb4bcc0); this.pz.g.position.set(o.salta ? 30 * K : 0, this.alta(o.h, o.hp) + (o.salta ? 26 * K : 0), 0); this.pz.g.rotation.set(o.bloccato && !o.batt ? .012 : 0, 0, o.salta ? -.45 : 0); this.vol.rotation.x = o.bloccato ? 1.1 : 0; }
  // asse in x (mm dalla faccia A), z locale (mm), punta a quota y (mm sopra la faccia superiore)
  porta(x, z, y, alto) { this.tav.position.set(-x * K, 0, -z * K); this.ut.position.y = alto + y * K; this.quota = alto; this.punta = V(0, alto + y * K, 0); this.rip.position.y = alto + (this.chiuso ? .1 : .52); }
  sicuro(m) { this.rip.visible = !m.via; this.chi.visible = !!m.chiave; this.chiuso = !!m.riparo; }
  truciolo(dt, taglia, caldo) { if (taglia && (this.nt += dt) > .05) { this.nt = 0; const q = this.tru.find(x => !x.o.visible); if (q) { q.o.visible = true; q.t = 0; q.o.position.copy(this.punta).setY(this.quota).add(V((Math.random() - .5) * .04, .01, .02)); q.v.set((Math.random() - .5) * .9, .5 + Math.random() * .4, .25 + Math.random() * .5); q.o.material.color.set(caldo ? 0x33507a : 0xc2a878); } } let vivi = false; for (const q of this.tru) if (q.o.visible) { vivi = true; q.t += dt; q.v.y -= 3 * dt; q.o.position.addScaledVector(q.v, dt); q.o.rotation.x += dt * 9; q.o.rotation.y += dt * 6; if (q.o.position.y < TAV || q.t > 1.2) q.o.visible = false; } return vivi; }
}
