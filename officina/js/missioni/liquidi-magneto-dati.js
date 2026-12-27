// DATI E TESTI DELLA MISSIONE «LA CRICCA INVISIBILE». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, consumo: 8, tr: 10, pulito: .94,                                     // ml di penetrante per dm²; minuti minimi di rivelatore; parte di superficie da strofinare
  // PT: tb minuti di penetrazione a 20 °C. MT: H campo tangenziale kA/m. Valori tipici
  mat: { 'Inox 1.4301': { met: 'PT', tb: 20 }, 'Alluminio EN AW-6082': { met: 'PT', tb: 10 }, 'Titanio Ti6Al4V': { met: 'PT', tb: 25 }, '42CrMo4': { met: 'MT', H: 2.5 }, 'C45': { met: 'MT', H: 2.2 }, '18CrNiMo7-6': { met: 'MT', H: 2.8 } },
  livelli: { 1: [2, 4], 2: [4, 6], 3: [8, 8] },                                      // indicazione lineare e tonda massima, mm
  K: 45000, spire: 5, Icampo: [.8, 1.45],                                            // solenoide: N·I = K / (L/D); corrente accettata rispetto a quella calcolata
  nomi: ['Perno di sterzo', 'Albero di pompa', 'Biella', 'Gancio di traino']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Liquidi: officina a 10 °C. Magnetoscopia: niente giogo, si usa un solenoide'];
export const SCOPO = { breve: 'Scopo: far vedere una cricca che a occhio non si vede, e decidere se il pezzo si può usare.', saprai: ['scegliere fra liquidi penetranti e magnetoscopia;', 'eseguire le fasi nell’ordine e nei tempi giusti;', 'calcolare tempi e correnti;', 'distinguere indicazioni lineari e tonde;', 'fissare quando ripetere il controllo.'], argomenti: 'Controlli non distruttivi superficiali, liquidi penetranti, magnetoscopia, accettabilità, propagazione a fatica.', prima: 'Materiali ferromagnetici, circonferenza e superficie del cilindro.' };
export const TESTI = {
  inizio: ['Questo pezzo sembra sano. <b>Strofina</b> via il liquido rosso rimasto sulla superficie.', 'Pulito. Ora spruzza la polvere bianca: succhia il liquido nascosto.'],
  scoperta: 'Una riga rossa: il liquido era entrato in una <b>cricca</b> larga pochi millesimi. Non si vedeva, ma il pezzo poteva rompersi.',
  giudizi: { buono: 'Accettabile', riprendere: 'Controllo da rifare', scarto: 'Non accettabile' },
  esiti: { buono: { t: 'Accettabile', d: 'Le indicazioni sono dentro il livello richiesto.' }, riprendere: { t: 'Controllo da rifare', d: 'Con questa procedura le cricche possono restare nascoste.' }, scarto: { t: 'Non accettabile', d: 'C’è un’indicazione lineare oltre il limite.' } },
  cause: { metodo: 'Metodo non adatto a questo metallo.', sporco: 'Superficie non pulita: lo sporco ha chiuso le cricche.', poco: 'Tempo di penetrazione troppo breve: il liquido non è entrato.', sfondo: 'Liquido in eccesso non tolto: tutto rosso, le cricche si confondono.', presto: 'Letto troppo presto: il rivelatore non aveva ancora finito.', corrente: 'Corrente fuori campo: troppo poca non mostra le cricche, troppa copre tutto di polvere.', bobina: 'Seconda magnetizzazione fuori campo: le cricche di traverso restano nascoste.' },
  aiuti: {
    inizio: ['Strofina tutta la superficie.', 'La polvere bianca lavora come una carta assorbente.', 'Principio: non si vede la cricca, si vede ciò che ne esce.'],
    leggi: ['Il metallo decide il metodo.', 'La magnetoscopia vale solo per materiali che la calamita attira.', 'Principio: ogni controllo trova alcuni difetti e non altri.'],
    calcola: ['La superficie è quella laterale del cilindro.', 'Il campo gira attorno alla corrente.', 'Principio: si ricontrolla prima che la cricca diventi pericolosa.'],
    lavora: ['Pulire, far entrare, togliere l’eccesso, rivelare, aspettare.', 'Con la magnetoscopia servono due direzioni.', 'Principio: una cricca si vede se il campo la attraversa.'],
    controlla: ['Lineare se è lunga più di 3 volte la larghezza.', 'Confronta la più lunga con il limite.', 'Principio: prima la procedura, poi il giudizio.']
  }
};
export const SCHEDE = [
  { t: 'Liquidi penetranti', d: 'Trovano solo difetti aperti in superficie, su quasi tutti i materiali non porosi. Pulizia, penetrante, attesa, rimozione, rivelatore, lettura.', f: 'S = π · D · L / 10000   Vp = S · q' },
  { t: 'Magnetoscopia', d: 'Solo per materiali ferromagnetici. Trova difetti in superficie e appena sotto. La polvere si ammucchia dove il campo esce.', f: 'I = H · π · D' },
  { t: 'Due direzioni', d: 'Una cricca parallela al campo non si vede. Corrente nel pezzo: cricche lunghe. Giogo o solenoide: cricche di traverso.', f: 'I2 = 45000 / (N · L / D)' },
  { t: 'Lineare o tonda', d: 'Lineare: lunghezza più di 3 volte la larghezza. È la più pericolosa, perché di solito è una cricca.', f: 'l / w > 3' },
  { t: 'Freddo e tempi', d: 'Il liquido freddo è più viscoso. Regola di reparto: il tempo raddoppia ogni 10 °C in meno.', f: 'tp = tb · 2^((20 − T) / 10)' },
  { t: 'Quando ricontrollare', d: 'La cricca cresce con le ore di lavoro. Si ricontrolla a un terzo della vita rimasta: ci sono tre occasioni per trovarla.', f: 'tv = (ac − a0) / g   Ti = tv / 3' },
  { t: 'Sicurezza', d: 'Spray infiammabili: aria, niente fiamme, guanti. Corrente alta: chi porta un pacemaker resta lontano. Occhiali.', f: '' },
  { t: 'Le norme', d: 'Liquidi: UNI EN ISO 3452-1, accettabilità 23277. Magnetoscopia: UNI EN ISO 9934-1 e 17638, accettabilità 23278. Personale qualificato UNI EN ISO 9712. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'I minuti di attesa passano in pochi secondi. La superficie è svolta in piano. I limiti sono arrotondati. La regola del freddo è pratica: sotto 10 °C serve una procedura qualificata. La crescita della cricca è costante, mentre nella realtà accelera. Non sostituisce la qualifica dell’operatore.', f: '' }
];
export const FILTRI = [['Metodo', { PT: 'Liquidi penetranti', MT: 'Magnetoscopia' }, i => i.Q.met], ['Esito', { ok: 'Accettabile', no: 'Non accettabile' }, i => i.caso]];
