// Lappatrice da banco: vasca, disco girevole con la carta, rubinetto, campione inglobato.
import { THREE, mat, scatola, cilindro, anello, tubo } from './utili.js';
import { BANCO } from './stanza.js';
const COL = { P120: 0x6a5a4a, P320: 0x5b5148, P800: 0x4c4a4b, P2500: 0x3f464d, panno: 0x2f5a6b };
export class Lappatrice {
  constructor(s) { const g = this.g = new THREE.Group(); g.position.set(0, BANCO, 0); s.add(g); scatola(g, mat.telaio, .8, .16, .62, 0, .08, 0, .03); anello(g, mat.plastica, .255, .028, 0, .17, .02, 'y', 48); this.m = new THREE.MeshStandardMaterial({ color: 0x5b5148, roughness: .95 }); this.d = new THREE.Group(); this.d.position.set(0, .165, .02); g.add(this.d); cilindro(this.d, mat.allu, .235, .012, 0, 0, 0, 'y', .235, 56); cilindro(this.d, this.m, .228, .004, 0, .008, 0, 'y', .228, 56); tubo(g, mat.acciaio, [[-.3, .16, -.22], [-.3, .42, -.22], [-.22, .46, -.14], [-.12, .4, -.06]], .013); this.ac = cilindro(g, new THREE.MeshStandardMaterial({ color: 0xa8d4dc, transparent: true, opacity: .55, roughness: .1 }), .007, .22, -.12, .29, -.055); this.c = new THREE.Group(); g.add(this.c); cilindro(this.c, mat.plastica, .05, .05, 0, 0, 0, 'y', .05, 40); cilindro(this.c, mat.acciaio, .03, .003, 0, -.0255, 0); for (const [x, m] of [[.22, mat.arancio], [.3, mat.rosso]]) cilindro(g, m, .018, .02, x, .1, .315, 'z'); }
  stato({ carta = 'P120', acqua = false }) { this.m.color.set(COL[carta] || COL.P120); this.ac.visible = acqua; this.c.position.set(.11, .2035, .06); }
}
