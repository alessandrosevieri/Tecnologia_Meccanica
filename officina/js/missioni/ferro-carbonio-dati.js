// DATI E TESTI DELLA MISSIONE «L'ACCIAIO CHE CAMBIA DENTRO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  acciai: { C25: [.22, .29], C35: [.32, .39], C45: [.42, .5], C55: [.52, .6] },      // carbonio minimo e massimo, % (UNI EN ISO 683-1, valori tipici)
  Tmax: { C25: 785, C35: 765, C45: 740, C55: 735 },                                  // con il vincolo: il forno non sale oltre
  A1: 727, Ce: .77, Cf: .02, A0: 912, kA3: 211,                                      // linea A3 semplificata: 912 − 211 · √C
  piu: 50, meno: 25, troppo: 130,                                                    // °C sopra A3: consigliato, minimo, limite oltre il quale il grano cresce
  min: 30, forno: 1000,
  campi: 3, lato: 4,                                                                 // tre campi con una griglia 4 × 4
  raf: { forno: ['Nel forno spento', 'ore'], aria: ['In aria', 'minuti'], acqua: ['In acqua', 'secondi'] },
  nomi: ['Barra tonda Ø40', 'Barra tonda Ø60', 'Quadro 50', 'Piatto 60 × 20']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Il forno non arriva sopra A3: si usa la leva a quella temperatura'];
export const SCOPO = { breve: 'Scopo: riconoscere un acciaio al carbonio guardando i suoi grani.', saprai: ['leggere il diagramma ferro-carbonio;', 'seguire austenite, ferrite e perlite;', 'usare la regola della leva;', 'preparare un provino ricotto;', 'contare i punti al microscopio e giudicare.'], argomenti: 'Diagramma Fe-C, A1 e A3, austenite, ferrite, perlite, leva, ricottura completa, conteggio dei punti.', prima: 'Acciai e ghise, percentuali, uso della calcolatrice.' };
export const TESTI = {
  inizio: ['Un acciaio con 0,4 % di carbonio, a 950 °C. È solido e tutto uguale: <b>austenite</b>. Trascina il punto in basso.', 'Nascono grani chiari: <b>ferrite</b>, quasi senza carbonio. Dove va il carbonio? Continua a scendere.', ''],
  scoperta: 'Sotto 727 °C l’austenite rimasta è diventata <b>perlite</b>, a strisce scure. Più carbonio, più perlite: contandola si riconosce l’acciaio.',
  giudizi: { buono: 'È l’acciaio della bolla', scarto: 'Non è quell’acciaio', riprendere: 'Prova da rifare' },
  sbagliato: { buono: 'Lo hai accettato, ma non andava bene. ', scarto: 'Lo hai respinto, ma non era il caso. ', riprendere: 'Volevi rifare la prova, ma era valida. ' },
  esiti: { buono: { t: 'È l’acciaio della bolla', d: 'I punti contati sono fra i due limiti.' }, scarto: { t: 'Non è quell’acciaio', d: 'La prova è valida e i punti sono fuori dai limiti.' }, riprendere: { t: 'Prova da rifare', d: 'Da questo provino non si può riconoscere l’acciaio.' } },
  cause: {
    niente: 'Il forno è rimasto sotto 727 °C: dentro non è cambiato niente.', freddo: 'Il forno era troppo vicino ad A3, o sotto: sono rimasti grani vecchi, che falsano il conteggio.', grano: 'Troppo caldo: pochi grani enormi. Tre campi non bastano più a rappresentare la barra.', poco: 'Mantenimento troppo breve: il cuore del provino non si è trasformato.',
    acqua: 'In acqua l’austenite è diventata martensite: niente perlite da contare.', aria: 'In aria il raffreddamento è troppo svelto: nasce più perlite di quella del diagramma.', bassa: 'Il forno non era alla temperatura usata nella leva: i limiti calcolati non valgono.', lenta: 'Raffreddando piano l’austenite cambia ancora. Solo l’acqua la ferma com’era.', conta: 'Il conteggio non torna: alcuni punti sono stati segnati nel grano sbagliato.', rinuncia: 'Il provino era buono: i punti si potevano contare.'
  },
  aiuti: {
    inizio: ['Scendi piano e guarda i grani.', 'La linea verticale resta ferma: il carbonio totale non cambia.', 'Principio: cambia la struttura, non la composizione.'],
    leggi: ['La sigla dice il carbonio in centesimi: C45 ne ha circa 0,45 %.', 'La bolla dà un minimo e un massimo.', 'Principio: da fuori due barre d’acciaio sono uguali.'],
    calcola: ['Leva: la parte cercata sta dal lato opposto del punto.', 'La ferrite ha 0,02 % di carbonio.', 'Principio: il carbonio totale si divide fra i due grani.'],
    lavora: ['Prima tutto austenite, poi giù piano.', 'Conta solo il punto al centro della croce.', 'Principio: punti nel grano, diviso punti totali, è la parte di quel grano.'],
    controlla: ['Confronta i punti contati con i due limiti.', 'Se il provino è preparato male, il conteggio non vale.', 'Principio: prima la validità, poi il giudizio.']
  }
};
export const SCHEDE = [
  { t: 'Austenite, ferrite, perlite', d: 'Austenite: solo a caldo, contiene molto carbonio. Ferrite: chiara, tenera, quasi senza carbonio. Perlite: strisce sottili di ferrite e cementite, più dura.', f: '' },
  { t: 'Le linee A1 e A3', d: 'Sopra A3 c’è solo austenite. Sotto A1, 727 °C, non ce n’è più. In mezzo ci sono austenite e ferrite insieme.', f: 'A3 = 912 − 211 · √C' },
  { t: 'Regola della leva', d: 'La parte di perlite è il braccio opposto diviso tutta la leva. Il punto di perlite ha 0,77 % di carbonio.', f: 'p = (C − Cf) / (Ce − Cf) · 100' },
  { t: 'Leva sopra A1', d: 'Vale anche a caldo, fra ferrite e austenite. Il carbonio dell’austenite si legge sulla linea A3.', f: 'Ca = ((912 − T) / 211)²' },
  { t: 'Ricottura completa', d: 'Si scalda circa 50 °C sopra A3, si mantiene, si lascia raffreddare nel forno spento. Si ottiene la struttura del diagramma.', f: 'T = A3 + 50' },
  { t: 'Conteggio dei punti', d: 'Si appoggia una griglia sull’immagine e si contano i punti che cadono nel grano cercato. Più punti, più precisione.', f: 'n = p / 100 · N' },
  { t: 'Sicurezza', d: 'Guanti e visiera al forno. L’attacco si fa con acido nitrico in alcol: è infiammabile e corrosivo, sotto cappa, con guanti e occhiali.', f: '' },
  { t: 'Le norme', d: 'Conteggio dei punti: ISO 9042. Acciai da bonifica: UNI EN ISO 683-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La linea A3 è una formula che passa per 912 e 727 °C: i valori veri si leggono sul diagramma. Manganese e silicio non sono considerati. La ferrite ha sempre 0,02 % di carbonio. I grani sono disegnati. In un controllo vero si contano molti più punti e si fa l’analisi chimica. Non sostituisce l’addestramento in laboratorio.', f: '' }
];
export const FILTRI = [['Acciaio della bolla', Object.fromEntries(Object.keys(DATI.acciai).map(k => [k, k])), i => i.ac], ['Esito', { ok: 'È quello della bolla', no: 'È un altro' }, i => i.caso === 'ok' ? 'ok' : 'no']];
