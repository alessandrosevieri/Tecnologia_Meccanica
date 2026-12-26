// DATI E TESTI DELLA MISSIONE «DURO FUORI, TENACE DENTRO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // Valori TIPICI. K: profondità in mm dopo 1 ora (cresce con la radice del tempo). lim: HV che segna la fine dello strato
  trattamenti: {
    cem: { nome: 'Cementazione', sigla: 'CHD', K: { 880: .34, 920: .44, 940: .5, 980: .62 }, T: 920, Tdue: 940, troppo: 980, carico: 'HV1' },
    nit: { nome: 'Nitrurazione', sigla: 'NHD', K: { 500: .055, 520: .068, 540: .08, 590: .11 }, T: 520, Tdue: 540, troppo: 590, carico: 'HV0,5' }
  },
  // sup: durezza in superficie se tutto va bene; cuore HV
  acciai: { '16MnCr5': { tr: 'cem', sup: 740, cuore: 320 }, '20MnCr5': { tr: 'cem', sup: 760, cuore: 360 }, '18CrNiMo7-6': { tr: 'cem', sup: 750, cuore: 400 }, '31CrMoV9': { tr: 'nit', sup: 800, cuore: 320 }, '42CrMo4': { tr: 'nit', sup: 640, cuore: 300 }, '34CrAlNi7': { tr: 'nit', sup: 980, cuore: 310 } },
  limCem: 550, piuNit: 50,                         // CHD a 550 HV; NHD a durezza del cuore + 50 HV
  carbonio: { basso: ['0,6 %', .6], giusto: ['0,8 %', .8], alto: ['1,2 %', 1.2] },
  carichi: { 'HV0,5': 4.903, HV1: 9.807, HV30: 294.2 },
  meno: 60,                                        // HV: minimo richiesto in superficie = sup − meno
  nomi: { cem: ['Ruota dentata', 'Albero a camme', 'Perno del differenziale'], nit: ['Vite di estrusione', 'Albero mandrino', 'Colonna guida'] }
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Forno libero per poche ore: serve una temperatura più alta'];
export const SCOPO = { breve: 'Scopo: indurire solo la superficie e misurare quanto è profondo lo strato.', saprai: ['distinguere cementazione e nitrurazione;', 'calcolare le ore in forno dalla profondità;', 'fare una fila di microimpronte valide;', 'leggere la profondità sulla curva di durezza;', 'giudicare strato, superficie e cuore.'], argomenti: 'Trattamenti termochimici, diffusione, CHD, NHD, microdurezza Vickers, sovrametallo di rettifica.', prima: 'Durezza Vickers, tempra, uso della calcolatrice.' };
export const FASI = [{ k: 'forno', t: 'Trattare in forno, con la provetta', no: 'Prima serve lo strato. La provetta fa lo stesso viaggio del pezzo.' }, { k: 'taglia', t: 'Tagliare e lucidare la provetta', no: 'Lo strato si vede solo in sezione.' }, { k: 'imp', t: 'Fare la fila di impronte', no: 'Le impronte si fanno sulla sezione lucidata.' }, { k: 'curva', t: 'Leggere la profondità sulla curva', no: 'La curva nasce dalle impronte.' }];
export const TESTI = {
  inizio: ['Tre denti uguali. Il primo è <b>temprato tutto</b>: 60 HRC. Dagli una martellata.', 'In pezzi. Il secondo è <b>tenero</b>. Colpisci.', 'Piegato. Il terzo è duro solo nel primo millimetro. Colpisci.'],
  scoperta: 'Regge: la pelle <b>dura</b> resiste all’usura, il cuore <b>tenace</b> assorbe il colpo. Ora tocca a te farla spessa giusta.',
  giudizi: { buono: 'È buono', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Strato buono', d: 'Profondità, superficie e struttura sono dentro la richiesta.' }, riprendere: { t: 'Da riprendere', d: 'O manca profondità e si rimette in forno, o la misura è da rifare.' }, scarto: { t: 'Da scartare', d: 'Lo strato sbagliato non si toglie più.' } },
  rotti: {},
  cause: {
    corto: 'Lo strato è troppo sottile: servono altre ore in forno.', lungo: 'Lo strato è troppo profondo: il dente diventa fragile e il forno ha lavorato per niente.', rete: 'Troppo carbonio nel gas: attorno ai grani c’è una rete di cementite, che scheggia.', tenera: 'Poco carbonio nel gas: la superficie non arriva alla durezza richiesta.', caldo: 'Temperatura troppo alta: grano grosso, o cuore rammollito.',
    grosso: 'Impronte troppo grandi: ognuna copre mezzo strato.', bordo: 'La prima impronta era troppo vicina al bordo: il metallo ha ceduto di lato.', vicine: 'Impronte troppo vicine: ognuna cade nel metallo già deformato dall’altra.', pochi: 'La fila si ferma prima che la durezza scenda sotto il limite.', lettura: 'La linea sulla curva non era all’incrocio con il limite.'
  },
  aiuti: {
    inizio: ['Guarda che cosa succede ai tre denti.', 'Duro vuol dire anche fragile. Tenero vuol dire che si piega.', 'Principio: ogni zona del pezzo fa un lavoro diverso.'],
    leggi: ['CHD e NHD sono profondità in millimetri.', 'La cementazione porta carbonio, la nitrurazione azoto.', 'Principio: lo strato si misura in sezione, non da fuori.'],
    calcola: ['La profondità cresce con la radice del tempo.', 'La rettifica toglie strato: va aggiunto prima.', 'Principio: per il doppio di profondità servono quattro volte le ore.'],
    lavora: ['Prima impronta abbastanza lontana dal bordo, poi passi uguali.', 'Continua finché la durezza è sotto il limite per due volte.', 'Principio: la profondità è dove la curva taglia il limite.'],
    controlla: ['Togli il sovrametallo dalla profondità misurata.', 'Strato sottile si allunga. Strato profondo no.', 'Guarda anche superficie e struttura.']
  }
};
export const SCHEDE = [
  { t: 'Cementazione', d: 'A 900–940 °C il carbonio del gas entra nell’acciaio dolce. Poi si tempra e si rinviene a 180 °C. Si deforma: dopo si rettifica.', f: '' },
  { t: 'Nitrurazione', d: 'A 500–540 °C entra azoto. Niente tempra dopo, quasi nessuna deformazione. Strato più sottile e molte più ore.', f: '' },
  { t: 'Ore in forno', d: 'K è la profondità dopo un’ora a quella temperatura. Pt in mm, t in ore.', f: 't = (Pt / K)²' },
  { t: 'Profondità da ottenere', d: 'Si mira a metà del campo. Il sovrametallo s, per lato, verrà tolto dalla rettifica.', f: 'Pt = Pm + s' },
  { t: 'Fine dello strato', d: 'Cementazione: dove la durezza scende a 550 HV. Nitrurazione: durezza del cuore più 50 HV.', f: 'Hl = Hc + 50' },
  { t: 'Carico delle microimpronte', d: 'HV0,5 per strati fino a circa 0,6 mm. HV1 per strati più profondi. HV30 è troppo grande.', f: 'd = √(0,1891 · F / HV)' },
  { t: 'Distanze', d: 'd è la diagonale. Dal bordo almeno 2,5 volte, fra due impronte almeno 3 volte.', f: 'x1 = 2,5 · d   p = 3 · d' },
  { t: 'Sicurezza', d: 'Il gas di cementazione brucia ed è tossico: prima si lava il forno con azoto, con rilevatore e aspirazione accesi. L’ammoniaca della nitrurazione irrita occhi e polmoni.', f: '' },
  { t: 'Le norme', d: 'Profondità di cementazione UNI EN ISO 18203. Vickers UNI EN ISO 6507-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'K, durezze e limiti sono valori tipici. La curva è un modello regolare. Tempra e rinvenimento dopo la cementazione sono automatici. Lo strato bianco della nitrurazione e l’austenite residua non sono calcolati. La diagonale è letta dallo strumento. Le distanze minime si calcolano una volta sola, con la durezza minima in superficie. Non sostituisce l’addestramento in laboratorio.', f: '' }
];
export const FILTRI = [['Trattamento', { cem: 'Cementazione', nit: 'Nitrurazione' }, i => i.tr], ['Acciaio', Object.fromEntries(Object.keys(DATI.acciai).map(k => [k, k])), i => i.ac]];
