// DATI E TESTI DELLA MISSIONE «LA CORSA CONTRO IL NASO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, Ta: 850, Tn: 550, tn: 1, Ms: 230,                                       // austenite °C; naso °C e secondi; inizio martensite °C
  // Acciaio con 0,8 % di carbonio, valori TIPICI. °C: [inizio s, fine s, durezza HRC]
  curve: { 700: [220, 4000, 10], 680: [60, 900, 16], 650: [12, 180, 26], 600: [2.2, 25, 36], 550: [1, 9, 41], 500: [1.6, 18, 42], 450: [3.5, 50, 43], 400: [8, 140, 46], 350: [25, 450, 51], 300: [90, 1500, 55], 250: [300, 6000, 58] },
  HM: 64, legato: 8,                                                                    // durezza della martensite; quante volte più lente le curve dell'acciaio legato
  bagni: { acqua: { nome: 'Acqua', k: .12, T: 25 }, olio: { nome: 'Olio', k: .35, T: 50 }, sale: { nome: 'Sale fuso', k: .3, T: 0 }, aria: { nome: 'Aria', k: 20, T: 25 } },   // k: secondi per ogni mm di spessore
  scorta: 1.3, troppo: 5,                                                               // sul tempo di fine; oltre 5 volte sono ore sprecate
  tipi: { bain: { t: 'Bainite', T: [300, 325, 350, 375, 400], tol: 2, nomi: ['Molla a tazza', 'Clip di fissaggio', 'Lama di sega a nastro'] }, fine: { t: 'Perlite fine', T: [575, 600, 625], tol: 2.5, nomi: ['Filo per molle', 'Filo per funi'] }, grossa: { t: 'Perlite grossa', T: [650, 665, 680], tol: 3, nomi: ['Nastro da tranciare', 'Barretta da tornire'] }, mart: { t: 'Martensite', T: [], tol: 2, nomi: ['Lama di cesoia', 'Punzone piatto'] } }
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Pezzo tre volte più spesso, in acciaio legato: curve spostate a destra'];
export const SCOPO = { breve: 'Scopo: scegliere come raffreddare l’acciaio per ottenere la struttura voluta.', saprai: ['leggere le curve TTT;', 'evitare il naso della perlite;', 'distinguere perlite, bainite e martensite;', 'calcolare temperatura e tempo di un bagno;', 'capire a che cosa servono gli elementi di lega.'], argomenti: 'Curve TTT e CCT, naso perlitico, perlite, bainite, martensite, Ms, tempra isotermica, patentamento, elementi di lega.', prima: 'Austenite e perlite, tempra, durezza Rockwell.' };
export const TESTI = {
  inizio: ['Due lame uguali, a <b>850 °C</b>. La prima raffreddala <b>in aria</b>.', 'Ha toccato il naso: perlite, <b>39 HRC</b>. Ora la seconda, <b>in acqua</b>.'],
  scoperta: 'Stesso acciaio: 39 HRC in aria, <b>64 HRC</b> in acqua. Conta passare davanti al <b>naso</b> prima che la perlite cominci. Qui c’è un secondo solo.',
  giudizi: { buono: 'Struttura giusta', riprendere: 'Da ritrattare', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Struttura giusta', d: 'Durezza nel campo, nessuna zona fragile.' }, riprendere: { t: 'Pezzo da ritrattare', d: 'Non è rotto: si riscalda e si ricomincia.' }, scarto: { t: 'Pezzo da scartare', d: 'Si è incrinato o spezzato.' } },
  cause: { naso: 'La curva ha toccato il naso: è nata perlite prima di arrivare al bagno.', presto: 'Tolto dal bagno prima della fine: l’austenite rimasta è diventata martensite, e alla piega si è spezzato.', dura: 'Più duro del richiesto: bagno troppo freddo, oppure uscita prima della fine.', tenera: 'Bagno troppo caldo: la struttura è più tenera del richiesto.', tardi: 'La trasformazione era finita da un pezzo: ore di forno sprecate.', cricca: 'L’acqua era più violenta del necessario: la lama si è incrinata. Bastava l’olio.' },
  aiuti: {
    inizio: ['Guarda dove passa la linea bianca.', 'La punta a sinistra delle curve si chiama naso.', 'Principio: conta il tempo, non solo la temperatura finale.'],
    leggi: ['La durezza dice quale struttura cercare.', 'Lo spessore decide quanto in fretta si raffredda.', 'Principio: struttura e durezza vanno insieme.'],
    calcola: ['Fra due righe della tabella la durezza cambia in proporzione.', 'ln è il logaritmo naturale, tasto «ln».', 'Principio: bisogna passare a 550 °C prima che la perlite cominci.'],
    lavora: ['Il punto arancione è l’uscita dal bagno.', 'L’uscita deve stare a destra della curva di fine.', 'Principio: ciò che non si è trasformato nel bagno diventa martensite.'],
    controlla: ['Confronta durezza e struttura.', 'La piega scopre la martensite nascosta.', 'Principio: una struttura mista è quasi sempre un difetto.']
  }
};
export const SCHEDE = [
  { t: 'Curve TTT', d: 'Tempo, temperatura, trasformazione. La prima curva dice quando l’austenite comincia a trasformarsi, la seconda quando ha finito. Il tempo cresce di dieci volte a ogni riga.', f: '' },
  { t: 'Il naso', d: 'È il punto in cui la trasformazione parte più in fretta, verso 550 °C. Per avere martensite o bainite bisogna passarci davanti in tempo.', f: 'v = (Ta − Tn) / tn' },
  { t: 'Le strutture', d: 'Sopra il naso perlite: grossa e tenera verso 680 °C, fine e tenace verso 600. Sotto il naso bainite, dura e tenace. Sotto Ms martensite, durissima e fragile.', f: '' },
  { t: 'Temperatura del bagno', d: 'Si legge la tabella fra due righe. T1 e H1 sono la riga più calda, T2 e H2 quella più fredda.', f: 'Tb = T1 − (T1 − T2) · (H − H1) / (H2 − H1)' },
  { t: 'Quanto in fretta si raffredda', d: 'τ dice quanto è lento il pezzo: k dipende dal bagno, s è lo spessore in mm. Dopo 3 volte τ è praticamente alla temperatura del bagno.', f: 'τ = k · s   tp = τ · ln((Ta − Tb) / (Tn − Tb))' },
  { t: 'Tempo nel bagno', d: 'Si aspetta la fine della trasformazione, più un margine del 30 %.', f: 'tb = 1,3 · tf' },
  { t: 'Tempra isotermica', d: 'Bagno di sale fra 300 e 400 °C fino alla fine: bainite, senza rinvenimento e con poche deformazioni. Va bene solo per pezzi sottili. Per i fili si usa un bagno verso 600 °C: è il patentamento.', f: '' },
  { t: 'Elementi di lega', d: 'Cromo, molibdeno, nichel e manganese spostano le curve a destra: c’è più tempo e si temprano pezzi più grossi con bagni più dolci.', f: '' },
  { t: 'Curve CCT', d: 'Le TTT valgono a temperatura ferma. Se il pezzo si raffredda di continuo si usano le CCT, un po’ più in basso e a destra. La forma è la stessa.', f: '' },
  { t: 'Sicurezza', d: 'Una goccia d’acqua sul sale fuso lo fa schizzare. Pezzi e pinze asciutti, visiera, guanti, grembiule. Mai sali diversi insieme, mai olio nel sale.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Le curve sono tipiche di un acciaio con 0,8 % di carbonio: quelle vere stanno nel certificato o negli atlanti. Il raffreddamento continuo è letto sulle TTT. Il pezzo ha una sola temperatura in tutto lo spessore. L’acciaio legato è lo stesso con tempi 8 volte più lunghi. Non sostituisce il laboratorio.', f: '' }
];
export const FILTRI = [['Struttura', { bain: 'Bainite', fine: 'Perlite fine', grossa: 'Perlite grossa', mart: 'Martensite' }, i => i.tipo]];
