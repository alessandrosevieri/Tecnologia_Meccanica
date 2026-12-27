// DATI E TESTI DELLA MISSIONE «L'ECO NEL PEZZO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, Lb: 200, sig: 2.5, sb: 25,                                            // mm: lunghezza del blocco, larghezza del fascio, spessore del campione
  mat: { 'Acciaio S355': 5.92, 'Acciaio 42CrMo4': 5.9, 'Alluminio EN AW-6082': 6.32, 'Ghisa sferoidale': 5.6 },   // velocità del suono, mm/µs. Valori tipici
  limiti: [15, 20, 25], fuoco: [1.5, 2, 2.5, 3], Ug: [.3, .4],                         // difetto ammesso mm; macchia focale mm; sfocatura ammessa mm
  tolL: 2, tolP: .03, dist: [.98, 1.6],                                               // errore sulla lunghezza mm e sulla profondità; distanza accettata rispetto alla minima
  nomi: ['Corpo di pressa', 'Traversa di gru', 'Piastra di stampo', 'Forcella di trattore']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Velocità del suono sconosciuta: si ricava da un campione dello stesso materiale'];
export const SCOPO = { breve: 'Scopo: trovare un difetto dentro il pezzo, misurarlo e decidere.', saprai: ['leggere le eco sullo schermo;', 'tarare lo strumento sulla velocità giusta;', 'misurare profondità e lunghezza di un difetto;', 'scegliere la distanza per una radiografia nitida;', 'lavorare in sicurezza con i raggi X.'], argomenti: 'Controlli non distruttivi volumetrici: ultrasuoni, lunghezza d’onda, campo vicino, metodo −6 dB, radiografia.', prima: 'Velocità, spazio e tempo. Lunghezza d’onda e frequenza.' };
export const TESTI = {
  inizio: ['Dentro questo blocco c’è qualcosa. <b>Fai scorrere</b> la sonda e guarda lo schermo.'],
  scoperta: 'Un’eco in più, prima di quella del fondo: il suono ha trovato un <b>vuoto</b>. Più l’eco arriva presto, meno il vuoto è profondo.',
  giudizi: { buono: 'Accettabile', riprendere: 'Controllo da rifare', scarto: 'Non accettabile' },
  esiti: { buono: { t: 'Accettabile', d: 'Il difetto è più corto del limite.' }, riprendere: { t: 'Controllo da rifare', d: 'Una misura non è affidabile.' }, scarto: { t: 'Non accettabile', d: 'Il difetto è più lungo del limite.' } },
  cause: { velocita: 'Velocità del suono sbagliata: le profondità sono tutte sbagliate.', cursore: 'Hai letto l’eco sbagliata: quella non è il difetto.', bordi: 'Bordi segnati male: il bordo è dove l’eco scende a metà.', sfocata: 'Sorgente troppo vicina: la lastra è sfocata e i bordi non si leggono.', posa: 'Sorgente troppo lontana: posa troppo lunga, lastra chiara e illeggibile.', difetto: 'Difetto più lungo del limite.' },
  aiuti: {
    inizio: ['Trascina la sonda, o premi il tasto.', 'La prima eco è la superficie, l’ultima è il fondo.', 'Principio: il suono torna indietro dove il metallo finisce.'],
    leggi: ['Servono spessore, frequenza e limite.', 'Il limite vale per la lunghezza del difetto.', 'Principio: si cerca il difetto più piccolo che conta.'],
    calcola: ['Il suono va e torna: la strada è doppia.', 'Più frequenza, onda più corta, difetti più piccoli.', 'Principio: spazio uguale velocità per tempo.'],
    lavora: ['Prima gel e velocità, poi cerca.', 'Al bordo del difetto passa solo metà del fascio: l’eco si dimezza.', 'Principio: una misura vale quanto la taratura.'],
    controlla: ['Confronta la lunghezza con il limite.', 'La lastra deve dire la stessa cosa.', 'Principio: due metodi d’accordo valgono più di uno.']
  }
};
export const SCHEDE = [
  { t: 'Come funziona', d: 'La sonda manda un impulso e ascolta. Il suono torna dalla superficie, dal difetto e dal fondo. Il ritardo dice la profondità.', f: 'p = v · t / 2' },
  { t: 'Lunghezza d’onda', d: 'Si vedono bene solo i difetti più grandi di circa mezza lunghezza d’onda. Frequenza alta: più dettaglio, meno penetrazione.', f: 'λ = v / f   dmin = λ / 2' },
  { t: 'Campo vicino', d: 'Vicino alla sonda l’eco è irregolare: un difetto più vicino di N non si misura bene.', f: 'N = D² · f / (4 · v)' },
  { t: 'Metodo −6 dB', d: 'Si cerca l’eco massima e si porta all’80 % dello schermo. Al bordo del difetto l’eco è la metà: 40 %. Fra i due bordi c’è la lunghezza.', f: '−6 dB = metà altezza' },
  { t: 'Il gel', d: 'Fra sonda e pezzo l’aria ferma il suono. Uno strato di gel la toglie.', f: '' },
  { t: 'Radiografia', d: 'I raggi X attraversano il pezzo: dove c’è un vuoto ne passano di più e la lastra è più scura. Sorgente lontana: bordi nitidi, ma posa più lunga.', f: 'Fs = d · s / Ug' },
  { t: 'Raggi X: sicurezza', d: 'Cabina chiusa o zona delimitata, dosimetro, personale autorizzato. Tempo breve, distanza grande, schermi. In Italia vale il D.Lgs. 101/2020.', f: '' },
  { t: 'Le norme', d: 'Ultrasuoni: UNI EN ISO 16810, 16811 e, per le saldature, 17640. Radiografia: UNI EN ISO 17636. Personale: UNI EN ISO 9712. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Un solo difetto, piatto e parallelo alla superficie. Il fascio ha larghezza costante. Niente rumore dei grani. Il limite sulla sola lunghezza è un esempio: i criteri veri contano anche altezza e posizione. La sfocatura usa tutto lo spessore, il caso peggiore.', f: '' }
];
export const FILTRI = [['Materiale', { a: 'Acciaio', l: 'Alluminio', g: 'Ghisa' }, i => i.mat[0] === 'G' ? 'g' : i.mat[1] === 'l' ? 'l' : 'a'], ['Esito', { ok: 'Accettabile', no: 'Non accettabile' }, i => i.caso]];
