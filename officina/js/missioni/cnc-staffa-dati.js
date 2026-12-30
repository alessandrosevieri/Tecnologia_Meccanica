// DATI E TESTI DELLA MISSIONE «IL CICLO CHE URTA LA STAFFA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, X: [20, 60, 100, 140, 180], L: 200, wS: 9, R: 2, fuori: 2, marg: 10, Vr: 10000, lotto: [500, 800, 1000], kmax: 4, // fori mm; mezza larghezza staffa; piano R; fuoriuscita; margine sopra le staffe; rapido mm/min; profondità/diametro oltre cui si scarica il truciolo
  mat: { S235JR: 28, C45: 24, '42CrMo4 bonificato': 16, 'Alluminio EN AW-6082': 70 },    // Vc in m/min per punte HSS. Valori tipici
  f: { 5: .1, 6: .12, 8: .16, 10: .2, 12: .25 },                                       // avanzamento mm/giro
  tol: { n: [.6, 1.2], f: [.5, 1.3], Z: [0, 8] },                                      // rapporto accettato fra scelto e calcolato; punta oltre il fondo, mm
  nomi: ['Flangia rettangolare', 'Piastra di supporto', 'Base di centralina', 'Contropiastra']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Lotto grande: ritorno alto solo dove c’è una staffa'];
export const SCOPO = { breve: 'Scopo: programmare cinque fori con un ciclo fisso, provarlo a vuoto e forare senza urti.', saprai: ['scegliere fra G81 e G83;', 'usare G98 e G99 per passare sopra le staffe;', 'calcolare S, F e profondità della punta;', 'fare una prova a vuoto prima di tagliare;', 'togliere i movimenti inutili.'], argomenti: 'CNC, linguaggio ISO, cicli fissi di foratura, piani di sicurezza, prova a vuoto.', prima: 'Foratura, velocità di taglio, coordinate.' };
export const TESTI = {
  inizio: ['Il programma fora bene, ma fra un foro e l’altro c’è una staffa. <b>Gira la manovella.</b>'],
  scoperta: 'Punta contro la staffa: dopo il foro è risalita solo al piano <b>R</b>, 2 mm sopra il pezzo. La macchina non sa che la staffa c’è: lo sa chi programma.',
  giudizi: { buono: 'Programma approvato', riprendere: 'Programma da correggere', scarto: 'Pezzo da scartare' },
  esiti: { buono: { t: 'Programma approvato', d: 'Cinque fori passanti, nessun urto.' }, riprendere: { t: 'Programma da correggere', d: 'Il pezzo si salva, il programma va cambiato.' }, scarto: { t: 'Pezzo da scartare', d: 'Punta rotta, o urto.' } },
  cause: { urto: 'La punta ha urtato la staffa: il piano di ritorno era più basso.', brucia: 'Troppi giri: il tagliente si è bruciato.', rompe: 'Avanzamento troppo alto: la punta si è spezzata.', trucioli: 'Foro profondo senza scaricare: i trucioli hanno bloccato la punta.', tavola: 'Corsa troppo lunga: la punta ha forato anche la tavola.', corto: 'Corsa troppo corta: il cono della punta non è uscito, il foro non è passante.', lento: 'Giri o avanzamento molto bassi: la punta striscia e il tempo raddoppia.', perde: 'Ritorni alti dove non servono: su tutto il lotto si perdono minuti.' },
  aiuti: {
    inizio: ['Gira la manovella e guarda la punta.', 'Il ritorno è basso, la staffa è alta.', 'Principio: il percorso in aria conta come quello nel pezzo.'],
    leggi: ['Servono spessore, diametro e altezza delle staffe.', 'Le staffe sono fra un foro e l’altro.', 'Principio: chi programma deve conoscere l’attrezzaggio.'],
    calcola: ['Prima i giri, poi l’avanzamento al minuto.', 'Il cono della punta deve uscire dal pezzo.', 'Principio: la quota Z è quella del vertice, non del diametro pieno.'],
    lavora: ['G99 torna a R, G98 torna al piano iniziale.', 'Il ritorno giusto si scrive nel foro prima della staffa.', 'Principio: prima a vuoto, poi nel pezzo.'],
    controlla: ['I fori sono passanti?', 'C’è stato un urto?', 'Principio: un programma buono è sicuro, poi veloce.']
  }
};
export const SCHEDE = [
  { t: 'Il ciclo fisso', d: 'Un solo blocco fa tutto: rapido sul foro, rapido fino a R, lavoro fino a Z, ritorno. Resta attivo finché non arriva G80.', f: 'G99 G81 X20 Y30 Z-22 R2 F200' },
  { t: 'G98 e G99', d: 'Dicono dove torna la punta dopo il foro. G98: al piano iniziale, alto. G99: al piano R, basso.', f: 'G98 → Zi   G99 → R' },
  { t: 'G81 e G83', d: 'G81 fora in una corsa. G83 risale più volte per scaricare i trucioli: serve quando la profondità supera circa 4 diametri.', f: 'k = Z / D' },
  { t: 'Giri e avanzamento', d: 'S in giri al minuto, F in mm al minuto.', f: 'n = 1000 · Vc / (π · D)   F = f · n' },
  { t: 'Quota Z', d: 'Il cono di una punta a 118° è alto circa 0,3 diametri. Per un foro passante si aggiungono il cono e 2 mm.', f: 'Z = s + 0,3 · D + 2' },
  { t: 'Prova a vuoto', d: 'Si esegue il programma lentamente e senza tagliare, blocco per blocco, con la mano sull’arresto. Qui guidi tu l’avanzamento con la manovella.', f: '' },
  { t: 'Sicurezza', d: 'Porta chiusa, occhiali, staffe serrate. L’arresto di emergenza deve essere a portata di mano. Mai entrare con il mandrino in moto.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Si vede solo il piano XZ. Origine sulla faccia superiore. Il linguaggio è di tipo Fanuc: altri controlli usano cicli con nomi diversi. Un solo utensile, centrino già fatto.', f: '' }
];
export const FILTRI = [['Ciclo', { 81: 'G81', 83: 'G83' }, i => i.cic], ['Materiale', { a: 'Acciaio', l: 'Alluminio' }, i => i.mat[0] === 'A' ? 'l' : 'a']];
