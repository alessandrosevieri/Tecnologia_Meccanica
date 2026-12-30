// DATI E TESTI DELLA MISSIONE «IL TAGLIO SENZA LAMA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, q: .8,                                                                // parte della velocità limite che dà un bordo pulito
  // k solco mm; tol precisione ±mm; caldo: altera il bordo; ch €/h; tp sfondamento s; A resa mm²/min per materiale; max spessore mm. Valori tipici
  proc: {
    plasma: { nome: 'Plasma', sotto: 'arco e gas ionizzato', k: 2.4, tol: .8, caldo: 1, ch: 50, tp: 2, min: 5, A: { S355: 25000, 'Inox 1.4301': 20000, 'Alluminio EN AW-5754': 28000, 'Titanio grado 2': 20000 }, max: { S355: 40, 'Inox 1.4301': 40, 'Alluminio EN AW-5754': 40, 'Titanio grado 2': 30 } },
    laser: { nome: 'Laser', sotto: 'fascio di luce e gas', k: .3, tol: .1, caldo: 1, ch: 90, tp: 1.5, min: .5, A: { S355: 15000, 'Inox 1.4301': 13000, 'Alluminio EN AW-5754': 16000, 'Titanio grado 2': 12000 }, max: { S355: 20, 'Inox 1.4301': 15, 'Alluminio EN AW-5754': 12, 'Titanio grado 2': 10 } },
    acqua: { nome: 'Getto d’acqua', sotto: 'acqua e abrasivo, 400 MPa', k: 1, tol: .15, caldo: 0, ch: 80, tp: 15, min: .5, A: { S355: 1800, 'Inox 1.4301': 1700, 'Alluminio EN AW-5754': 4500, 'Titanio grado 2': 2400 }, max: { S355: 100, 'Inox 1.4301': 100, 'Alluminio EN AW-5754': 120, 'Titanio grado 2': 100 } },
    filo: { nome: 'Elettroerosione a filo', sotto: 'scintille in acqua', k: .3, tol: .01, caldo: 0, ch: 45, tp: 120, min: .5, A: { S355: 150, 'Inox 1.4301': 140, 'Alluminio EN AW-5754': 300, 'Titanio grado 2': 110 }, max: { S355: 200, 'Inox 1.4301': 200, 'Alluminio EN AW-5754': 200, 'Titanio grado 2': 200 } }
  },
  vOk: [.6, 1.12], nomi: ['Staffa', 'Flangia', 'Fianco di telaio', 'Piastra di attacco']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Bordo senza calore, oppure tolleranza molto stretta: cambia il processo'];
