// DATI E TESTI DELLA MISSIONE «L'IMPRONTA GIUSTA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // tipo: scala chiesta dal disegno. H: campo chiesto (valori tipici). sp: spessori del pezzo o dello strato in mm; due: spessori con il vincolo in più
  pezzi: [
    { k: 'staffa', nome: 'Piastra di guida', mat: 'C45+QT', tipo: 'HB', H: [200, 255], sp: [6, 8, 10], due: [2, 2.5], acciaio: 1 }, { k: 'flangia', nome: 'Flangia', mat: '42CrMo4+QT', tipo: 'HB', H: [300, 355], sp: [5, 6, 8], due: [1.5, 1.8], acciaio: 1 }, { k: 'getto', nome: 'Coperchio fuso', mat: 'EN-GJL-250', tipo: 'HB', H: [180, 230], sp: [8, 10], due: [2, 2.5], acciaio: 0 },
    { k: 'dente', nome: 'Dente di ruota', mat: '16MnCr5 cementato', tipo: 'HV', H: [680, 780], sp: [.6, .8, 1], due: [.2, .25] }, { k: 'stelo', nome: 'Stelo', mat: '31CrMoV9 nitrurato', tipo: 'HV', H: [750, 900], sp: [.45, .5], due: [.15, .2] },
    { k: 'punzone', nome: 'Punzone', mat: 'X153CrMoV12 temprato', tipo: 'HC', H: [58, 62], sp: [8, 10], due: [2, 3] }, { k: 'pista', nome: 'Pista di scorrimento', mat: '100Cr6 temprato', tipo: 'HC', H: [60, 64], sp: [6, 8], due: [2, 3] }
  ],
  unita: { HB: 'HBW', HV: 'HV', HC: 'HRC' },
  penetratori: { sfera: { nome: 'Sfera', sotto: 'metallo duro', tipo: 'HB' }, piramide: { nome: 'Piramide', sotto: 'diamante, 136°', tipo: 'HV' }, cono: { nome: 'Cono', sotto: 'diamante, 120°', tipo: 'HC' } },
  // carichi: [chiave, nome, forza N, diametro sfera mm]
  carichi: { sfera: [['2.5', 'Ø2,5 · 187,5', 1839, 2.5], ['5', 'Ø5 · 750', 7355, 5], ['10', 'Ø10 · 3000', 29420, 10]], piramide: [['1', 'HV1', 9.807, 0], ['5', 'HV5', 49.03, 0], ['10', 'HV10', 98.07, 0], ['30', 'HV30', 294.2, 0]], cono: [['150', 'HRC, 150', 1471, 0]] },
  largo: 50, tempo: 12                // larghezza del pezzo mm; secondi di carico (la norma chiede da 10 a 15)
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Pezzo sottile: più difficile'];
export const SCOPO = { breve: 'Scopo: scegliere la prova di durezza giusta ed eseguirla in modo valido.', saprai: ['scegliere fra Brinell, Vickers e Rockwell;', 'scegliere il carico in base allo spessore;', 'stare lontano dal bordo;', 'misurare un’impronta al microscopio;', 'calcolare la durezza e giudicare il pezzo.'], argomenti: 'Durezza Brinell, Vickers, Rockwell C, spessore minimo, distanza dal bordo.', prima: 'Media, radice quadrata, millimetri e micrometri.' };
export const TESTI = {
  inizio: ['Qui la prova è vicina al bordo. <b>Dai il carico.</b>', 'Il bordo si è gonfiato e l’impronta è ovale. Sposta il pezzo.', 'Lontano dal bordo. Dai ancora il carico.'],
  scoperta: 'Ora l’impronta è rotonda: attorno c’è materiale che la sostiene.',
  giudizi: { buono: 'Conforme', scarto: 'Non conforme', riprendere: 'Prova non valida' },
  sbagliato: { buono: 'Lo hai dato per conforme. ', scarto: 'Lo hai dato per non conforme. ', riprendere: 'Hai detto che la prova non vale. ' },
  esiti: { buono: { t: 'Pezzo conforme', d: 'La prova vale e la durezza è nel campo del disegno.' }, scarto: { t: 'Pezzo non conforme', d: 'La prova vale: la durezza è fuori dal campo.' }, riprendere: { t: 'Prova non valida', d: 'Da questa impronta non si può giudicare il pezzo.' } },
  cause: { scala: 'Il penetratore non è quello della scala scritta sul disegno.', sfera: 'La sfera si è schiacciata: su un acciaio temprato non si usa la prova Brinell.', bordo: 'L’impronta era troppo vicina al bordo: servono almeno 2,5 volte il suo diametro.', spessore: 'Il pezzo o lo strato era troppo sottile per quel carico: la misura sente quello che c’è sotto.', lettura: 'Le linee del microscopio non erano sui bordi dell’impronta.', zero: 'Mancava l’azzeramento dopo il precarico: la profondità è falsa.' },
  aiuti: {
    inizio: ['Guarda il bordo del pezzo.', 'Il materiale si sposta dove trova meno resistenza.', 'Principio: attorno all’impronta serve materiale sano.'],
    leggi: ['Dopo il numero c’è la sigla della scala.', 'HBW: sfera. HV: piramide. HRC: cono.', 'Principio: si prova con la scala chiesta dal disegno.'],
    calcola: ['Prima la media dei due diametri o delle due diagonali.', 'Usa la stessa unità per D e d.', 'Principio: impronta più grande, materiale più tenero.'],
    lavora: ['Più il pezzo è sottile, più il carico deve essere piccolo.', 'Per il bordo pensa a 2,5 volte l’impronta. Una sfera Ø10 lascia circa 4 mm.', 'Principio: l’impronta è valida se lascia intatto quello che ha attorno e sotto.'],
    controlla: ['Confronta lo spessore minimo con quello del disegno.', 'Poi confronta la durezza con il campo.', 'Principio: prima la validità, poi il giudizio.']
  }
};
export const SCHEDE = [
  { t: 'Brinell', d: 'Sfera in metallo duro. F in newton, D e d in mm. Per gli acciai si usa 0,102 · F / D² = 30.', f: 'HBW = 0,102 · 2 · F / (π · D · (D − √(D² − d²)))' }, { t: 'Vickers', d: 'Piramide a 136°. F in newton, d media delle diagonali in mm. Adatta a strati sottili.', f: 'HV = 0,1891 · F / d²' }, { t: 'Rockwell C', d: 'Cono di diamante. Precarico, azzeramento, carico, ritorno al precarico. h è la profondità che resta, in mm.', f: 'HRC = 100 − h / 0,002' },
  { t: 'Spessore minimo', d: 'Sul retro non deve comparire nessun segno. h è la profondità dell’impronta.', f: 'Brinell: 8 · h   Vickers: 1,5 · d   Rockwell: 10 · h' }, { t: 'Profondità Brinell', d: 'Si ricava dalla durezza.', f: 'h = 0,102 · F / (π · D · HBW)' }, { t: 'Distanza dal bordo', d: 'Dal centro dell’impronta: almeno 2,5 volte il suo diametro.', f: 'b ≥ 2,5 · d' }, { t: 'Durezza e resistenza', d: 'Vale solo in modo approssimato, per acciai non legati e bassolegati.', f: 'Rm ≈ 3,45 · HBW' },
  { t: 'Sicurezza', d: 'Mani lontane dal penetratore mentre la tavola sale. Pezzo e tavola puliti, appoggio piano.', f: '' }, { t: 'Le norme', d: 'Brinell UNI EN ISO 6506-1, Vickers 6507-1, Rockwell 6508-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Una sola impronta: le norme ne chiedono di più e si fa la media. Il carico resta 12 s. I campi di durezza sono valori tipici. L’effetto del bordo è indicativo. Le impronte Vickers e Rockwell sono ingrandite nella scena. Non sostituisce l’addestramento in laboratorio.', f: '' }
];
// Filtri per scegliere i dati di una prova: [etichetta, { valore: nome }, incarico => valore]
export const FILTRI = [['Scala', { HB: 'Brinell', HV: 'Vickers', HC: 'Rockwell C' }, i => i.tipo], ['Esito del pezzo', { ok: 'Conforme', no: 'Non conforme' }, i => i.caso === 'ok' ? 'ok' : 'no']];
