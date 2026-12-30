// DATI E TESTI DELLA MISSIONE «LA CARTA CHE AVVERTE». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, H: 14,                                                                 // campioni al massimo
  cost: { 5: { A2: .577, D4: 2.114, d2: 2.326 }, 3: { A2: 1.023, D4: 2.575, d2: 1.693 } },   // costanti delle carte X̄ e R per campioni da 5 e da 3 pezzi
  cause: { deriva: ['Usura dell’utensile', 'la media si sposta piano'], salto: ['Inserto scheggiato', 'la media salta di colpo'], presa: ['Presa allentata', 'la media sta, i pezzi ballano'] },
  tolLim: .0016, nomi: ['Perno di sterzo', 'Boccola di guida', 'Spina di centraggio', 'Alberino di pompa']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Campioni da 3 pezzi invece di 5: cambiano costanti e limiti'];
export const SCOPO = { breve: 'Scopo: usare una carta di controllo per fermare la macchina al momento giusto, prima degli scarti.', saprai: ['calcolare i limiti di controllo di una carta X̄–R;', 'distinguere limiti di controllo e tolleranza;', 'riconoscere un punto che avverte;', 'collegare la forma della carta alla causa;', 'calcolare la capacità Cpk.'], argomenti: 'Controllo statistico di processo, carte X̄–R, capacità, non conformità, ISO 9001.', prima: 'Tolleranze, media, comparatore.' };
export const TESTI = {
  inizio: ['Ogni ora si misurano 5 pezzi e si segna la media. <b>Fai passare le ore.</b>'],
  scoperta: 'Un punto è uscito dalla riga, ma <b>tutti i pezzi erano ancora buoni</b>. La carta avverte prima: c’è tempo per correggere senza scarti.',
  giudizi: { buono: 'Processo sotto controllo', riprendere: 'Processo da rivedere', scarto: 'Lotto bloccato' },
  esiti: { buono: { t: 'Processo sotto controllo', d: 'Fermo al momento giusto, causa giusta, media tornata al centro.' }, riprendere: { t: 'Processo da rivedere', d: 'Nessuno scarto, ma la carta è stata usata male.' }, scarto: { t: 'Lotto bloccato', d: 'L’avviso è stato ignorato: pezzi da controllare uno per uno.' } },
  cause: { limiti: 'Limiti tracciati male: la carta avverte troppo presto o troppo tardi.', falso: 'Fermo senza motivo: i punti ballavano per caso. Correggere un processo sano lo peggiora.', tardi: 'Avviso ignorato: dopo il punto fuori hai continuato a produrre.', causa: 'Causa sbagliata: la forma dei punti ne indicava un’altra.', corr: 'Correzione sbagliata: alla ripartenza la media non è tornata al centro.' },
  aiuti: {
    inizio: ['Premi e guarda i punti.', 'La riga tratteggiata non è la tolleranza.', 'Principio: il processo parla prima di sbagliare.'],
    leggi: ['Servono media e campo medio del processo sano.', 'I limiti si calcolano dal processo, non dal disegno.', 'Principio: la tolleranza la decide il progetto, i limiti li decide la macchina.'],
    calcola: ['A2, D4 e d2 dipendono da quanti pezzi misuri.', 'Per Cpk conta il lato più vicino al limite.', 'Principio: meno variabilità, più margine.'],
    lavora: ['Un punto dentro le righe non chiede niente.', 'Media fuori o R fuori sono due problemi diversi.', 'Principio: si ferma quando c’è un segnale, e solo allora.'],
    controlla: ['I punti dopo il fermo sono tornati al centro?', 'Hai scritto la causa?', 'Principio: senza causa trovata, il problema torna.']
  }
};
export const SCHEDE = [
  { t: 'Caso e causa', d: 'Due pezzi non sono mai uguali: è il caso, e non si corregge. Un punto fuori dai limiti è quasi sempre una causa: si cerca.', f: '' },
  { t: 'Carta X̄–R', d: 'In alto la media di ogni campione, in basso il campo R, cioè il più grande meno il più piccolo. X̿ è la media delle medie, R̄ il campo medio.', f: 'LCS = X̿ + A2 · R̄   LCI = X̿ − A2 · R̄   LR = D4 · R̄' },
  { t: 'Limiti e tolleranza', d: 'I limiti di controllo riguardano le medie e dicono se il processo è cambiato. La tolleranza riguarda i singoli pezzi e dice se sono buoni. Non vanno mai mescolati sulla stessa carta.', f: '' },
  { t: 'Leggere la forma', d: 'Media che sale piano: usura. Media che salta: inserto rotto, materiale o attrezzo cambiato. Campo che cresce: presa, cuscinetti, vibrazioni.', f: '' },
  { t: 'Capacità', d: 'Dice quanto margine c’è fra il processo e la tolleranza. Sotto 1 si fanno scarti; spesso il cliente chiede almeno 1,33. m è la distanza fra la media e il limite di tolleranza più vicino.', f: 'σ = R̄ / d2   Cpk = m / (3 · σ)' },
  { t: 'Altri segnali', d: 'Anche dentro i limiti: 7 punti di fila dalla stessa parte, oppure 7 che salgono o scendono sempre. Qui basta il punto fuori.', f: '' },
  { t: 'ISO 9001', d: 'Chiede di pianificare, misurare, trattare le non conformità e migliorare. La carta è una prova scritta: data, valore, causa, azione. Chi scrive firma.', f: 'pianifica → fai → controlla → agisci' },
  { t: 'Le norme', d: 'UNI ISO 7870: carte di controllo. UNI EN ISO 9001: sistemi di gestione per la qualità. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Una sola causa per volta. Misure senza errore di strumento. Limiti calcolati da 20 campioni di un processo sano.', f: '' }
];
export const FILTRI = [['Che cosa succede', { deriva: 'Usura', salto: 'Salto', presa: 'Presa allentata' }, i => i.ev]];
