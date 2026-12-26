// DATI E TESTI DELLA MISSIONE «LA CAVA IN QUOTA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // Valori TIPICI per fresa a candela in metallo duro su fresatrice manuale: vc m/min, kc N/mm²
  materiali: { S235JR: { nome: 'S235JR', vc: 110, kc: 1900 }, C45: { nome: 'C45', vc: 90, kc: 2200 }, '42CrMo4': { nome: '42CrMo4 bonificato', vc: 70, kc: 2700 }, '6082': { nome: 'EN AW-6082', vc: 160, kc: 800 } },
  fz: { 8: .03, 10: .04, 12: .05, 16: .06 },       // avanzamento per dente in sgrossatura, mm. Sui fianchi: metà
  larghe: { 8: [10], 10: [12], 12: [14], 16: [18, 20] }, // larghezze di cava possibili con ogni fresa
  denti: [2, 3, 4],
  nomi: ['Piastra di guida', 'Blocchetto di arresto', 'Slitta di regolazione', 'Supporto scorrevole'],
  giri: [500, 560, 630, 710, 800, 900, 1000, 1120, 1250, 1400, 1600, 1800, 2000, 2240, 2500, 2800, 3150, 3550, 4000, 4500, 5000, 5600, 6300],
  avanzamenti: [32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250],
  parallele: [6, 10, 14, 18, 22, 26, 30],          // altezze disponibili, mm
  ganascia: 40, franco: 2, presaMin: 12,           // altezza ganasce; fondo della cava sopra le ganasce; presa minima, mm
  cercatore: 10, giriCerca: 600,                   // diametro della punta del cercatore, mm
  tocca: 8,                                        // mm di faccia che devono sporgere per appoggiare il cercatore
  apD: .5,                                         // passata massima a cava piena: metà del diametro della fresa
  tolP: .1, tolE: .1, Ra: 1.6,                     // profondità 0/+0,1; posizione ±0,1; rugosità dei fianchi, µm
  motore: 3, piccoli: [.25, .37, .55, .75, 1.1, 1.5], eta: .8, // kW, rendimento
  H9: [[10, .036], [18, .043], [30, .052]]         // fino a mm: scostamento superiore di H9
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Motore piccolo: la passata la decide la potenza'];
export const SCOPO = { breve: 'Scopo: fresare una cava con posizione, larghezza e profondità precise.', saprai: ['scegliere le parallele e bloccare il pezzo in morsa;', 'trovare l’asse del mandrino con il cercatore;', 'calcolare giri, avanzamento e numero di passate;', 'riconoscere concordanza e discordanza;', 'misurare la cava e allargarla in quota.'], argomenti: 'Fresatura, avanzamento per dente, potenza di taglio, origine pezzo, concordanza, tolleranza H9.', prima: 'Tolleranze, velocità di taglio, uso della calcolatrice.' };
export const FASI_LAVORO = [
  { k: 'blocca', t: 'Bloccare il pezzo in morsa', no: 'Senza presa il pezzo parte appena la fresa lo tocca.' },
  { k: 'zero', t: 'Trovare lo spigolo di riferimento', no: 'Prima serve lo zero: è da lì che si misura la posizione.' },
  { k: 'sgrossa', t: 'Sgrossare al centro della cava', no: 'La fresa è più stretta della cava: si comincia dal centro.' },
  { k: 'misura', t: 'Misurare la larghezza', no: 'Quanto allargare lo dice la misura, non il diametro scritto sulla fresa.' },
  { k: 'fianchi', t: 'Finire i due fianchi', no: 'I fianchi si finiscono per ultimi, con poca asportazione.' }
];
export const TESTI = {
  inizio: ['La cava doveva stare a <b>20 mm</b> dallo spigolo. È venuta a <b>15</b>. Rifallo tu: appoggia il cercatore.', 'Non sbanda più: sta toccando lo spigolo. Chi c’era prima ha scritto <b>zero</b> qui.', 'Il visualizzatore segna 20. Fresa.', 'Finito. A quanto sta l’asse della cava?'],
  scoperta: 'Il cercatore ha raggio <b>5 mm</b>: quando tocca, l’asse del mandrino è 5 mm <b>prima</b> dello spigolo.',
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: {
    buono: { t: 'Cava buona', d: 'Posizione, larghezza, profondità e fianchi sono dentro il disegno.' },
    riprendere: { t: 'Cava da riprendere', d: 'C’è ancora materiale da togliere: si può correggere.' },
    scarto: { t: 'Cava da scartare', d: 'Il materiale tolto non si rimette.' }
  },
  rotti: { sfila: 'Il pezzo è saltato via dalla morsa: le ganasce ne stringevano troppo poco.', spezza: 'La fresa si è spezzata: passata o avanzamento oltre il suo limite.', ferma: 'Il mandrino si è fermato: serviva più potenza di quella del motore.' },
  avvisi: { vuoto: 'La fresa passa a vuoto: non tocca il pezzo.', usura: 'Troppa velocità: i taglienti si sono consumati.', strofina: 'Avanzamento troppo basso: i denti strofinano e non tagliano.', lento: 'Velocità bassa: il truciolo si incolla ai taglienti.', ok: 'Passata finita.' },
  cause: {
    raggio: 'Lo zero è sbagliato del raggio del cercatore: tutta la cava è spostata.', asse: 'Lo zero era impreciso: il cercatore non toccava bene lo spigolo.', chiude: 'Il fondo della cava era sotto le ganasce. La morsa stringeva la cava: aperta la morsa, si è allargata.', battuto: 'Il pezzo non appoggiava bene sulle parallele: la profondità cambia da davanti a dietro.', discorde: 'Un fianco è stato finito in discordanza: superficie ruvida.', avanza: 'Fianchi finiti con l’avanzamento di sgrossatura.', usura: 'Troppi giri: i taglienti si sono consumati.', strofina: 'I denti strofinavano: avanzamento o giri troppo bassi.', stretta: 'La fresa riaffilata è più piccola del diametro scritto: serviva la misura.', larga: 'Fianchi spostati troppo.', fondo: 'La profondità non è quella del disegno.'
  },
  aiuti: {
    inizio: ['Guarda dove sta il centro del cercatore quando tocca.', 'Tocca con il fianco, ma il mandrino gira attorno al centro.', 'Principio: lo zero è dell’asse, non del bordo.'],
    leggi: ['La larghezza ha due numeri piccoli accanto: è una tolleranza.', 'La lettera nel riquadro indica la faccia da cui si parte.', 'Principio: prima il riferimento, poi il grosso, per ultima la precisione.'],
    calcola: ['Scrivi le unità accanto a ogni dato prima di fare il conto.', 'I giri partono dal diametro della fresa. L’avanzamento conta tutti i denti.', 'Principio: più larga, profonda e veloce è l’asportazione, più potenza serve.'],
    lavora: ['Morsa, spigolo, centro, misura, fianchi. In quest’ordine.', 'Guarda da che parte gira la fresa: in concordanza il dente entra sul truciolo grosso ed esce sul sottile.', 'Principio: la metà che manca va da una parte, l’altra metà dall’altra.'],
    controlla: ['Guarda se ogni misura sta fra il minimo e il massimo.', 'Una cava stretta si può allargare. Una larga no.', 'Se la posizione è sbagliata, conta quanto materiale resta sui due fianchi.']
  }
};
export const SCHEDE = [
  { t: 'Origine con il cercatore', d: 'Il cercatore gira sbandando. Quando tocca bene, sta fermo sul suo asse. In quel momento l’asse del mandrino dista dallo spigolo mezzo diametro della punta.', f: 'r = dc / 2' },
  { t: 'Giri della fresa', d: 'D è il diametro della fresa in mm, vc in m/min. Scegli i giri più vicini, senza superarli.', f: 'n = 1000 · vc / (π · D)' },
  { t: 'Velocità di avanzamento', d: 'fz è lo spessore tolto da ogni dente, z il numero di denti. Sui fianchi si dimezza.', f: 'vf = fz · z · n' },
  { t: 'Passata massima', d: 'A cava piena, per una fresa in metallo duro: metà del diametro. È un valore tipico.', f: 'ap = D / 2' },
  { t: 'Potenza a cava piena', d: 'kc in N/mm², misure in mm, vf in mm/min: la potenza viene in kW. Il rendimento η qui è 0,8.', f: 'P = kc · D · ap · vf / (60 000 000 · η)' },
  { t: 'Parallele', d: 'hg altezza delle ganasce, h altezza del pezzo, p profondità della cava. Il fondo della cava deve restare 2 mm sopra le ganasce.', f: 'hp = hg + p + 2 − h' },
  { t: 'Concordanza e discordanza', d: 'La fresa gira in senso orario, vista dall’alto. In concordanza il dente entra sul truciolo grosso ed esce sul sottile: superficie migliore. Avanzando, il materiale sta alla destra della fresa. Serve una macchina senza gioco nelle viti, come questa. Con il gioco, la fresa tira a sé il pezzo.', f: '' },
  { t: 'Allargare la cava', d: 'B misurato si legge dopo la sgrossatura. L’asse si sposta di s da una parte e poi dall’altra.', f: 's = (Bm − B misurato) / 2' },
  { t: 'Tolleranza H9', d: 'Per fori e cave: minimo uguale alla quota, massimo più grande. Fino a 10 mm +0,036; fino a 18 mm +0,043; fino a 30 mm +0,052.', f: 'H9: +IT9 / 0' },
  { t: 'Sicurezza alla fresatrice', d: 'Chiave tolta dal mandrino, guanti tolti, occhiali messi, riparo chiuso, pezzo bloccato. Si misura solo a mandrino fermo. I trucioli si tolgono con il pennello, mai con le mani.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Velocità, avanzamenti, pressioni di taglio e limiti sono valori tipici: confrontali con il catalogo. La cava è aperta alle estremità. La fresa entra ed esce fuori dal pezzo. Il visualizzatore elimina il gioco delle viti. La rugosità è indicativa. Calore, trucioli nella cava e vibrazioni non sono calcolati. Il pezzo è mostrato più grande del vero. Non sostituisce l’addestramento con il docente.', f: '' }
];
// Filtri per scegliere i dati di una prova: [etichetta, { valore: nome }, incarico => valore]
export const FILTRI = [['Materiale', Object.fromEntries(Object.entries(DATI.materiali).map(([k, m]) => [k, m.nome])), i => i.mat], ['Fresa', { 8: 'Ø8', 10: 'Ø10', 12: 'Ø12', 16: 'Ø16' }, i => String(i.D)]];
