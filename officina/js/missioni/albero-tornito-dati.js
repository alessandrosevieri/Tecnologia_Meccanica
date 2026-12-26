// DATI E TESTI DELLA MISSIONE «L'ALBERO DAL DISEGNO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // Valori TIPICI per inserto in metallo duro: vc velocità di taglio m/min, kc pressione di taglio N/mm², E modulo elastico N/mm²
  materiali: {
    S235JR: { nome: 'S235JR', vc: 180, kc: 1900, E: 206000 },
    C45: { nome: 'C45', vc: 150, kc: 2200, E: 206000 },
    '42CrMo4': { nome: '42CrMo4 bonificato', vc: 110, kc: 2700, E: 206000 },
    '6082': { nome: 'EN AW-6082', vc: 300, kc: 800, E: 70000 }
  },
  nomi: ['Alberino della pompa', 'Perno del rullo', 'Alberino di rinvio', 'Perno della leva'],
  giri: [125, 180, 250, 355, 500, 710, 1000, 1400, 2000, 2800],
  avanzamenti: [.05, .08, .1, .12, .16, .2, .25, .3, .4],
  barre: [22, 25, 28, 30, 32, 35, 38, 40, 45, 50],
  aria: 10,             // mm fra spallamento e griffe
  presaMin: 20,         // mm di barra che le griffe devono stringere
  apMax: 2.5, fMax: .35, // limiti dell'inserto: passata sul raggio mm, avanzamento mm/giro
  sovraFin: .5,         // mm sul raggio da lasciare per la finitura
  quotaFp: .4,          // la spinta che piega il pezzo è il 40 % della forza di taglio (valore tipico)
  freccia: .03, vibra: .05, // mm: freccia ammessa e freccia oltre la quale il pezzo vibra
  potenza: 5.5, potenzaDue: 4, eta: .8,  // kW, rendimento
  minimo: .015,         // mm: sotto questo spessore l'inserto striscia e non taglia
  tolL: .2,             // mm sulla lunghezza
  h9: [[18, -.043], [30, -.052], [50, -.062]]   // fino a Ø: scostamento inferiore di h9
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Tempo massimo e motore più piccolo: più difficile'];
export const SCOPO = { breve: 'Scopo: costruire un albero al tornio partendo dal disegno.', saprai: ['leggere tolleranza, rugosità e lunghezze;', 'mettere in ordine le fasi del lavoro;', 'calcolare giri, avanzamento, forza e freccia;', 'decidere quando serve la contropunta;', 'azzerare l’utensile, misurare e correggere la quota.'], argomenti: 'Tornitura cilindrica, parametri di taglio, flessione del pezzo, tolleranza h9, rugosità.', prima: 'Diametro e raggio, tolleranze, uso della calcolatrice.' };
export const FASI_LAVORO = [
  { k: 'blocca', t: 'Bloccare la barra', no: 'Senza presa il pezzo parte appena l’utensile lo tocca.' },
  { k: 'sfaccia', t: 'Sfacciare l’estremità', no: 'La faccia segata è storta: è da lì che si misura la lunghezza.' },
  { k: 'sgrossa', t: 'Sgrossare il diametro', no: 'Prima si toglie il grosso del materiale.' },
  { k: 'misura', t: 'Misurare a pezzo fermo', no: 'Solo la misura dice quanto manca davvero.' },
  { k: 'finisci', t: 'Finire a quota', no: 'La finitura si fa per ultima, con la passata calcolata dalla misura.' }
];
export const TESTI = {
  inizio: ['Il disegno voleva <b>Ø38</b>. Chi c’era prima ha dato 2 mm di passata: è uscito <b>Ø36</b>. Perché?', 'L’utensile tocca la barra: è lo zero.', 'Hai affondato di 1 mm.', 'Passata finita. Quanto è calato il diametro?'],
  scoperta: '1 mm di affondamento ha tolto <b>2 mm</b> di diametro: l’utensile taglia da tutte e due le parti dell’asse.',
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: {
    buono: { t: 'Albero buono', d: 'Diametro, lunghezza e rugosità sono dentro il disegno.' },
    riprendere: { t: 'Albero da riprendere', d: 'C’è ancora materiale da togliere: si può correggere.' },
    scarto: { t: 'Albero da scartare', d: 'Manca il materiale per rimediare.' }
  },
  rotti: {
    crash: 'L’utensile ha urtato le griffe: la barra sporgeva poco.',
    sfila: 'Il pezzo si è sfilato: le griffe stringevano meno di 20 mm.',
    scheggia: 'L’inserto si è scheggiato: passata o avanzamento oltre il suo limite.',
    ferma: 'Il tornio si è fermato: serviva più potenza di quella del motore.'
  },
  avvisi: {
    vuoto: 'L’utensile passa a vuoto: non tocca il pezzo.', striscia: 'Truciolo troppo sottile: l’inserto striscia e non taglia.', usura: 'Troppa velocità: l’inserto si è consumato.', vibra: 'Il pezzo vibra: si sta piegando troppo.', lento: 'Velocità bassa: il truciolo si incolla e strappa la superficie.', ok: 'Passata finita.'
  },
  cause: {
    vibra: 'Il pezzo si piegava più di 0,05 mm sotto l’utensile e ha vibrato.', cono: 'È conico: in punta il pezzo si piegava di più e l’utensile toglieva meno.', usura: 'Troppi giri: l’inserto si è consumato e ha rovinato la superficie.', lento: 'Troppo pochi giri: il truciolo ha strappato la superficie.', avanza: 'Avanzamento di finitura troppo grande: solchi alti.', faccia: 'Non hai sfacciato: la lunghezza partiva da una faccia storta.', raggio: 'Hai tolto il doppio: la passata si conta sul raggio.', fuori: 'La quota non è stata corretta dopo la misura.'
  },
  aiuti: {
    inizio: ['Guarda il diametro prima e dopo la passata.', 'L’utensile tocca un punto solo, ma il pezzo gira.', 'Principio: la passata si conta sul raggio.'],
    leggi: ['Ø seguito da due numeri piccoli: è un diametro con tolleranza.', 'Il simbolo a V con Ra dice quanto deve essere liscia la superficie.', 'Principio: prima si crea il riferimento, poi si toglie materiale, per ultima la quota precisa.'],
    calcola: ['Scrivi le unità accanto a ogni dato prima di fare il conto.', 'I giri partono dal diametro della barra, che è il più grande. La freccia parte dalla sporgenza.', 'Principio: la freccia cresce con il cubo della sporgenza.'],
    lavora: ['Prima attrezza, poi avvia, azzera e sgrossa. La finitura viene dopo la misura.', 'Per la finitura: metà della differenza fra la misura e il diametro a metà tolleranza.', 'Principio: togli 1 sul raggio, cala 2 sul diametro.'],
    controlla: ['Guarda se ogni misura sta fra il minimo e il massimo.', 'Se l’albero è grosso o corto si può riprendere. Se è sottile no.', 'Per rifare una superficie ruvida serve materiale: almeno 0,04 mm sul diametro.']
  }
};
export const SCHEDE = [
  { t: 'Giri del mandrino', d: 'D è il diametro più grande che tagli, in mm. vc in m/min. Scegli i giri della macchina più vicini, senza superarli.', f: 'n = 1000 · vc / (π · D)' },
  { t: 'Avanzamento e rugosità', d: 'r è il raggio di punta dell’inserto in mm, Ra in µm, f in mm/giro. È il valore teorico: quello vero è un po’ più alto.', f: 'f = √(32 · r · Ra / 1000)' },
  { t: 'Forza di taglio', d: 'kc dipende dal materiale. ap è la passata sul raggio.', f: 'F = kc · ap · f' },
  { t: 'Freccia a sbalzo', d: 'La parte della forza che piega il pezzo è circa il 40 %. Limite usato qui: 0,03 mm. Oltre serve la contropunta.', f: 'δ = 0,4 · F · s³ / (3 · E · I)' },
  { t: 'Momento d’inerzia', d: 'Sezione circolare piena, con d in mm.', f: 'I = π · d⁴ / 64' },
  { t: 'Metà tolleranza', d: 'es ed ei sono gli scostamenti, con il loro segno. Si mira al centro: resta margine da tutte e due le parti.', f: 'dm = d + (es + ei) / 2' },
  { t: 'Passata di finitura', d: 'D misurato si legge a pezzo fermo, con il micrometro.', f: 'p = (D misurato − dm) / 2' },
  { t: 'Tempo di una passata', d: 'l in mm, n in giri/min, f in mm/giro: il tempo viene in minuti.', f: 't = l / (n · f)' },
  { t: 'Tolleranza h9', d: 'Per alberi: massimo uguale alla quota, minimo più basso. Fino a Ø18 −0,043; fino a Ø30 −0,052; fino a Ø50 −0,062 mm.', f: 'h9: 0 / −IT9' },
  { t: 'Sicurezza al tornio', d: 'Chiave tolta dal mandrino, guanti tolti, occhiali messi, riparo chiuso, pezzo bloccato. Si misura solo a mandrino fermo. I trucioli si tolgono con il gancio, mai con le mani.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Un solo inserto per sgrossare e finire. Velocità, pressioni di taglio e limiti dell’inserto sono valori tipici: confrontali con il manuale. La freccia usa il diametro finito. La vibrazione parte da una freccia di 0,05 mm. Refrigerante, calore e cedimento della macchina non sono calcolati: c’è solo un piccolo gioco, diverso per ogni pezzo. Il pezzo è mostrato più grande del vero. Non sostituisce l’addestramento con il docente.', f: '' }
];
// Filtri per scegliere i dati di una prova: [etichetta, { valore: nome }, incarico => valore]
export const FILTRI = [['Materiale', Object.fromEntries(Object.entries(DATI.materiali).map(([k, m]) => [k, m.nome])), i => i.mat], ['Pezzo', { corto: 'Corto: basta il mandrino', lungo: 'Lungo: serve la contropunta' }, i => i.snello ? 'lungo' : 'corto']];
