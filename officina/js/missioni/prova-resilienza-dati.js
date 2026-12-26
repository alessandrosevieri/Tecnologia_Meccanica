// DATI E TESTI DELLA MISSIONE «IL PENDOLO E IL FREDDO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 2,                       // serie da tre provini
  // KV minimo in joule alla temperatura di prova, valori TIPICI per spessori normali
  acciai: { S235JR: { nome: 'S235JR', K: 27, T: 20 }, S355J0: { nome: 'S355J0', K: 27, T: 0 }, S355J2: { nome: 'S355J2', K: 27, T: -20 }, S355K2: { nome: 'S355K2', K: 40, T: -20 }, S355NL: { nome: 'S355NL', K: 27, T: -50 } },
  massa: 21.85, raggio: .75, alfa: 150, g: 9.81,   // pendolo da 300 J
  ambiente: 20, tau: 100,             // °C e secondi: il provino fuori dal bagno si scalda
  presa: 3, massimo: 5,               // secondi per appoggiare il provino; limite dalla vasca al colpo
  perde: 6, centro: .5,               // secondi in più se si arma o si centra dopo; errore ammesso sulla mezzeria mm
  ridotto: 7.5
};
export const VARIANTE = ['Vincolo in più', 'Nessuno: provino 10 × 10', 'Provino ridotto 10 × 7,5: più difficile'];
export const SCOPO = { breve: 'Scopo: misurare con il pendolo se un acciaio resta tenace al freddo.', saprai: ['preparare il pendolo e la vasca;', 'centrare il provino e orientare l’intaglio;', 'calcolare l’energia assorbita dagli angoli;', 'fare la media di tre provini;', 'riconoscere una rottura fragile.'], argomenti: 'Resilienza Charpy, intaglio a V, transizione duttile-fragile.', prima: 'Energia potenziale, coseno, media.' };
export const TESTI = {
  inizio: ['Acciaio a <b>20 °C</b>. Sgancia il pendolo.', 'Si è piegato e ha assorbito molta energia. Ora raffredda lo stesso acciaio.', 'È a <b>−40 °C</b>. Sgancia ancora.'],
  scoperta: 'Stesso acciaio, ma al freddo si è spezzato di netto e il pendolo è risalito quasi tutto.',
  giudizi: { buono: 'Conforme', scarto: 'Non conforme', riprendere: 'Prova non valida' },
  sbagliato: { buono: 'Lo hai dato per conforme. ', scarto: 'Lo hai dato per non conforme. ', riprendere: 'Hai detto che la prova non vale. ' },
  esiti: { buono: { t: 'Acciaio conforme', d: 'Alla temperatura di prova è ancora tenace.' }, scarto: { t: 'Acciaio non conforme', d: 'La prova vale: a questa temperatura assorbe troppo poca energia.' }, riprendere: { t: 'Prova non valida', d: 'Da questa serie non si può giudicare l’acciaio.' } },
  cause: { temperatura: 'La vasca non era alla temperatura di prova.', caldo: 'Il provino è rimasto fuori dalla vasca più di 5 secondi: si è scaldato.', centro: 'L’intaglio non era in mezzo agli appoggi.', intaglio: 'L’intaglio era rivolto verso il coltello: si è chiuso invece di aprirsi.', vuoto: 'Mancava il colpo a vuoto: gli attriti sono finiti nell’energia del provino.' },
  aiuti: {
    inizio: ['Guarda quanto risale il pendolo dopo il colpo.', 'Se risale molto, il provino ha assorbito poco.', 'Principio: l’energia persa dal pendolo è quella assorbita.'],
    leggi: ['La sigla dell’acciaio dice energia e temperatura.', 'J2 vuol dire 27 J a −20 °C.', 'Principio: un valore di resilienza senza temperatura non serve.'],
    calcola: ['Prima l’energia del primo provino, dagli angoli.', 'Il coseno di 150° è negativo: meno per meno fa più.', 'Principio: energia = peso per dislivello.'],
    lavora: ['Prima tutto pronto, per ultimo il provino freddo.', 'Il colpo a vuoto si fa senza provino.', 'Principio: dalla vasca al colpo al massimo 5 secondi.'],
    controlla: ['La media deve arrivare al minimo.', 'Un solo valore può stare sotto, ma non sotto il 70 %.', 'Principio: tre provini perché la resilienza varia molto.']
  }
};
export const SCHEDE = [
  { t: 'Energia assorbita', d: 'm massa in kg, g = 9,81 m/s², R in metri. α angolo di partenza, β angolo di risalita. Kp è persa per attrito.', f: 'K = m · g · R · (cos β − cos α) − Kp' }, { t: 'Media', d: 'Un solo valore può stare sotto il minimo, ma non sotto il 70 % del minimo.', f: 'Km = (K1 + K2 + K3) / 3' }, { t: 'Resilienza', d: 'Energia divisa per la sezione sotto l’intaglio: 10 × 8 mm = 0,8 cm².', f: 'KCV = Km / S0' }, { t: 'Provino ridotto', d: 'Se il pezzo è sottile il minimo si riduce in proporzione alla larghezza.', f: 'Kmin = K · b / 10' },
  { t: 'Le sigle', d: 'JR: 27 J a 20 °C. J0: 27 J a 0 °C. J2: 27 J a −20 °C. K2: 40 J a −20 °C. NL: 27 J a −50 °C.', f: '' }, { t: 'L’intaglio', d: 'A V, profondo 2 mm. Sta dalla parte opposta al coltello, in mezzo agli appoggi.', f: '' }, { t: 'Rottura fragile o duttile', d: 'Fragile: lucida, a grani, piatta. Duttile: opaca, fibrosa, con i bordi deformati.', f: '' }, { t: 'Sicurezza', d: 'Nessuno nel piano di oscillazione. Riparo chiuso. Mai le mani sugli appoggi con il pendolo alzato. Pinze e occhiali con il bagno freddo.', f: '' }, { t: 'La norma', d: 'Prova Charpy: UNI EN ISO 148-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La curva di transizione è un modello e i tre provini variano poco. Il riscaldamento fuori dalla vasca è indicativo. Il provino resta nella vasca il tempo giusto. I minimi sono valori tipici. Pendolo e provino non sono nella stessa scala. Non sostituisce l’addestramento in laboratorio.', f: '' }
];
// Filtri per scegliere i dati di una prova: [etichetta, { valore: nome }, incarico => valore]
export const FILTRI = [['Acciaio', Object.fromEntries(Object.entries(DATI.acciai).map(([k, m]) => [k, m.nome])), i => i.k], ['Esito del acciaio', { ok: 'Conforme', no: 'Non conforme' }, i => i.caso === 'ok' ? 'ok' : 'no']];
