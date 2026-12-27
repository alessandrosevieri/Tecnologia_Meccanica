// Maglio a caduta con due stampi e fornetto a fianco. Per la vista del reparto.
import { THREE, mat, scatola, cilindro } from './utili.js';
import { BANCO } from './stanza.js';
export class Maglio {
  constructor(s) {
    const g = this.g = new THREE.Group(); g.position.y = BANCO; s.add(g); scatola(g, mat.ghisa, .72, .16, .5, .1, .08, 0, .02); for (const x of [-.18, .38]) { scatola(g, mat.telaio, .09, 1.05, .16, x, .68, 0, .012); scatola(g, mat.acciaio, .02, .95, .06, x + (x < 0 ? .052 : -.052), .7, 0, .004); } scatola(g, mat.telaio, .72, .12, .26, .1, 1.24, 0, .02); cilindro(g, mat.scuro, .06, .16, .1, 1.36, 0, 'x', .06);
    scatola(g, mat.alluScuro, .3, .1, .28, .1, .21, 0, .008); this.b = new THREE.Group(); g.add(this.b); scatola(this.b, mat.alluScuro, .3, .1, .28, .1, 0, 0, .008); scatola(this.b, mat.telaio, .42, .24, .3, .1, .17, 0, .02); cilindro(this.b, mat.acciaio, .018, .5, .1, .52, 0); this.pz = cilindro(g, new THREE.MeshStandardMaterial({ color: 0x8d989d, metalness: .4, roughness: .6 }), .035, .11, .1, .31, 0, 'y', .035, 32);
    const f = this.f = new THREE.Group(); f.position.set(-.72, 0, -.02); g.add(f); scatola(f, mat.telaio, .42, .46, .42, 0, .23, 0, .025); scatola(f, mat.scuro, .24, .2, .02, 0, .24, .205, .006); this.luce = new THREE.Mesh(new THREE.PlaneGeometry(.2, .15), new THREE.MeshBasicMaterial({ color: 0x3a1a0c })); this.luce.position.set(0, .24, .217); f.add(this.luce);
  }
  stato({ alza = 1, T = 20, forno = 0, dentro = false }) { this.b.position.y = .43 + alza * .34; this.pz.visible = true; this.pz.position.set(dentro ? -.45 : .1, dentro ? .055 : .315, dentro ? .32 : 0); const c = T > 500 ? new THREE.Color(0xff8a2a) : new THREE.Color(0x8d989d); this.pz.material.color.copy(c); this.pz.material.emissive.set(T > 500 ? 0xc24a08 : 0); this.luce.material.color.set(forno ? 0xff9a3c : 0x3a1a0c); }
}
