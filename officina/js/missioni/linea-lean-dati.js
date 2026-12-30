// DATI E TESTI DELLA MISSIONE «LA LINEA CHE ASPETTA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, max: 5, turno: 450,                                                   // stazioni disponibili; minuti lavorati nel turno
  Q: [300, 360, 400, 450, 500],                                                       // pezzi richiesti nel turno
  comp: { A: 'Posa carcassa', B: 'Cuscinetti', C: 'Albero', D: 'Ruota dentata', E: 'Guarnizione', F: 'Coperchio', G: 'Viti', H: 'Olio', I: 'Targhetta' },
  prima: { A: [], B: ['A'], C: ['B'], D: ['C'], E: ['A'], F: ['D', 'E'], G: ['F'], H: ['G'], I: ['A'] },   // che cosa deve essere già fatto
  nomi: ['Riduttore R10', 'Riduttore R20', 'Riduttore angolare', 'Motoriduttore piccolo']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Il cliente chiede più pezzi: serve una stazione in più e tutto va ridistribuito'];
export const SCOPO = { breve: 'Scopo: distribuire i lavori fra le stazioni perché la linea tenga il ritmo del cliente.', saprai: ['calcolare il ritmo richiesto dal cliente;', 'trovare il collo di bottiglia;', 'bilanciare una linea rispettando le precedenze;', 'calcolare quante stazioni servono;', 'limitare i pezzi in attesa.'], argomenti: 'Layout e linee, takt time, bilanciamento, collo di bottiglia, Lean, legge di Little.', prima: 'Tempi di lavorazione, foglio di lavorazione.' };
export const TESTI = {
  inizio: ['Quattro stazioni, una linea. <b>Avviala</b> e guarda dove si ferma tutto.'],
  scoperta: 'I pezzi si ammucchiano davanti alla stazione più lenta e dopo di lei <b>si aspetta</b>. Correre nelle altre stazioni non serve: la linea va alla velocità della più lenta.',
  giudizi: { buono: 'Linea approvata', riprendere: 'Linea da ribilanciare', scarto: 'Turno da scartare' },
  esiti: { buono: { t: 'Linea approvata', d: 'Tutti i pezzi del turno, senza stazioni inutili.' }, riprendere: { t: 'Linea da ribilanciare', d: 'I pezzi sono buoni, ma la linea non va.' }, scarto: { t: 'Turno da scartare', d: 'Pezzi montati nell’ordine sbagliato.' } },
  cause: { ordine: 'Un lavoro è stato fatto prima di quello che gli serviva: pezzi montati male.', collo: 'Una stazione supera il ritmo del cliente: è il collo di bottiglia.', spreco: 'Più stazioni del necessario: persone che aspettano.', ferma: 'Troppo pochi pezzi in linea: qualche stazione resta senza lavoro.', attesa: 'Troppi pezzi in linea: attraversarla richiede più tempo di quello promesso.' },
  aiuti: {
    inizio: ['Avvia e aspetta qualche secondo.', 'Guarda dove cresce la fila.', 'Principio: la linea è veloce quanto la sua stazione più lenta.'],
    leggi: ['Quanti pezzi, in quanti minuti?', 'Il tempo del turno è già senza pause.', 'Principio: il ritmo lo decide il cliente.'],
    calcola: ['Prima il ritmo, poi le stazioni.', 'Le stazioni sono intere: si arrotonda per eccesso.', 'Principio: più pezzi in linea, più tempo per attraversarla.'],
    lavora: ['Togli lavoro alla stazione più alta.', 'Guarnizione e targhetta si possono spostare di più.', 'Principio: nessuna colonna sopra il ritmo, meno colonne possibile.'],
    controlla: ['I pezzi del turno ci sono tutti?', 'C’è una stazione che aspetta sempre?', 'Principio: bilanciare vale più che correre.']
  }
};
export const SCHEDE = [
  { t: 'Ritmo del cliente', d: 'Si chiama takt time: ogni quanti secondi deve uscire un pezzo.', f: 'TT = 60 · Tm / Q' },
  { t: 'Quante stazioni', d: 'La somma dei lavori divisa per il ritmo. È il minimo teorico: con le precedenze a volte non basta.', f: 'N = Ts / TT' },
  { t: 'Collo di bottiglia', d: 'È la stazione con il tempo più lungo, Tc. Decide quanti pezzi escono.', f: 'Qa = 60 · Tm / Tc' },
  { t: 'Efficienza', d: 'Quanto del tempo pagato è lavoro vero.', f: 'E = 100 · Ts / (N · TT)' },
  { t: 'Precedenze', d: 'Un lavoro sta nella stessa stazione di quello che gli serve, o in una successiva. Mai prima.', f: '' },
  { t: 'Pezzi in linea', d: 'Legge di Little: il tempo per attraversare la linea è il numero di pezzi dentro per il ritmo. I cartellini, kanban, mettono un tetto ai pezzi.', f: 'W = 60 · LT / TT' },
  { t: 'Gli sprechi', d: 'Attese, scorte, trasporti, movimenti, difetti, troppa produzione, lavorazioni inutili. Il Lean li cerca e li toglie, un pezzo alla volta.', f: '' },
  { t: 'Il layout', d: 'In linea: tanti pezzi uguali. A reparti: pezzi diversi, tanti trasporti. A celle: famiglie di pezzi simili, macchine vicine, spesso a U.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Tempi sempre uguali, nessun guasto, un operatore per stazione, tutti sanno fare tutto. In una linea vera si lascia un margine, di solito il 10–15 %.', f: '' }
];
export const FILTRI = [['Stazioni necessarie', { 3: '3', 4: '4' }, i => String(i.N)]];
