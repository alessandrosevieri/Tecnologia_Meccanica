// DATI E TESTI DELLA MISSIONE «IL GETTO CON IL BUCO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // r: ritiro lineare %, T: temperatura di colata °C (tipiche), fino: inizio della solidificazione
  leghe: { 'Acciaio G20Mn5': { r: 2, T: 1580, fin: 1510 }, 'Lega di alluminio AlSi7Mg': { r: 1.2, T: 720, fin: 615 }, 'Bronzo CuSn10': { r: 1.5, T: 1150, fin: 1010 }, 'Ottone CuZn33Pb2': { r: 1.6, T: 1020, fin: 905 } },
  kMat: 1.2, km: .214, kman: 1.4,                                                    // modulo materozza / modulo getto; M = 0,214 · D se H = 1,5 · D; effetto del manicotto isolante
  grossa: 1.7, tolL: .6,                                                             // oltre questo rapporto si spreca metallo; tolleranza sul modello, mm
  colata: { kin: .05, kout: 1, vol: 6.4, a0: 15, a1: 60, min: .06, vel: 15 },         // siviera: afflusso per grado, deflusso, metallo totale, angolo a cui versa (piena, vuota), livello minimo, gradi al secondo
  nomi: ['Supporto', 'Staffa', 'Mensola', 'Corpo valvola']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Poco metallo in siviera: materozza più piccola, con manicotto isolante'];
export const SCOPO = { breve: 'Scopo: colare un getto sano, con il buco di ritiro fuori dal pezzo.', saprai: ['spiegare il ritiro del metallo;', 'calcolare il modulo di raffreddamento;', 'dimensionare e mettere una materozza;', 'maggiorare il modello;', 'colare tenendo pieno il bacino.'], argomenti: 'Fonderia in sabbia, ritiro, modulo termico, materozze, modello, colata, difetti dei getti.', prima: 'Volumi e superfici, percentuali.' };
export const TESTI = {
  inizio: ['Uno stampo vuoto, nella sabbia. Inclina la siviera e <b>riempilo</b>.', 'Pieno fino all’orlo. Che cosa succede dentro, mentre si raffredda?'],
  scoperta: 'Un buco nel pezzo. Raffreddandosi il metallo occupa <b>meno spazio</b>: l’ultima parte liquida resta senza rifornimento. Serve una riserva: la <b>materozza</b>.',
  giudizi: { buono: 'Getto sano', riprendere: 'Stampo da rifare', scarto: 'Da rifondere' },
  esiti: { buono: { t: 'Getto sano', d: 'Il buco è rimasto nella materozza, che si taglia via.' }, riprendere: { t: 'Stampo da rifare', d: 'Il getto è sano ma la materozza spreca troppo metallo.' }, scarto: { t: 'Da rifondere', d: 'Il difetto è dentro il pezzo, o la misura è sbagliata.' } },
  cause: {
    piccola: 'La materozza si è solidificata prima del pezzo: non ha potuto rifornirlo.', posto: 'La materozza non è sulla parte più grossa: il braccio sottile si è chiuso e il metallo non è passato.', grossa: 'Materozza enorme: più metallo da fondere due volte che nel pezzo.', quota: 'Il modello non aveva il ritiro giusto: il getto è fuori misura.',
    freddo: 'Metallo troppo freddo: si è fermato prima di riempire il braccio.', caldo: 'Metallo troppo caldo: gas sciolti e sabbia bruciata, il getto è spugnoso.', scoria: 'Il bacino si è svuotato durante la colata: sono entrate aria e scorie.', trabocca: 'Il bacino è traboccato e la colata si è interrotta.'
  },
  aiuti: {
    inizio: ['Inclina piano e tieni pieno lo stampo.', 'Guarda dove resta l’ultimo metallo liquido.', 'Principio: il metallo che si raffredda si ritira.'],
    leggi: ['La parte grossa si raffredda per ultima.', 'La misura del disegno è quella del pezzo freddo.', 'Principio: il buco nasce dove il metallo è liquido più a lungo.'],
    calcola: ['Modulo: volume diviso superficie che disperde calore.', 'La materozza deve raffreddarsi dopo il pezzo.', 'Principio: modulo più grande, raffreddamento più lento.'],
    lavora: ['La materozza va dove serve metallo per ultimo.', 'Tieni il bacino pieno per metà: la scoria galleggia.', 'Principio: la siviera si vuota, quindi va inclinata sempre di più.'],
    controlla: ['Guarda dove è finito il buco.', 'Controlla anche la lunghezza.', 'Principio: un getto si giudica dentro, non solo fuori.']
  }
};
export const SCHEDE = [
  { t: 'Ritiro', d: 'Da liquido a solido il metallo perde volume, circa dal 3 al 7 %. Da caldo a freddo si accorcia: è il ritiro lineare.', f: '' },
  { t: 'Modulo di raffreddamento', d: 'V è il volume, S la superficie che tocca la sabbia. Il tempo per solidificare cresce con il quadrato di M (regola di Chvorinov).', f: 'M = V / S   t = k · M²' },
  { t: 'Materozza', d: 'Riserva di metallo messa sulla parte più grossa. Deve solidificare per ultima: modulo almeno 1,2 volte.', f: 'Mm = 1,2 · M' },
  { t: 'Diametro della materozza', d: 'Vale per un cilindro alto 1,5 volte il diametro. Il manicotto isolante la fa lavorare come se fosse 1,4 volte più grande.', f: 'D = Mm / 0,214   D = Mm / (0,214 · 1,4)' },
  { t: 'Modello', d: 'È la forma che lascia l’impronta nella sabbia. Si fa più grande del pezzo, di quanto il metallo si ritirerà.', f: 'Lm = L · (1 + r / 100)' },
  { t: 'Colata', d: 'Il bacino va tenuto pieno: la scoria galleggia e resta fuori. Metallo freddo non riempie, troppo caldo assorbe gas.', f: '' },
  { t: 'Sicurezza', d: 'Acqua e metallo liquido insieme esplodono: stampo, siviera e attrezzi asciutti. Visiera, grembiule, ghette. Sfiati aperti. Nessuno davanti alla siviera.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Si calcola solo la parte grossa, come un blocco intero. Non si verifica se il volume della materozza basta, né la distanza che riesce a servire. Temperature, ritiri e coefficienti sono valori tipici. La colata dura pochi secondi. Non sostituisce l’addestramento in fonderia.', f: '' }
];
export const FILTRI = [['Lega', Object.fromEntries(Object.keys(DATI.leghe).map(k => [k, k])), i => i.lega]];
