// DATI E TESTI DELLA MISSIONE «DUE METALLI IN UN CROGIOLO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, TA: 232, TB: 271, Ce: 57, Te: 139, Cs: 21,                              // stagno-bismuto: fusioni °C, eutettico % e °C, bismuto massimo nello stagno solido % (valori tipici arrotondati)
  tol: 3, pericolo: 14, tolPunti: 4, veloce: 8,                                        // °C: campo richiesto, oltre è pericoloso, errore ammesso sui punti, ritardo se si raffredda in fretta
  resa: { sn: .9, bi: .95 },                                                           // parte di bismuto vero in un lingotto impuro
  prove: [30, 80],                                                                     // % di bismuto delle due leghe campione
  nomi: ['Tappo per caldaia', 'Fusibile per serranda tagliafuoco', 'Tappo per bombola', 'Testina antincendio']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Lega ricca di bismuto: dall’altra parte dell’eutettico'];
export const SCOPO = { breve: 'Scopo: costruire un diagramma di stato e usarlo per fare una lega che fonde alla temperatura giusta.', saprai: ['ricavare un diagramma dalle curve di raffreddamento;', 'riconoscere liquidus, solidus ed eutettico;', 'trovare la composizione dalla temperatura;', 'usare la regola della leva;', 'correggere una lega sbagliata.'], argomenti: 'Diagrammi di stato, leghe binarie, liquidus e solidus, eutettico, soluzione solida, regola della leva, analisi termica.', prima: 'Curva di raffreddamento di un metallo puro, percentuali, proporzioni.' };
export const TESTI = {
  inizio: ['Crogiolo a <b>150 °C</b>. Lo stagno fonde a 232, il bismuto a 271: sono solidi tutti e due. <b>Mescolali.</b>'],
  scoperta: 'Due solidi, e la miscela è <b>liquida</b>! Insieme fondono prima che da soli. La miscela che fonde più in basso di tutte si chiama <b>eutettico</b>.',
  giudizi: { buono: 'Lega giusta', riprendere: 'Da correggere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Lega giusta', d: 'Il tappo fonde alla temperatura richiesta.' }, riprendere: { t: 'Lega da correggere', d: 'La temperatura è fuori campo: si aggiunge metallo e si riprova.' }, scarto: { t: 'Lega da scartare', d: 'Così il tappo non protegge nessuno.' } },
  cause: { alta: 'Comincia a gelare troppo in alto: il tappo fonderebbe in ritardo.', bassa: 'Comincia a gelare troppo in basso: il tappo si aprirebbe senza motivo.', lontana: 'La temperatura è molto lontana: con un tappo così la sicurezza non c’è.', lato: 'La temperatura torna, ma la lega è dall’altra parte dell’eutettico: dentro è un altro materiale.', diagramma: 'I punti del diagramma sono fuori posto: le linee non valgono.' },
  aiuti: {
    inizio: ['Premi e guarda il crogiolo.', 'Gli atomi diversi disturbano la fila: resta liquido più a lungo.', 'Principio: una lega non fonde come i suoi metalli.'],
    leggi: ['La temperatura è quella in cui la lega è tutta liquida.', 'La stessa temperatura si trova da due parti dell’eutettico.', 'Principio: prima il lato, poi la composizione.'],
    calcola: ['La linea è dritta: è una proporzione.', 'Leva: la parte cercata sta dal lato opposto.', 'Principio: sotto l’eutettico il liquido rimasto diventa tutto eutettico.'],
    lavora: ['Il ginocchio è dove la curva cambia pendenza.', 'La sosta è alla stessa temperatura per tutte le leghe.', 'Principio: in fretta il ginocchio si legge troppo in basso.'],
    controlla: ['Confronta il ginocchio con la temperatura richiesta.', 'Guarda i grani: ci dicono da che parte dell’eutettico siamo.', 'Principio: si prova la lega vera, non la ricetta.']
  }
};
export const SCHEDE = [
  { t: 'Curva di una lega', d: 'Prima un ginocchio: nascono i primi grani e la discesa rallenta. Poi una sosta: il liquido rimasto gela tutto insieme.', f: '' },
  { t: 'Costruire il diagramma', d: 'Si raffreddano leghe diverse e si riportano ginocchio e sosta sopra la loro composizione. Unendo i ginocchi nasce il liquidus. Le soste fanno una riga orizzontale.', f: '' },
  { t: 'Liquidus e solidus', d: 'Sopra il liquidus è tutto liquido. Sotto il solidus è tutto solido. In mezzo grani e liquido insieme.', f: '' },
  { t: 'Eutettico', d: 'È la miscela che fonde più in basso. Gela a temperatura costante, come un metallo puro, in strisce sottili dei due metalli.', f: 'T = 139 °C, 57 % di bismuto' },
  { t: 'Composizione dal liquidus', d: 'Qui il liquidus è fatto di due rette. TA è la fusione dello stagno, TB quella del bismuto, Te e Ce sono dell’eutettico.', f: 'C = (TA − T) / (TA − Te) · Ce   C = Ce + (T − Te) / (TB − Te) · (100 − Ce)' },
  { t: 'Regola della leva', d: 'Appena sopra l’eutettico c’è ancora liquido: quel liquido diventa eutettico.', f: 'e = (C − Cs) / (Ce − Cs) · 100   e = (100 − C) / (100 − Ce) · 100' },
  { t: 'Correggere una lega', d: 'Dallo scarto di temperatura si trova quanto bismuto manca, in percento. Poi i grammi da aggiungere.', f: 'dC = dT / s   x = dC · M / (100 − C)' },
  { t: 'Soluzione solida', d: 'Lo stagno solido accetta fino al 21 % di bismuto fra i suoi atomi. Rame e nichel si accettano in ogni quantità: il loro diagramma è un fuso, senza eutettico.', f: '' },
  { t: 'Dove si usa', d: 'Tappi fusibili, saldature senza piombo, testine antincendio. Anche alluminio-silicio e ghisa hanno un eutettico: colano bene perché fondono in basso.', f: '' },
  { t: 'Sicurezza', d: 'Metallo fuso anche se non è rosso: guanti e visiera. Attrezzi asciutti. Aspirazione accesa. Un tappo di sicurezza vero si compra certificato, non si fa in laboratorio.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Le linee sono rette, i valori veri sono leggermente curvi. Il bismuto solido si considera puro. Il raffreddamento è lento e uguale per tutti. Non sostituisce il laboratorio.', f: '' }
];
export const FILTRI = [['Bismuto', { puro: 'Puro', impuro: 'Impuro' }, i => i.impuro ? 'impuro' : 'puro']];