export const SCOPO = { breve: 'Scopo: scegliere fra laser, plasma, getto d’acqua ed elettroerosione, e tagliare un pezzo in tolleranza.', saprai: ['scegliere il processo da spessore, tolleranza e calore ammesso;', 'riconoscere dalla superficie se la velocità è giusta;', 'compensare il solco dalla parte dello scarto;', 'scegliere dove forare la lamiera per iniziare;', 'stimare tempo e costo del taglio.'], argomenti: 'Lavorazioni non convenzionali: laser, plasma, waterjet, elettroerosione a filo. Solco, zona alterata, sfondamento.', prima: 'Tolleranze, velocità, costo orario.' };
export const TESTI = {
  inizio: ['Un raggio taglia la lamiera senza toccarla. <b>Aumenta la velocità</b> e guarda il bordo.'],
  scoperta: 'Le righe si piegano sempre di più, poi il fondo <b>non si taglia</b>: il raggio è già andato avanti. Il bordo racconta la velocità.',
  giudizi: { buono: 'Pezzo buono', riprendere: 'Processo da rivedere', scarto: 'Pezzo da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'Bordo pulito, misure in tolleranza, costo giusto.' }, riprendere: { t: 'Processo da rivedere', d: 'Il pezzo è usabile, ma costa troppo.' }, scarto: { t: 'Pezzo da scartare', d: 'Misure o bordo fuori richiesta.' } },
  cause: { spesso: 'Spessore fuori dal campo di questo processo: la lamiera non si taglia bene.', calore: 'Il bordo è stato alterato dal calore: qui non era ammesso.', precisione: 'Questo processo non arriva alla tolleranza richiesta.', caro: 'Pezzo buono, ma un altro processo costa molto meno.', passa: 'Troppo veloce: il fondo della lamiera è rimasto attaccato.', lento: 'Troppo lento: bordo rovinato o ore sprecate.', cratere: 'Lamiera forata sul pezzo: il cratere di partenza è rimasto sul bordo buono.', misura: 'Solco compensato male: il pezzo è fuori misura.' },
  aiuti: {
    inizio: ['Trascina il comando, o premi il tasto.', 'Le righe sul bordo sono il segno del raggio in ritardo.', 'Principio: più spessore o più velocità, più ritardo sul fondo.'],
    leggi: ['Contano spessore, tolleranza e calore ammesso.', 'Non sempre il processo più preciso è quello giusto.', 'Principio: si sceglie il più economico fra quelli che ci arrivano.'],
    calcola: ['La resa diminuisce con lo spessore.', 'Il solco si divide in due, metà per parte.', 'Principio: il percorso è il centro del raggio, non il bordo del pezzo.'],
    lavora: ['Fuori il contorno, dentro il foro.', 'Si fora sempre nello scarto.', 'Principio: il solco deve mangiare lo scarto, non il pezzo.'],
    controlla: ['Guarda bordo, misure e costo.', 'Il foro è venuto largo o stretto?', 'Principio: due errori uguali fanno il pezzo stretto e il foro largo.']
  }
};
export const SCHEDE = [
  { t: 'Laser', d: 'Luce concentrata che fonde, e un gas che soffia via. Veloce e preciso su spessori piccoli e medi. Scalda poco, ma scalda.', f: '' },
  { t: 'Plasma', d: 'Un arco elettrico in un getto di gas. Velocissimo ed economico su spessori medi e grandi, solo su metalli. Solco largo, bordo inclinato.', f: '' },
  { t: 'Getto d’acqua', d: 'Acqua a circa 400 MPa con sabbia abrasiva. Taglia quasi tutto, anche pietra e compositi, senza calore. Lento.', f: '' },
  { t: 'Elettroerosione a filo', d: 'Scintille fra un filo e il pezzo, in acqua deionizzata. Solo materiali che conducono. Centesimi di millimetro, anche su acciaio temprato. Lentissima.', f: '' },
  { t: 'Velocità', d: 'A è la resa: mm² di bordo tagliati al minuto. Con 0,8 si resta sotto il limite e il bordo viene pulito.', f: 'v = 0,8 · A / s' },
  { t: 'Il solco', d: 'Il raggio porta via una striscia larga k. Il centro del percorso va spostato di metà solco, verso lo scarto.', f: 'c = k / 2' },
  { t: 'Sfondamento', d: 'Per iniziare si fora la lamiera. Il punto resta brutto: si fa nello scarto e si entra nel contorno con un breve attacco.', f: '' },
  { t: 'Sicurezza', d: 'Laser: cabina chiusa, il riflesso acceca. Plasma: raggi UV, fumi, tensione. Acqua: il getto taglia una mano. Aspirazione sempre accesa.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La resa A è costante per ogni materiale: dal vero cala con lo spessore. Rese, solchi e costi orari sono tipici. Il laser è di circa 4 kW. Niente conicità del bordo.', f: '' }
];
export const FILTRI = [['Processo', { plasma: 'Plasma', laser: 'Laser', acqua: 'Getto d’acqua' }, i => i.pb], ['Materiale', { a: 'Acciaio', i: 'Inox', l: 'Alluminio', t: 'Titanio' }, i => ({ S: 'a', I: 'i', A: 'l', T: 't' })[i.mat[0]]]];
