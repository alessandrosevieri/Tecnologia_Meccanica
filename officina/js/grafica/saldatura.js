// Posto di saldatura: banco in acciaio, giunto a T, generatore, bombola legata, torcia; cannello e piastra per il preriscaldo.
import { THREE, mat, scatola, cilindro, tubo } from './utili.js';
import { BANCO } from './stanza.js';
export class PostoSaldatura {
  constructor(s) {
    const g = this.g = new THREE.Group(); g.position.y = BANCO; s.add(g); scatola(g, mat.scuro, 1.1, .05, .6, .1, .025, 0, .008); this.pz = new THREE.MeshStandardMaterial({ color: 0x8d989d, metalness: .6, roughness: .45 }); this.t = new THREE.Group(); g.add(this.t); scatola(this.t, this.pz, .62, .02, .3, .12, .06, .03, .003); scatola(this.t, this.pz, .62, .2, .02, .12, .17, -.06, .003); this.c = cilindro(this.t, mat.allu, .012, .56, .12, .074, -.046, 'x', .012, 12); this.p = new THREE.Group(); g.add(this.p); for (const x of [-.045, .285]) scatola(this.p, this.pz, .325, .045, .34, x, .073, .02, .003);
    scatola(g, mat.telaio, .3, .42, .4, -.66, .21, -.06, .03); scatola(g, mat.scuro, .22, .12, .012, -.66, .31, .145, .006); for (const x of [-.72, -.6]) cilindro(g, mat.arancio, .02, .02, x, .18, .15, 'z'); const b = this.b = new THREE.Group(); b.position.set(.86, 0, -.16); g.add(b); this.bm = new THREE.MeshStandardMaterial({ color: 0x2f7a52, metalness: .3, roughness: .5 }); cilindro(b, this.bm, .085, .66, 0, .33, 0, 'y', .085, 32); cilindro(b, mat.scuro, .05, .06, 0, .69, 0, 'y', .03); cilindro(b, mat.rame, .03, .05, 0, .74, 0); scatola(b, mat.scuro, .2, .03, .2, 0, .42, -.02, .006);
    this.tor = tubo(g, mat.scuro, [[-.52, .3, .1], [-.3, .5, .2], [-.05, .38, .12], [.02, .2, .02]], .016); cilindro(g, mat.rame, .02, .07, .03, .165, 0, 'y', .014).rotation.z = .25;
  }
  stato({ piastra = false, allu = false, fatto = false, bombola = 0x2f7a52 }) { this.t.visible = !piastra; this.p.visible = piastra; this.c.visible = fatto; this.pz.color.set(allu ? 0xb4bcc0 : 0x7d888d); this.bm.color.set(bombola); }
}
export const VISTE_SALDA = (BANCO, piccolo) => ({ insieme: () => ({ da: [.5, BANCO + 1.1, 2.1], a: [.06, BANCO + .3, 0], largo: piccolo ? 1.75 : 1.95, alto: .95 }), vicino: () => ({ da: [.3, BANCO + .65, .95], a: [.1, BANCO + .1, 0], largo: .8, alto: .45 }), fronte: () => ({ da: [.1, BANCO + .5, 2.1], a: [.08, BANCO + .32, 0], largo: 1.85, alto: .9 }) });
