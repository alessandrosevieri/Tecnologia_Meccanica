// DATI E TESTI DELLA MISSIONE «IL METALLO CHE GELA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, Tf: 660, c: 1.18, L: 397,                                             // alluminio: fusione °C, calore specifico del liquido kJ/(kg·°C), calore di fusione kJ/kg
  stampi: { ghisa: { nome: 'Conchiglia in ghisa', n0: 240, P: 12 }, sabbia: { nome: 'Forma in sabbia', n0: 30, P: 3 } },   // n0 grani per cm³ senza inoculante; P calore portato via, kW (tipici)
  k: 1200, kd: 3.8,                                                                    // grani per cm³ ogni kg/t di barretta; °C di sottoraffreddamento per ogni mm di grano
  sopra: 60, freddo: 30, caldo: 100,                                                   // °C sopra la fusione: consigliato, minimo, massimo
  agita: 2, svanisce: 10, troppo: 1.45, vecchia: .55, scorta: 1.15,                                  // minuti: l'inoculante agisce dopo 2 e svanisce dopo 10; eccesso; resa di una barretta vecchia; scorta consigliata sul peso
  nomi: ['Coperchio di pompa', 'Mozzo di puleggia', 'Corpo valvola', 'Staffa motore']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Forma in sabbia: raffredda piano, nascono meno grani'];
export const SCOPO = { breve: 'Scopo: ottenere un getto a grano fine e controllarlo dalla curva di raffreddamento.', saprai: ['spiegare come nascono e crescono i grani;', 'riconoscere sottoraffreddamento e sosta;', 'calcolare grani, inoculante e calore;', 'leggere una curva di raffreddamento;', 'decidere se il metallo è pronto da colare.'], argomenti: 'Solidificazione, nuclei, dendriti, sottoraffreddamento, curva di raffreddamento, inoculanti, grandezza del grano.', prima: 'Stati della materia, calore e temperatura, percentuali.' };
export const TESTI = {
  inizio: ['Alluminio liquido. Gela a 660 °C, dicono le tabelle. <b>Raffreddalo.</b>', 'È a <b>651 °C</b> ed è ancora tutto liquido! Continua.'],
  scoperta: 'Il primo grano nasce in ritardo, <b>sotto 660 °C</b>. Poi il metallo si riscalda da solo e resta fermo finché è tutto solido. Pochi inizi, pochi grani, grossi.',
  giudizi: { buono: 'Getto buono', riprendere: 'Da rivedere', scarto: 'Da rifondere' },
  esiti: { buono: { t: 'Getto a grano fine', d: 'Grani piccoli dappertutto, nessun poro.' }, riprendere: { t: 'Getto da rivedere', d: 'Il grano è fine, ma l’inoculante è troppo.' }, scarto: { t: 'Getto da rifondere', d: 'Così il pezzo non regge: si torna al forno.' } },
  cause: { grosso: 'Pochi inizi: i grani sono cresciuti troppo. La curva lo diceva, con un minimo profondo.', presto: 'Colato troppo presto: l’inoculante non si era ancora sparso.', svanito: 'Atteso troppo: l’inoculante è sceso sul fondo e non lavora più.', vecchia: 'La barretta era vecchia e rendeva poco. La curva lo mostrava: serviva un’aggiunta.', caldo: 'Metallo troppo caldo: ha assorbito gas e il getto è pieno di pori.', freddo: 'Metallo troppo freddo: è gelato prima di riempire la forma.', eccesso: 'Troppo inoculante: resta in grumi duri, che rovinano gli utensili.' },
  aiuti: {
    inizio: ['Premi e guarda il termometro.', 'Per cominciare, un grano ha bisogno di un appoggio.', 'Principio: solidificando il metallo restituisce calore.'],
    leggi: ['Cerca quanto possono essere grandi i grani.', 'La forma decide quanto in fretta esce il calore.', 'Principio: più inizi ci sono, più i grani restano piccoli.'],
    calcola: ['In un centimetro ci sono 10 mm: quanti grani stanno su un lato?', 'I chili per tonnellata, per i chili di metallo, danno grammi.', 'Principio: durante la sosta esce solo il calore di fusione.'],
    lavora: ['La barretta lavora fra 2 e 10 minuti.', 'Sulla curva servono due letture: il minimo e la sosta.', 'Principio: più è profondo il minimo, più il grano è grosso.'],
    controlla: ['Confronta i grani con la misura richiesta.', 'I pori vengono dal metallo troppo caldo.', 'Principio: si controlla prima di colare, non dopo.']
  }
};
export const SCHEDE = [
  { t: 'Come nasce un grano', d: 'Alcuni atomi si mettono in fila e formano un nucleo. Attorno, il solido cresce finché incontra i vicini: lì resta un bordo di grano.', f: '' },
  { t: 'Sottoraffreddamento', d: 'Per cominciare, il liquido deve scendere un po’ sotto la temperatura di fusione. Con pochi appoggi scende di più, e i grani vengono grossi.', f: 'ΔT = Ts − Tm' },
  { t: 'La sosta', d: 'Mentre solidifica, un metallo puro resta a temperatura costante: il calore che esce è quello di fusione. Finita la sosta è tutto solido.', f: 't = M · L / P' },
  { t: 'Dendriti', d: 'I grani crescono a rami, come alberi, perché le punte trovano liquido più freddo. Fra i rami restano impurezze e piccoli vuoti.', f: '' },
  { t: 'Grani per centimetro cubo', d: 'Si immaginano grani a cubetto, di lato d in millimetri.', f: 'n = (10 / d)³' },
  { t: 'Inoculante', d: 'Barretta di alluminio con titanio e boro: libera granelli su cui il metallo comincia a gelare. Agisce dopo 2 minuti, dopo 10 si deposita.', f: 'q = (n − n0) / k   m = q · M' },
  { t: 'Quanto pesarne', d: 'Il conto dà il minimo. In reparto se ne pesa circa il 15 % in più. Se la curva dice che non basta, si aggiunge un’altra dose uguale e si riprova.', f: '' },
  { t: 'Zone di un lingotto', d: 'Contro la parete fredda grani piccoli. Poi grani lunghi, colonnari, che seguono il calore. Al centro grani tondi, equiassici. L’inoculante allarga la zona centrale.', f: '' },
  { t: 'Perché il grano fine', d: 'Il getto è più resistente e più tenace, si crepa meno durante il raffreddamento e i vuoti di ritiro sono più piccoli e sparsi.', f: '' },
  { t: 'Analisi termica', d: 'Si riempie una tazzina con una termocoppia e si registra la curva. In fonderia si fa prima di ogni colata importante.', f: 'ΔT max = 3,8 · d' },
  { t: 'Sicurezza', d: 'Barretta e attrezzi asciutti e preriscaldati: una goccia d’acqua nel metallo liquido esplode. Visiera, guanti, grembiule e ghette.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Il metallo è alluminio quasi puro. Resa della barretta, calore dello stampo e legame fra sottoraffreddamento e grano sono valori tipici. I grani sono disegnati su un quadrato di 10 mm. Non sostituisce la fonderia.', f: '' }
];
export const FILTRI = [['Barretta', { nuova: 'Nuova', vecchia: 'Vecchia' }, i => i.vecchia ? 'vecchia' : 'nuova']];
