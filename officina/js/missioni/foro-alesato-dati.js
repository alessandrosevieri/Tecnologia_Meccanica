// DATI E TESTI DELLA MISSIONE «IL FORO H7». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // Valori TIPICI per punte e alesatori in acciaio rapido (HSS): vc foratura e va alesatura, m/min
  materiali: { S235JR: { nome: 'S235JR', vc: 28, va: 9 }, C45: { nome: 'C45', vc: 22, va: 7 }, '42CrMo4': { nome: '42CrMo4 bonificato', vc: 14, va: 5 }, '6082': { nome: 'EN AW-6082', vc: 50, va: 16 } },
  diametri: [8, 10, 12, 14, 16, 18, 20],
  H7: [[10, .015], [18, .018], [30, .021]],        // fino a mm: scostamento superiore di H7
  sovra: [[10, .2], [30, .3]],                     // fino a mm: materiale da lasciare all'alesatore, sul diametro
  giri: [90, 125, 180, 250, 355, 500, 710, 1000, 1400, 2000, 2800],
  nomi: ['Piastra porta spina', 'Supporto del perno', 'Fiancata di guida', 'Piastra di centraggio'],
  discesa: 2, discesaDue: 1,                       // lunghezza massima di una discesa, in diametri della punta; foro profondo
  rompe: 1.7,                                      // oltre questo multiplo i trucioli bloccano la punta
  cono: .3,                                        // la parte conica della punta è lunga circa 0,3 volte il diametro
  centri: 4, tolE: .2, Ra: 1.6                     // punta da centri mm; posizione ±; rugosità µm
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Piastra spessa: i trucioli vanno scaricati più spesso'];
export const SCOPO = { breve: 'Scopo: costruire un foro preciso con punta e alesatore, e controllarlo con il tampone.', saprai: ['mettere in ordine centratura, foratura, allargatura e alesatura;', 'scegliere le punte e il sovrametallo;', 'calcolare giri, corsa e numero di discese;', 'usare la leva in modo diverso con punta e alesatore;', 'controllare un foro H7 con il tampone passa/non passa.'], argomenti: 'Foratura, alesatura, sovrametallo, scarico dei trucioli, tolleranza H7, calibro a tampone.', prima: 'Tolleranze, velocità di taglio, uso della calcolatrice.' };
export const FASI_LAVORO = [
  { k: 'centra', t: 'Centrare', no: 'Senza invito la punta scivola: il foro va fuori posizione.' },
  { k: 'fora', t: 'Forare con la punta piccola', no: 'La punta grossa al centro non taglia: le serve un foro guida.' },
  { k: 'allarga', t: 'Allargare con la punta grossa', no: 'L’alesatore toglie solo pochi decimi: prima bisogna arrivarci vicino.' },
  { k: 'alesa', t: 'Alesare', no: 'Alesare è l’ultima passata: dà misura e superficie.' },
  { k: 'tampone', t: 'Controllare con il tampone', no: 'Il controllo si fa alla fine, a foro pulito.' }
];
export const TESTI = {
  inizio: ['Serve un foro <b>Ø10 H7</b>. C’è montata una punta <b>Ø10</b>. Fora.', 'Forato. Il lato <b>PASSA</b> misura 10,000. Prova se entra.', 'Entra. Il lato <b>NON PASSA</b> misura 10,015. Deve restare fuori. Provalo.'],
  scoperta: 'È entrato anche il <b>NON PASSA</b>: una punta Ø10 fa un foro più largo di Ø10. Per la precisione serve l’alesatore.',
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Foro buono', d: 'Il PASSA entra, il NON PASSA resta fuori, posizione e superficie vanno bene.' }, riprendere: { t: 'Foro da riprendere', d: 'Il PASSA non entra: c’è ancora materiale da togliere.' }, scarto: { t: 'Foro da scartare', d: 'Il materiale tolto non si rimette.' } },
  rotti: { incastra: 'I trucioli hanno bloccato la punta: si è spezzata dentro il foro.', forza: 'L’alesatore si è spezzato: doveva togliere troppo materiale.' },
  avvisi: { bruciata: 'Troppi giri: i taglienti della punta si sono bruciati.', fatto: 'Il foro è passato.', centro: 'Centro fatto: la punta non scivolerà.', riga: 'L’alesatore si è fermato a metà: ha lasciato una riga nel foro.' },
  cause: {
    centro: 'Niente centratura: la punta è scivolata prima di mordere.', preforo: 'Niente foro guida: la punta grossa ha spinto troppo e si è spostata.', punta: 'Il foro era già troppo largo prima di alesare: la punta allarga sempre un po’.', secco: 'Alesatura a secco: il truciolo si è incollato e ha allargato il foro.', riga: 'L’alesatore si è fermato nel foro: ha segnato la superficie.', veloce: 'Alesatore troppo veloce: superficie strappata.', troppo: 'Troppo materiale per l’alesatore: superficie strappata.', stretto: 'Il foro non è ancora alesato: il lato PASSA non entra.'
  },
  aiuti: {
    inizio: ['Guarda quale lato del tampone entra.', 'Una punta ha due taglienti mai perfettamente uguali.', 'Principio: la punta apre il foro, l’alesatore lo porta a misura.'],
    leggi: ['Ø seguito da due numeri piccoli: è il diametro con la tolleranza.', 'Un foro H7 può essere solo uguale o più grande della quota.', 'Principio: ogni utensile prepara il lavoro a quello che viene dopo.'],
    calcola: ['Scrivi le unità accanto a ogni dato prima di fare il conto.', 'Ogni utensile ha il suo diametro e i suoi giri.', 'Principio: l’alesatore gira circa tre volte più piano della punta.'],
    lavora: ['Centri, punta piccola, punta grossa, alesatore.', 'Con la punta rilascia spesso. Con l’alesatore non fermarti mai a metà.', 'Principio: il truciolo che non esce rompe la punta.'],
    controlla: ['Un lato deve entrare, l’altro no.', 'Se entrano tutti e due, il foro è largo.', 'Se non entra nessuno, il foro è stretto: si può riprendere.']
  }
};
export const SCHEDE = [
  { t: 'Tampone passa/non passa', d: 'Un lato è al minimo della tolleranza e deve entrare. L’altro è al massimo e deve restare fuori. Non dice la misura: dice solo se il foro è buono.', f: 'PASSA = D   NON PASSA = D + es' },
  { t: 'Sovrametallo di alesatura', d: 'Materiale lasciato all’alesatore, sul diametro: 0,2 mm fino a Ø10, 0,3 mm oltre. Con meno l’alesatore striscia, con più si rompe.', f: 'da = D − s' },
  { t: 'Foro guida', d: 'Al centro la punta grossa non taglia: spinge. Il foro guida è circa metà del diametro. Prendi la punta intera più vicina.', f: 'd1 = da / 2' },
  { t: 'Giri', d: 'd è l’utensile montato, in mm. v è la velocità di foratura vc, oppure quella di alesatura va. Scegli i giri più vicini, senza superarli.', f: 'n = 1000 · v / (π · d)' },
  { t: 'Corsa', d: 'La punta è conica: per uscire del tutto deve scendere oltre lo spessore t di circa 0,3 volte il suo diametro.', f: 'L = t + 0,3 · d' },
  { t: 'Scarico dei trucioli', d: 'Si scende al massimo di due diametri, poi si torna fuori. In un foro profondo, un diametro alla volta.', f: 'N = t / (k · d1)' },
  { t: 'Alesare', d: 'Pochi giri, lubrificante, discesa continua. Mai fermarsi nel foro e mai girare al contrario.', f: '' },
  { t: 'Tolleranza H7', d: 'Per fori: minimo uguale alla quota, massimo più grande. Fino a 10 mm +0,015; fino a 18 mm +0,018; fino a 30 mm +0,021.', f: 'H7: +IT7 / 0' },
  { t: 'Sicurezza al trapano', d: 'Chiave tolta dal mandrino, guanti tolti, occhiali messi, riparo chiuso, pezzo bloccato con le staffe: mai tenerlo con le mani. I trucioli si tolgono con il pennello.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Velocità, sovrametallo e limiti sono valori tipici: confrontali con il catalogo. L’allargamento della punta è indicativo. L’avanzamento è fisso. La posizione è già tracciata e bulinata. Smusso, temperatura e forza sulla leva non sono calcolati. Il pezzo è mostrato più grande e in sezione, per vedere dentro il foro. Non sostituisce l’addestramento con il docente.', f: '' }
];
export const FILTRI = [['Materiale', Object.fromEntries(Object.entries(DATI.materiali).map(([k, m]) => [k, m.nome])), i => i.mat], ['Foro', Object.fromEntries(DATI.diametri.map(d => [d, 'Ø' + d])), i => String(i.v.D)]];
