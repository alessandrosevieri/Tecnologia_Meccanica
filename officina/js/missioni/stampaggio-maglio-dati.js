// DATI E TESTI DELLA MISSIONE «LO STAMPO NON PIENO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, snello: 2.5, eta: .8, H: 1.2, g: 9.81, fi: 1.6,                      // L/d massimo; rendimento del colpo; corsa del maglio m; deformazione media φ
  barre: [25, 30, 35, 40, 45, 50, 55, 60, 70],                                       // tondi in magazzino, mm
  // min, max: campo di temperatura °C; kf: resistenza a caldo N/mm² (a metà campo); raf: °C persi al secondo e a ogni colpo. Valori tipici
  leghe: { 'Acciaio C45': { min: 850, max: 1220, kf: 60, raf: [12, 12] }, 'Acciaio 42CrMo4': { min: 870, max: 1200, kf: 75, raf: [12, 12] }, 'Ottone CuZn40Pb2': { min: 650, max: 780, kf: 45, raf: [4.2, 4.4] }, 'Alluminio EN AW-6082': { min: 400, max: 510, kf: 50, raf: [3.5, 3.8] } },
  magli: [300, 400, 500, 750],                                                       // massa battente, kg
  nomi: ['Flangia', 'Mozzo', 'Corpo per ingranaggio', 'Rullo guida']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Maglio più piccolo: più colpi, e bisogna riscaldare a metà'];
export const SCOPO = { breve: 'Scopo: riempire uno stampo a caldo, senza vuoti, pieghe o cricche.', saprai: ['calcolare il volume con la bava;', 'scegliere barra e taglio;', 'restare nel campo di temperatura;', 'calcolare energia e numero di colpi;', 'riconoscere i difetti di stampaggio.'], argomenti: 'Fucinatura, stampaggio a caldo, bava, spezzone, maglio, energia, difetti.', prima: 'Volume del cilindro, energia potenziale, percentuali.' };
export const TESTI = {
  inizio: ['Una barra di acciaio <b>fredda</b> fra due stampi. Alza il maglio e colpisci.', 'Crepata, e lo stampo è vuoto. Ora è a <b>1200 °C</b>. Colpisci.'],
  scoperta: 'A caldo il metallo scorre e riempie lo stampo. Ma si raffredda in fretta, e il volume deve essere <b>giusto</b>: poco lascia vuoti, troppo non fa chiudere.',
  giudizi: { buono: 'Pezzo buono', riprendere: 'Da ribattere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'Stampo pieno, bava sottile, nessuna cricca.' }, riprendere: { t: 'Da ribattere', d: 'Lo stampo non è chiuso: il metallo c’è, serve altra energia a caldo.' }, scarto: { t: 'Da scartare', d: 'Il difetto non si può recuperare battendo ancora.' } },
  cause: { aperto: 'Pochi colpi: lo stampo non è arrivato a chiudersi.', vuoto: 'Spezzone troppo corto: non c’è abbastanza metallo per riempire gli spigoli.', bava: 'Spezzone troppo lungo: la bava è grossa e gli stampi non si toccano. Il pezzo resta alto.', piega: 'Spezzone troppo snello: si è piegato e il metallo si è chiuso su sé stesso.', bruciato: 'Troppo caldo: i bordi dei grani si sono fusi e ossidati. Il metallo è bruciato.', cricca: 'Colpito sotto la temperatura minima: il metallo si è aperto.' },
  aiuti: {
    inizio: ['Alza e lascia: conta l’altezza.', 'Confronta freddo e caldo.', 'Principio: a caldo il metallo resiste dieci volte meno.'],
    leggi: ['Il volume del pezzo è scritto, la bava si aggiunge.', 'Ogni lega ha il suo campo di temperatura.', 'Principio: il volume non si crea battendo.'],
    calcola: ['Prima il volume, poi diametro e lunghezza dello spezzone.', 'Energia del colpo: massa, g, altezza e rendimento.', 'Principio: i colpi servono a dare tutta l’energia di deformazione.'],
    lavora: ['Scalda vicino al massimo, senza superarlo.', 'Colpi pieni e svelti: il pezzo si raffredda.', 'Principio: sotto la temperatura minima non si batte, si riscalda.'],
    controlla: ['Guarda gli spigoli, la bava e la superficie.', 'Se lo stampo non è chiuso ma il metallo basta, si ribatte.', 'Principio: volume, temperatura, energia. Il difetto viene da uno di questi.']
  }
};
export const SCHEDE = [
  { t: 'Fucinatura e stampaggio', d: 'Fucinatura libera: colpi fra utensili semplici, per pezzi grandi o singoli. Stampaggio: il metallo riempie un’impronta, per grandi serie. Le fibre seguono la forma e il pezzo è più tenace.', f: '' },
  { t: 'Bava', d: 'Il metallo in più esce fra gli stampi, si raffredda e fa da tappo: così gli spigoli si riempiono. Poi si trancia.', f: 'V = Vp · (1 + b / 100)' },
  { t: 'Spezzone', d: 'Se è alto più di 2,5 volte il diametro si piega. Si sceglie il tondo del magazzino per eccesso.', f: 'd = ∛(4 · V / (2,5 · π))   L = 4 · V / (π · d²)' },
  { t: 'Energia di deformazione', d: 'kf in N/mm² e V in cm³ danno l’energia in joule. φ dice quanto si deforma.', f: 'W = kf · V · φ' },
  { t: 'Energia del colpo', d: 'Massa battente che cade da H. Il rendimento dice quanta energia arriva al pezzo.', f: 'E = m · g · H · η' },
  { t: 'Maglio e pressa', d: 'Il maglio dà energia, a colpi. La pressa dà forza, in una corsa sola: più precisa e meno rumorosa.', f: '' },
  { t: 'Sicurezza', d: 'Visiera, guanti, grembiule e cuffie. Pinze per il pezzo, mai le mani fra gli stampi. Puntello di sicurezza prima di pulire. Stampi preriscaldati e asciutti.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La forma è uguale per tutti i pezzi. La resistenza a caldo cresce in modo lineare mentre la temperatura scende. L’energia usa un valore medio di φ. La bava ammessa è un campo semplice. Temperature e resistenze sono valori tipici. Non sostituisce l’addestramento in reparto.', f: '' }
];
export const FILTRI = [['Lega', Object.fromEntries(Object.keys(DATI.leghe).map(k => [k, k])), i => i.lega]];
