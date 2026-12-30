// DATI E TESTI DELLA MISSIONE «STRATO SU STRATO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, Cs: 2, sbalzo: 45,                                                     // coefficiente di sicurezza; inclinazione minima senza supporti, gradi
  // sp resistenza lungo gli strati, sz fra uno strato e l'altro, N/mm²; T ugello °C. Valori tipici, riempimento 100 %
  mat: { PLA: { sp: 50, sz: 28, T: 210 }, PETG: { sp: 46, sz: 26, T: 240 }, ABS: { sp: 36, sz: 18, T: 245 }, 'PA con fibra corta': { sp: 85, sz: 35, T: 265 } },
  strati: [.1, .2, .3], nomi: ['Tirante di carter', 'Biella di leva', 'Asta di fermo', 'Tirante di sonda']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Carico più alto: serve una posizione più sdraiata, con i supporti'];
export const SCOPO = { breve: 'Scopo: orientare un tirante sul piano di stampa perché regga il carico, con meno supporti possibile.', saprai: ['spiegare perché un pezzo stampato è più debole fra gli strati;', 'calcolare l’inclinazione massima dal carico;', 'decidere quando servono i supporti;', 'stimare strati e tempo di stampa;', 'scegliere temperatura e altezza dello strato.'], argomenti: 'Produzione additiva: deposizione di filamento, anisotropia, supporti, orientamento, polveri metalliche.', prima: 'Trazione, tensione, coefficiente di sicurezza.' };
export const TESTI = {
  inizio: ['Questo tirante è stampato <b>in piedi</b>. Tiralo.'],
  scoperta: 'Si è aperto <b>fra due strati</b>, a poco più di metà del carico che regge il materiale. Gli strati sono incollati uno sull’altro, non fusi insieme.',
  giudizi: { buono: 'Pezzo buono', riprendere: 'Stampa da rivedere', scarto: 'Pezzo da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'Regge il carico con il margine richiesto.' }, riprendere: { t: 'Stampa da rivedere', d: 'Il pezzo regge, ma superficie o tempo non vanno.' }, scarto: { t: 'Pezzo da scartare', d: 'Rotto, oppure crollato in stampa.' } },
  cause: { crolla: 'Sbalzo senza supporti: i fili sono stati posati nel vuoto e il pezzo è crollato.', freddo: 'Ugello troppo freddo: gli strati non si sono saldati.', strati: 'Troppo in piedi per questo carico: si è aperto fra gli strati.', fili: 'Ugello troppo caldo: fili e gocce su tutta la superficie.', spreco: 'Supporti non necessari: più materiale, più tempo e una faccia rovinata.', gradini: 'Strato più alto di quello richiesto: gradini visibili.', lento: 'Strato più sottile del necessario: ore in più senza vantaggio.' },
  aiuti: {
    inizio: ['Trascina la maniglia, o premi il tasto.', 'Guarda dove si apre.', 'Principio: un pezzo a strati è forte in una direzione e debole nell’altra.'],
    leggi: ['Servono carico, diametro e strato massimo.', 'Il materiale ha due resistenze.', 'Principio: conta la direzione del carico rispetto agli strati.'],
    calcola: ['Prima la tensione con il margine, poi l’angolo.', 'Sdraiato, il coseno vale 1: resistenza piena.', 'Principio: più in piedi, meno resistenza.'],
    lavora: ['Sotto i 45 gradi servono i supporti.', 'Resta sotto l’angolo calcolato.', 'Principio: si usa l’angolo più comodo che regge ancora.'],
    controlla: ['Ha retto il carico di prova?', 'Superficie e strato sono quelli richiesti?', 'Principio: l’orientamento si decide prima, non si corregge dopo.']
  }
};
export const SCHEDE = [
  { t: 'Deposizione di filamento', d: 'Un ugello fonde il filo e lo posa strato dopo strato. Ogni strato si salda a quello sotto solo in parte.', f: '' },
  { t: 'Resistenza e inclinazione', d: 'φ è l’angolo fra l’asse del pezzo e il piano. σp vale lungo gli strati, σz fra gli strati.', f: 'σR = σz + (σp − σz) · cos²φ' },
  { t: 'Angolo massimo', d: 'È quello per cui la resistenza è uguale alla tensione richiesta.', f: 'φ = arccos √((σ − σz) / (σp − σz))' },
  { t: 'Supporti', d: 'Una parete inclinata almeno 45 gradi si regge da sola. Sotto servono supporti: si tolgono a mano e lasciano il segno.', f: 'φ < 45° → supporti' },
  { t: 'Strati e tempo', d: 'Più il pezzo è alto, più strati servono. tl è il tempo medio di uno strato.', f: 'H = L · sin φ + D · cos φ   nl = H / h   t = nl · tl / 60' },
  { t: 'Temperatura', d: 'Troppo freddo: strati non saldati. Troppo caldo: fili e gocce. Ogni materiale ha la sua.', f: '' },
  { t: 'E con i metalli?', d: 'Un laser fonde strati sottili di polvere, 0,03–0,06 mm, in gas inerte. Anche lì servono supporti e orientamento, e spesso un trattamento termico finale. Le polveri fini sono infiammabili e non vanno respirate.', f: '' },
  { t: 'Le norme', d: 'UNI EN ISO/ASTM 52900: termini della produzione additiva. UNI EN ISO/ASTM 52921: orientamento e assi dei provini. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La legge con cos² è un modello semplice: si usa per confrontare. Tempo uguale per ogni strato. Riempimento pieno. I supporti cambiano solo superficie e materiale. Resistenze tipiche, da provare sul proprio filo.', f: '' }
];
export const FILTRI = [['Materiale', Object.fromEntries(Object.keys({ PLA: 1, PETG: 1, ABS: 1, 'PA con fibra corta': 1 }).map(k => [k, k])), i => i.mat], ['Strato massimo', { '0.1': '0,1 mm', '0.2': '0,2 mm', '0.3': '0,3 mm' }, i => String(i.h)]];
