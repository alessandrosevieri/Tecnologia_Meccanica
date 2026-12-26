// Microscopio metallografico da banco: base, colonna, tavolino, revolver con tre obiettivi, oculari. Riusabile.
import { THREE, mat, scatola, cilindro, anello } from './utili.js';
import { BANCO } from './stanza.js';
export class Microscopio {
  constructor(s) {
    const g = this.g = new THREE.Group(); g.position.y = BANCO; s.add(g);
    scatola(g, mat.telaio, .4, .07, .5, 0, .035, -.02, .025); scatola(g, mat.telaio, .14, .5, .12, 0, .3, -.19, .03); scatola(g, mat.telaio, .15, .1, .4, 0, .57, -.06, .03);
    for (const x of [-.105, .105]) { cilindro(g, mat.scuro, .05, .045, x, .17, -.19, 'x'); cilindro(g, mat.acciaio, .026, .03, x * 1.33, .17, -.19, 'x'); }
    this.tav = new THREE.Group(); g.add(this.tav); scatola(this.tav, mat.scuro, .3, .022, .26, 0, 0, .04, .006); scatola(this.tav, mat.scuro, .1, .05, .16, 0, -.03, -.08, .006); cilindro(this.tav, mat.acciaio, .012, .09, .11, -.05, .06);
    this.pr = new THREE.Group(); this.tav.add(this.pr); cilindro(this.pr, mat.plastica, .05, .035, 0, .0285, .04, 'y', .05, 40); this.mm = new THREE.MeshStandardMaterial({ color: 0xc9cfd2, metalness: .85, roughness: .15 }); cilindro(this.pr, this.mm, .032, .003, 0, .0475, .04, 'y', .032, 32);
    this.rev = new THREE.Group(); this.rev.position.set(0, .515, .04); g.add(this.rev); cilindro(this.rev, mat.acciaio, .055, .03, 0, 0, 0, 'y', .06); [[.07, .022], [.1, .02], [.13, .018]].forEach(([l, r], k) => { const q = new THREE.Group(); q.rotation.y = k * Math.PI * 2 / 3; this.rev.add(q); const o = new THREE.Group(); q.add(o); o.position.set(0, -.012, .03); o.rotation.x = -.32; cilindro(o, mat.acciaio, r, l, 0, -l / 2, 0); cilindro(o, mat.scuro, r * .55, .012, 0, -l - .005, 0); anello(o, [mat.rosso, mat.giallo, mat.telaio][k], r, .003, 0, -l * .7, 0, 'y'); });
    this.rev.rotation.x = .32; scatola(g, mat.scuro, .19, .09, .15, 0, .655, 0, .03); for (const x of [-.045, .045]) { const o = new THREE.Group(); o.position.set(x, .69, .06); o.rotation.x = .95; g.add(o); cilindro(o, mat.scuro, .026, .13, 0, .065, 0); cilindro(o, mat.gomma, .032, .03, 0, .13, 0); }
    this.luce = new THREE.Mesh(new THREE.CircleGeometry(.014, 20), new THREE.MeshBasicMaterial({ color: 0xfff2cc })); this.luce.rotation.x = -Math.PI / 2; this.luce.position.set(0, .0505, .04); this.pr.add(this.luce);
  }
  // alto: 0..1 quota del tavolino; ob: obiettivo in asse; prov: c'è il provino; opaco: superficie attaccata; acceso
  stato({ alto = .5, ob = 1, prov = true, opaco = 0, acceso = true }) { this.tav.position.y = .235 + alto * .1; this.rev.children.slice(1).forEach((q, k) => { q.rotation.y = (k - ob) * Math.PI * 2 / 3; }); this.pr.visible = prov; this.mm.roughness = .12 + opaco * .5; this.luce.visible = acceso && prov; }
}
