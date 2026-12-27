// DATI E TESTI DELLA MISSIONE «GLI ATOMI IN FILA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, NA: 602.2, tol: 3, vol: 10, lambda: .15406,                         // tol in %; volume del campione cm³; lunghezza d'onda dei raggi X, nm (rame Kα1)
  // t: cella; a: lato in nm; M: massa atomica g/mol (valori a temperatura ambiente)
  metalli: { Rame: { t: 'cfc', a: .3615, M: 63.55 }, Nichel: { t: 'cfc', a: .3524, M: 58.69 }, Alluminio: { t: 'cfc', a: .405, M: 26.98 }, Argento: { t: 'cfc', a: .4086, M: 107.87 }, Ferro: { t: 'ccc', a: .2866, M: 55.85 }, Cromo: { t: 'ccc', a: .2885, M: 52 }, Tungsteno: { t: 'ccc', a: .3165, M: 183.84 }, Molibdeno: { t: 'ccc', a: .3147, M: 95.95 } },
  scambi: { Rame: 'Nichel', Nichel: 'Rame', Alluminio: 'Argento', Argento: 'Alluminio', Ferro: 'Cromo', Cromo: 'Ferro', Tungsteno: 'Molibdeno', Molibdeno: 'Tungsteno' },
  celle: { cfc: { nome: 'cubica a facce centrate', sigla: 'CFC', fam: '111', riga: 3 }, ccc: { nome: 'cubica a corpo centrato', sigla: 'CCC', fam: '110', riga: 2 } }
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Il lato della cella non è scritto: si ricava dall’angolo dei raggi X'];
export const SCOPO = { breve: 'Scopo: riconoscere un metallo dalla sua cella e trovare il piano su cui scorre.', saprai: ['distinguere celle CFC e CCC;', 'contare gli atomi che appartengono alla cella;', 'calcolare raggio atomico e densità;', 'trovare il piano più fitto;', 'spiegare perché i metalli si deformano.'], argomenti: 'Reticoli cristallini, cella elementare, densità, piani di scorrimento, raggi X.', prima: 'Potenze di dieci, volume del cubo, radice quadrata.' };
export const TESTI = {
  inizio: ['Atomi in fila dentro un metallo. Spingi la metà di sopra: riesce a <b>scorrere</b>?', 'Bloccata: gli atomi si incastrano. Ora il taglio segue una fila <b>fitta</b>. Spingi.'],
  scoperta: 'Scorre. I metalli si piegano senza rompersi perché gli atomi scivolano sui piani <b>più fitti</b>. Dove sono, dipende dalla cella.',
  giudizi: { buono: 'È il metallo dichiarato', scarto: 'Non è quel metallo', riprendere: 'Prova da rifare' },
  esiti: { buono: { t: 'È il metallo dichiarato', d: 'La massa torna con la cella misurata, e il piano di scorrimento è giusto.' }, scarto: { t: 'Non è quel metallo', d: 'Con quella cella la massa dovrebbe essere diversa.' }, riprendere: { t: 'Prova da rifare', d: 'Il piano scelto non è quello su cui il metallo scorre.' } },
  cause: { piano: 'Il piano scelto non è il più fitto: serve molta più forza e il metallo scorre altrove.' },
  aiuti: {
    inizio: ['Spingi e guarda la barra della forza.', 'Su una fila rada gli atomi cadono negli spazi vuoti.', 'Principio: più il piano è fitto, più è liscio.'],
    leggi: ['La cella è il mattone che si ripete.', 'Girala: guarda facce e centro.', 'Principio: stessa cella, stesso modo di deformarsi.'],
    calcola: ['Un atomo al vertice è diviso fra 8 celle, uno sulla faccia fra 2.', 'Gli atomi si toccano lungo una diagonale.', 'Principio: densità è massa degli atomi diviso volume della cella.'],
    lavora: ['Tre atomi non allineati fissano un piano.', 'Cerca quello dove gli atomi si toccano di più.', 'Principio: il piano fitto è anche quello più lontano dal vicino.'],
    controlla: ['Massa trovata diviso massa attesa.', 'Oltre il 3 % di scarto non è quel metallo.', 'Principio: la cella può essere simile, gli atomi no.']
  }
};
export const SCHEDE = [
  { t: 'Cella elementare', d: 'È il più piccolo cubo che, ripetuto, costruisce il metallo. Il lato a è di pochi decimi di nanometro.', f: '' },
  { t: 'CFC e CCC', d: 'CFC: atomi ai vertici e al centro delle facce (rame, alluminio, nichel, argento). CCC: atomi ai vertici e uno al centro (ferro, cromo, tungsteno, molibdeno).', f: '' },
  { t: 'Atomi per cella', d: 'Vertice: un ottavo. Faccia: metà. Centro: intero.', f: 'n = nv / 8 + nf / 2 + nc' },
  { t: 'Raggio atomico', d: 'CFC: gli atomi si toccano sulla diagonale della faccia. CCC: su quella del cubo.', f: 'r = a · √2 / 4   r = a · √3 / 4' },
  { t: 'Densità teorica', d: 'M in g/mol, a in nm. Il numero 602,2 mette insieme Avogadro e il cambio di unità.', f: 'ρ = n · M / (602,2 · a³)' },
  { t: 'Legge di Bragg', d: 'I raggi X rimbalzano sui piani distanti d. Dall’angolo si ricava d, poi il lato della cella.', f: 'd = λ / (2 · sin θ)   a = d · √N' },
  { t: 'Perché interessa in officina', d: 'I metalli CFC hanno molti piani fitti: si imbutiscono bene, anche al freddo. I CCC a bassa temperatura diventano fragili. Gli esagonali, come zinco e magnesio, si piegano poco.', f: '' },
  { t: 'Sicurezza', d: 'L’apparecchio a raggi X lavora chiuso, usato solo da chi è autorizzato. Qui i dati sono già misurati. Guanti per toccare il campione.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Gli atomi sono palline. Il metallo è puro e senza difetti: in quelli veri a scorrere sono le dislocazioni, con forze molto più basse. La forza mostrata è un confronto, non una misura. Un vero riconoscimento usa molte righe dello spettro. Non sostituisce il laboratorio.', f: '' }
];
export const FILTRI = [['Cella', { cfc: 'CFC', ccc: 'CCC' }, i => i.t], ['Esito', { ok: 'È quello dichiarato', no: 'È un altro' }, i => i.caso]];
