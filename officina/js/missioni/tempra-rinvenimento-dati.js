// DATI E TESTI DELLA MISSIONE «DAL FORNO AL BAGNO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // Valori TIPICI. ac3 °C; vc velocità critica al cuore °C/s; max e min HRC dopo tempra completa e dopo raffreddamento lento; rin: HRC dopo rinvenimento a 200, 300, 400, 500, 600, 700 °C
  acciai: {
    C45: { nome: 'C45', ac3: 790, vc: 42, max: 57, min: 14, rin: [55, 49, 42, 34, 25, 17] },
    '41Cr4': { nome: '41Cr4', ac3: 800, vc: 8.5, max: 56, min: 16, rin: [53, 49, 43, 37, 29, 21] },
    '42CrMo4': { nome: '42CrMo4', ac3: 800, vc: 3.8, max: 57, min: 18, rin: [54, 51, 46, 41, 35, 27] },
    '34CrNiMo6': { nome: '34CrNiMo6', ac3: 780, vc: .53, max: 55, min: 22, rin: [53, 50, 46, 42, 36, 29] }
  },
  // k: secondi al cuore da 800 a 500 °C per ogni mm² di diametro al quadrato; T temperatura del bagno
  bagni: { acqua: { nome: 'Acqua', k: .018, T: 25 }, olio: { nome: 'Olio', k: .045, T: 50 }, aria: { nome: 'Aria', k: .9, T: 25 } },
  coppie: [['C45', 'acqua'], ['C45', 'acqua'], ['C45', 'olio'], ['41Cr4', 'olio'], ['42CrMo4', 'olio'], ['34CrNiMo6', 'olio'], ['34CrNiMo6', 'aria'], ['34CrNiMo6', 'aria']],
  marte: 10,                                       // martensite al cuore dopo tempra: ne può mancare al massimo il 10 %
  cricca: 15,                                      // sotto questa velocità critica (°C/s) l'acqua incrina il pezzo
  sopra: 50, troppo: 120,                          // °C sopra Ac3: consigliati, e limite oltre il quale il grano si ingrossa
  base: 20, perMm: .5,                             // permanenza in forno: minuti = base + perMm · D
  forno: { min: 600, max: 1000 }, rinv: { min: 150, max: 700 },
  perde: 14,                                       // °C al secondo persi in aria durante il trasporto
  film: 1.9,                                       // senza agitare il velo di vapore rallenta il raffreddamento
  campo: 4, campoDue: 2,                           // mezzo campo di durezza richiesto, HRC
  nomi: ['Perno del cingolo', 'Albero della trasmissione', 'Tirante di fissaggio', 'Perno della biella']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Campo di durezza dimezzato'];
