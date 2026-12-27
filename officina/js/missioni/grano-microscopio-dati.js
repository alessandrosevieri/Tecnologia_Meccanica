// DATI E TESTI DELLA MISSIONE «IL GRANO AL MICROSCOPIO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  carte: { P120: 125, P320: 46, P800: 22, P2500: 8, panno: 1 },                      // dimensione dei grani abrasivi, µm (circa)
  sega: 200, saltoMax: 6.5, ritmo: 1.15,                                             // graffio della sega; oltre questo rapporto la carta non toglie i graffi; secondi di prova
  // att: secondi di attacco (tipici, da provare ogni volta); liq: reagente
  leghe: { 'Acciaio C10 ricotto': { att: 8, liq: 'nital 2 %' }, 'Ferro puro': { att: 12, liq: 'nital 2 %' }, 'Acciaio per stampaggio DC04': { att: 10, liq: 'nital 2 %' }, 'Acciaio inox 1.4301': { att: 14, liq: 'acqua regia glicerica' } },
  finestra: [.75, 1.3],                                                              // attacco buono: da 0,75 a 1,3 volte il tempo indicato
  campi: { 3: 100, 5: 200, 7: 400 },                                                 // indice G minimo → ingrandimento adatto. Il massimo è G + 2
  linee: 3, lung: 30, a: 6.644, b: 3.288,                                            // tre linee da 30 mm sull'immagine; formula ASTM E112 / ISO 643
  nomi: ['Lamiera per imbutitura', 'Barra per bulloni', 'Tubo di scambiatore', 'Fascetta stampata']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'La carta P320 è finita: bisogna saltare un passaggio e compensare'];
export const SCOPO = { breve: 'Scopo: preparare un campione metallografico e misurare la grandezza del grano.', saprai: ['spianare e lucidare senza lasciare graffi;', 'attaccare per il tempo giusto;', 'mettere a fuoco e scegliere l’obiettivo;', 'contare i bordi lungo una linea;', 'giudicare il grano con l’indice G.'], argomenti: 'Metallografia, preparazione del campione, attacco chimico, indice G, metodo delle intercette.', prima: 'Grani e struttura dei metalli, logaritmi con la calcolatrice.' };
export const TESTI = {
  inizio: ['Un metallo al microscopio, ma non si vede niente. Trascina l’immagine per <b>mettere a fuoco</b>.', 'A fuoco: è uno specchio. I grani ci sono, ma riflettono tutti uguale. Metti una goccia d’<b>acido</b>.'],
  scoperta: 'L’acido scava di più i <b>bordi</b> dei grani: la luce si disperde e li vedi scuri. Grani piccoli vogliono dire metallo più resistente e più tenace.',
  giudizi: { buono: 'Grano conforme', scarto: 'Grano non conforme', riprendere: 'Prova da rifare' },
  esiti: { buono: { t: 'Grano conforme', d: 'I bordi contati sono fra i due limiti.' }, scarto: { t: 'Grano non conforme', d: 'La prova è valida e i bordi sono fuori dai limiti.' }, riprendere: { t: 'Prova da rifare', d: 'Con questa preparazione, o questo conteggio, non si può giudicare.' } },
  cause: { graffi: 'Ci sono ancora graffi delle carte: sembrano bordi e falsano il conteggio.', poco: 'Attacco troppo breve: una parte dei bordi non si vede.', bruciato: 'Attacco troppo lungo: la superficie è annerita e i bordi si allargano.', ingr: 'L’ingrandimento non è quello usato nel calcolo: i limiti non valgono.', conta: 'I segni non cadono tutti sui bordi, oppure ne manca qualcuno.' },
  aiuti: {
    inizio: ['Muovi piano: il fuoco giusto è un punto solo.', 'Lucido non vuol dire leggibile.', 'Principio: si vede un grano perché il suo bordo riflette in modo diverso.'],
    leggi: ['G è un indice: più è alto, più il grano è piccolo.', 'La richiesta è un campo, con due valori.', 'Principio: ogni due unità di G il grano ha il lato dimezzato.'],
    calcola: ['Dal G minimo viene il grano più grosso ammesso.', 'Sull’immagine tutto è più grande di M volte.', 'Principio: più bordi incontri, più i grani sono piccoli.'],
    lavora: ['Dalla carta grossa alla fine, girando di 90° ogni volta.', 'Con la stessa direzione non capisci se i graffi vecchi sono spariti.', 'Principio: ogni carta deve cancellare i graffi di quella prima.'],
    controlla: ['Confronta i bordi contati con i due limiti.', 'Graffi, attacco o obiettivo sbagliati rendono nulla la prova.', 'Principio: prima la validità, poi il giudizio.']
  }
};
export const SCHEDE = [
  { t: 'Spianatura', d: 'Carte abrasive bagnate, dalla grossa alla fine. A ogni cambio si lava il campione e lo si gira di 90°.', f: '' },
  { t: 'Lucidatura', d: 'Panno con pasta di diamante da 1 µm: la superficie diventa uno specchio.', f: '' },
  { t: 'Attacco', d: 'Pochi secondi di acido diluito, poi acqua, alcol e aria. Tempo tipico in tabella, da verificare guardando.', f: '' },
  { t: 'Indice G', d: 'Misura la grandezza del grano. G alto, grano fine. ℓ è la distanza media fra due bordi, in mm.', f: 'ℓ = 10^(−(G + 3,288) / 6,644)' },
  { t: 'Metodo delle intercette', d: 'Si tirano linee sull’immagine e si contano i bordi attraversati. L è la lunghezza totale, M l’ingrandimento.', f: 'n = L / (ℓ · M)' },
  { t: 'Perché il grano conta', d: 'Grano fine: più resistente e più tenace. Grano grosso: dopo l’imbutitura la superficie diventa a buccia d’arancia.', f: 'Hall-Petch: Re cresce con 1 / √d' },
  { t: 'Sicurezza', d: 'Reagenti sotto cappa, con occhiali e guanti. L’acido si versa nell’alcol, mai il contrario. Mai acido nitrico concentrato con alcol in recipienti chiusi.', f: '' },
  { t: 'Le norme', d: 'Grano negli acciai: UNI EN ISO 643. Indice G: ASTM E112. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'I grani sono disegnati. Le linee sono poche: una prova vera conta almeno 50 bordi su più campi. Tempi di spianatura abbreviati. Tempi d’attacco e dimensioni delle carte sono valori tipici. Non sostituisce l’addestramento in laboratorio.', f: '' }
];
export const FILTRI = [['Grano richiesto', { 3: 'G 3–5', 5: 'G 5–7', 7: 'G 7–9' }, i => String(i.v.a)], ['Esito', { ok: 'Conforme', su: 'Troppo fine', giu: 'Troppo grosso' }, i => i.caso]];
