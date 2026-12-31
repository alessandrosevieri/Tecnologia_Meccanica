// DATI E TESTI DELLA MISSIONE «DALLA GHISA ALL'ACCIAIO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, C0: 4.2, T0: 1350, Cr: .2,                                              // ghisa d'altoforno: carbonio % e temperatura; carbonio del rottame
  Tf: 1538, a: 90.7, Ce: 4.3, Te: 1148, Cs: 2.11, Cp: .77, A1: 727, Cf: .02, Cc: 6.67, A0: 912, kA3: 211,   // punti del diagramma ferro-cementite, linee rese dritte
  ox: .93, scalda: 80, freddo: 25,                                                       // Nm³ di ossigeno per kg di carbonio; °C in più ogni 1 % bruciato; °C tolti da una carica di minerale
  sopra: 80, minimo: 25, massimo: 135,                                                  // °C sopra il liquidus alla colata: consigliato, minimo, massimo
  tol: { acciaio: .05, ghisa: .15 }, foto: 8, Si: [1.8, 2.4],
  tipi: { ipo: 'Acciaio, meno di 0,77 %', iper: 'Acciaio, più di 0,77 %', bianca: 'Ghisa bianca', grigia: 'Ghisa grigia' },
  nomi: { ipo: ['Albero di trasmissione', 'Perno saldabile'], iper: ['Lima', 'Pista di cuscinetto'], bianca: ['Corazza di mulino', 'Rullo antiusura'], grigia: ['Basamento di tornio', 'Disco freno'] }
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Si ricicla rottame nel convertitore: carbonio e temperatura partono più bassi'];
export const SCOPO = { breve: 'Scopo: usare il diagramma ferro-carbonio intero per fare un acciaio o una ghisa su richiesta.', saprai: ['leggere tutto il diagramma, dal liquido al freddo;', 'distinguere acciai e ghise dal carbonio;', 'seguire liquidus, solidus, Acm e A1;', 'riconoscere ledeburite, cementite e grafite;', 'usare la leva sulla struttura finale.'], argomenti: 'Diagramma ferro-carbonio completo, ghisa e acciaio, eutettico, ledeburite, cementite secondaria, ghisa bianca e grigia, affinazione.', prima: 'Diagramma di stato di due metalli, austenite, ferrite, perlite.' };
export const TESTI = {
  inizio: ['Ghisa liquida a <b>1300 °C</b>. Brucia il carbonio con l’ossigeno e tieni ferma la temperatura.'],
  scoperta: 'La temperatura non è cambiata, eppure <b>si è gelata</b>. Con meno carbonio il ferro fonde più in alto: per fare acciaio serve molto più calore.',
  giudizi: { buono: 'Come richiesto', riprendere: 'Da riprendere', scarto: 'Da rifondere' },
  esiti: { buono: { t: 'Getto come richiesto', d: 'Carbonio, colata e struttura sono giusti.' }, riprendere: { t: 'Lavoro da riprendere', d: 'Il metallo si può ancora sistemare, o la prova va rifatta.' }, scarto: { t: 'Getto da rifondere', d: 'Così il pezzo non serve a quello che è stato chiesto.' } },
  cause: { gelato: 'Troppo vicino al liquidus: il metallo si è gelato prima di riempire la forma.', caldo: 'Troppo caldo: la forma si brucia e il getto si riempie di pori.', alto: 'Troppo carbonio: serviva altro ossigeno.', basso: 'Troppo ossigeno: il carbonio è sceso sotto il richiesto e non torna indietro.', bianca: 'È venuta ghisa bianca: dura come vetro, l’utensile non la taglia. Per la grafite servono silicio e raffreddamento lento.', grigia: 'È venuta ghisa grigia: ha la grafite e non resiste all’usura come chiesto.', provini: 'I provini non sono stati presi nelle tre zone giuste: la struttura non è dimostrata.', foto: 'La foto campione scelta non somiglia al provino.' },
  aiuti: {
    inizio: ['Guarda il punto che si sposta a sinistra.', 'La linea che sale verso sinistra è il liquidus.', 'Principio: meno carbonio, più alta la fusione.'],
    leggi: ['0,77 e 2,11 % sono i confini da ricordare.', 'Sotto 2,11 % è acciaio, sopra è ghisa.', 'Principio: il carbonio decide la famiglia, il raffreddamento la struttura.'],
    calcola: ['Il carbonio da bruciare è la differenza, per la massa.', 'Leva: braccio opposto diviso tutta la leva.', 'Principio: sotto 727 °C l’austenite rimasta diventa perlite.'],
    lavora: ['Bruciare carbonio scalda: il minerale freddo corregge.', 'Guarda in quale zona del diagramma sta il punto.', 'Principio: a ogni linea attraversata nasce qualcosa di nuovo.'],
    controlla: ['Confronta carbonio e struttura con la richiesta.', 'Grafite nera a lamelle: ghisa grigia.', 'Principio: stesso carbonio, due ghise diverse.']
  }
};
export const SCHEDE = [
  { t: 'Acciaio e ghisa', d: 'Fino a 2,11 % di carbonio è acciaio: a caldo diventa tutto austenite e si può forgiare. Oltre è ghisa: ha l’eutettico, fonde in basso e cola bene.', f: '' },
  { t: 'Liquidus e solidus', d: 'Sopra il liquidus è tutto liquido. Il ferro puro fonde a 1538 °C, l’eutettico a 1148 °C.', f: 'Tl = 1538 − 90,7 · C' },
  { t: 'Le quattro linee dell’acciaio', d: 'Liquidus, solidus, A3 oppure Acm, e A1 a 727 °C. A3 vale sotto 0,77 %, Acm sopra.', f: 'A3 = 912 − 211 · √C   Acm = 727 + 421 · (C − 0,77) / (2,11 − 0,77)' },
  { t: 'Cementite secondaria', d: 'Oltre 0,77 % il carbonio in più esce dall’austenite come cementite, Fe3C, e forma una rete ai bordi dei grani. È durissima e fragile.', f: 'cm = (C − 0,77) / (6,67 − 0,77) · 100' },
  { t: 'Ledeburite', d: 'È l’eutettico della ghisa, con 4,3 % di carbonio: austenite e cementite fini. Sotto 727 °C la sua austenite diventa perlite.', f: 'le = (C − 2,11) / (4,3 − 2,11) · 100' },
  { t: 'Ghisa bianca e grigia', d: 'Raffreddata in fretta e con poco silicio: cementite, frattura bianca, durissima. Piano e con silicio: grafite a lamelle, frattura grigia, si lavora bene e smorza le vibrazioni.', f: 'CE = C + Si / 3' },
  { t: 'Convertitore', d: 'Si soffia ossigeno sulla ghisa liquida: il carbonio brucia e il calore basta a tenere fuso il metallo. Per non salire troppo si aggiunge minerale o rottame freddo.', f: 't = 0,93 · mC / q' },
  { t: 'Peritettico', d: 'Vicino a 1495 °C, sotto 0,5 % di carbonio, il ferro passa per un’altra forma, il ferro delta. Qui non è mostrato: conta soprattutto nella saldatura e nella colata continua.', f: '' },
  { t: 'Sicurezza', d: 'Acqua e metallo liquido insieme esplodono: rottame, minerale e forme asciutti. Cappotto alluminizzato, visiera, ghette. Il convertitore dà ossido di carbonio, che non ha odore e uccide: rilevatore e aspirazione.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Liquidus, solidus e Acm sono linee dritte. Manca la zona del ferro delta. Silicio, manganese, zolfo e fosforo non spostano le linee. Nel convertitore brucia solo carbonio. Le strutture sono disegnate. Non sostituisce il laboratorio.', f: '' }
];
export const FILTRI = [['Che cosa si fa', { ipo: 'Acciaio dolce o medio', iper: 'Acciaio duro', bianca: 'Ghisa bianca', grigia: 'Ghisa grigia' }, i => i.tipo]];