export const SCOPO = { breve: 'Scopo: bonificare un perno e portarlo alla durezza del disegno.', saprai: ['scegliere temperatura e tempo in forno;', 'scegliere il bagno più dolce che basta;', 'spegnere il pezzo in fretta e agitarlo;', 'ricavare la temperatura di rinvenimento dalla tabella;', 'giudicare durezza in superficie e al cuore.'], argomenti: 'Tempra, martensite, temprabilità, velocità critica, rinvenimento, bonifica, cricche.', prima: 'Acciai e sigle, durezza Rockwell, uso della calcolatrice.' };
export const TESTI = {
  inizio: ['Questo perno in <b>C45</b> è a 840 °C. Prendilo con la pinza e portalo nell’acqua.', 'Spento. Prima della tempra misurava <b>14 HRC</b>. Misura adesso.', 'Lascialo cadere sul piano: è duro, quindi robusto. Giusto?'],
  scoperta: 'Duro come vetro: <b>57 HRC</b>, ma si è spezzato. Dopo la tempra serve sempre il <b>rinvenimento</b>.',
  giudizi: { buono: 'È buono', riprendere: 'Da rinvenire ancora', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Pezzo buono', d: 'Durezza nel campo, cuore ben temprato, nessuna cricca.' }, riprendere: { t: 'Pezzo da rinvenire ancora', d: 'È troppo duro: un rinvenimento più caldo lo porta nel campo.' }, scarto: { t: 'Pezzo da scartare', d: 'Così non si usa: va buttato, o ritrattato da capo se è sano.' } },
  rotti: {},
  avvisi: { cricca: 'Si è sentito uno schiocco nel bagno.', presto: 'È ancora caldo dentro: la tempra non è finita.' },
  cause: {
    freddo: 'Il forno era sotto Ac3: l’acciaio non si è trasformato tutto e non poteva temprarsi.', grano: 'Troppo caldo in forno: il grano si è ingrossato e il pezzo è fragile.', poco: 'Troppo poco tempo in forno: il cuore non era ancora trasformato.', lento: 'Trasporto lento: il pezzo si era già raffreddato prima del bagno.', cricca: 'Bagno troppo violento per questo acciaio: il pezzo si è incrinato.', bagno: 'Bagno troppo dolce per questo diametro: il cuore non ha preso la tempra.', film: 'Il pezzo stava fermo: il velo di vapore ha rallentato il raffreddamento.', presto: 'Tolto dal bagno troppo presto: la tempra è rimasta a metà.', duro: 'Rinvenimento troppo freddo: è ancora troppo duro.', tenero: 'Rinvenimento troppo caldo: è diventato troppo tenero.', niente: 'Manca il rinvenimento: è duro, ma fragile.'
  },
  aiuti: {
    inizio: ['Guarda che cosa succede quando cade.', 'Duro e tenace sono due cose diverse.', 'Principio: la tempra indurisce, il rinvenimento restituisce tenacità.'],
    leggi: ['La durezza è scritta con due numeri: è un campo.', 'Il diametro decide quanto è difficile raffreddare il cuore.', 'Principio: più è grosso il pezzo, più lento è il cuore.'],
    calcola: ['Leggi la riga del tuo acciaio in tabella.', 'Fra due valori della tabella la durezza cala in proporzione.', 'Principio: il cuore deve passare da 800 a 500 °C più in fretta del limite.'],
    lavora: ['Forno, trasporto, bagno, rinvenimento.', 'In acqua e in olio non fermare mai il pezzo.', 'Principio: il bagno più dolce che basta rischia meno cricche.'],
    controlla: ['Confronta superficie e cuore con il campo.', 'Troppo duro si rimedia. Troppo tenero no.', 'Una cricca non si rimedia mai.']
  }
};
export const SCHEDE = [
  { t: 'Temperatura di tempra', d: 'Sopra Ac3 l’acciaio diventa tutto austenite. Si sta circa 50 °C più su, non di più: il grano cresce.', f: 'Ta = Ac3 + 50' },
  { t: 'Tempo in forno', d: 'D in mm, tempo in minuti. È una regola pratica: il cuore deve arrivare in temperatura e trasformarsi.', f: 'tf = 20 + 0,5 · D' },
  { t: 'Velocità critica', d: 'Per ottenere martensite il cuore deve passare da 800 a 500 °C almeno a questa velocità.', f: 'tm = 300 / vc' },
  { t: 'Tempo del bagno', d: 'k dipende dal bagno agitato. Con D in mm il tempo viene in secondi.', f: 'tb = k · D²' },
  { t: 'Scelta del bagno', d: 'Il più dolce fra quelli con tb minore di tm. L’acqua è violenta: gli acciai legati si incrinano.', f: 'aria → olio → acqua' },
  { t: 'Agitare', d: 'Attorno al pezzo si forma un velo di vapore che isola. Muovendo il pezzo il velo si rompe.', f: '' },
  { t: 'Rinvenimento', d: 'Si legge la tabella fra due temperature. H1 e T1 sono la riga prima, H2 quella dopo, distante 100 °C.', f: 'Tr = T1 + 100 · (H1 − H) / (H1 − H2)' },
  { t: 'Bonifica', d: 'Tempra più rinvenimento alto, fra 500 e 650 °C: buona resistenza e buona tenacità.', f: '' },
  { t: 'Perché guardare il cuore', d: 'Un rinvenimento alto porta alla stessa durezza anche un pezzo temprato male. Ma se il cuore non è martensite, la tenacità manca. Per questo si controlla la struttura.', f: '' },
  { t: 'Sicurezza', d: 'Guanti e grembiule da calore, visiera, aspirazione accesa. Mai acqua vicino all’olio caldo: schizza e può prendere fuoco. Un pezzo nero può essere a 400 °C.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Ac3, velocità critiche, tabelle di rinvenimento e coefficienti dei bagni sono valori tipici: ogni colata è diversa. Il cuore si raffredda con una legge semplice. Deformazioni, decarburazione e tensioni residue non sono calcolate. Il tempo è accelerato. Non sostituisce l’addestramento in laboratorio.', f: '' }
];
export const FILTRI = [['Acciaio', Object.fromEntries(Object.entries(DATI.acciai).map(([k, a]) => [k, a.nome])), i => i.ac], ['Bagno giusto', { acqua: 'Acqua', olio: 'Olio', aria: 'Aria' }, i => i.bagno]];
