// DATI E TESTI DELLA MISSIONE «LA PROVETTA JOMINY». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // Valori TIPICI. C carbonio %; ac3 °C; j0 mm dove la durezza è a metà strada; p quanto è ripida la caduta; hb durezza lontano dall'acqua, HRC
  acciai: { C45: { C: .45, ac3: 790, j0: 4.6, p: 2.6, hb: 19 }, '41Cr4': { C: .41, ac3: 800, j0: 15, p: 1.7, hb: 24 }, '42CrMo4': { C: .42, ac3: 800, j0: 27, p: 1.7, hb: 29 }, '34CrNiMo6': { C: .34, ac3: 780, j0: 85, p: 1.8, hb: 33 } },
  dist: [1.5, 3, 5, 7, 9, 11, 13, 15, 20, 25, 30, 35, 40, 45, 50],                      // mm dall'estremità bagnata, UNI EN ISO 642
  T: 50, tolT: 12, min: 30, getto: 65, tolGetto: 10, sec: 5, acqua: 10, spiana: .4, spianaMax: .5,   // °C sopra Ac3; minuti in forno; altezza libera del getto mm; secondi di trasporto; minuti d'acqua; mm di spianatura
  olio: { si: [.36, 3], no: [.42, 2] },                                                 // olio agitato o fermo: Je = a · D − b
  cool: [[1.5, 270], [6, 70], [13, 18], [25, 6], [40, 3]],                              // mm e °C/s a 700 °C
  nomi: ['Albero del riduttore', 'Perno della gru', 'Semiasse', 'Albero della pressa']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Olio fermo, senza agitatore: il cuore si raffredda più piano'];
export const SCOPO = { breve: 'Scopo: fare la prova Jominy e decidere se un acciaio si tempra fino al cuore di un albero.', saprai: ['descrivere la prova Jominy;', 'eseguirla in modo valido;', 'distinguere durezza e temprabilità;', 'leggere una curva Jominy;', 'passare dalla provetta al pezzo vero.'], argomenti: 'Prova Jominy, temprabilità, velocità di raffreddamento, martensite, diametro equivalente, UNI EN ISO 642.', prima: 'Tempra e martensite, curve TTT, durezza Rockwell.' };
export const TESTI = {
  inizio: ['Barretta in <b>C45</b> a 840 °C. L’acqua bagna <b>solo la faccia sotto</b>. Aprila.', 'È fredda. Misura la durezza <b>in basso</b> e <b>in alto</b>.'],
  scoperta: 'Una sola barretta: <b>58 HRC</b> in basso, <b>19 HRC</b> in alto. Ogni punto si è raffreddato a una velocità diversa. È la <b>prova Jominy</b>.',
  giudizi: { buono: 'Acciaio adatto', scarto: 'Acciaio non adatto', riprendere: 'Prova da rifare' },
  esiti: { buono: { t: 'Acciaio adatto', d: 'Al cuore dell’albero la durezza basta.' }, scarto: { t: 'Acciaio non adatto', d: 'La prova è valida: al cuore la durezza non basta.' }, riprendere: { t: 'Prova da rifare', d: 'Da questa provetta non si può giudicare l’acciaio.' } },
  cause: { forno: 'Forno fuori temperatura, o meno di 30 minuti: l’austenite non era quella giusta.', getto: 'Altezza del getto sbagliata: l’acqua non bagnava bene solo la faccia sotto.', lento: 'Più di 5 secondi dal forno all’acqua: la provetta si era già raffreddata in aria.', presto: 'Tolta prima di 10 minuti: la parte alta era ancora calda e non aveva finito.', pelle: 'Spianatura troppo sottile: le impronte cadono sulla pelle senza carbonio.', bruciata: 'Molata senza acqua: il calore ha rinvenuto la superficie e l’ha ammorbidita.', lettura: 'La distanza con metà martensite è letta male sulla curva.' },
  aiuti: {
    inizio: ['Guarda dove il colore se ne va prima.', 'Durezza diversa, acciaio uguale: è cambiata la velocità.', 'Principio: un solo provino contiene tutte le velocità.'],
    leggi: ['Conta la durezza al cuore, non in superficie.', 'Un diametro grande si raffredda piano dentro.', 'Principio: durezza massima e temprabilità sono due cose diverse.'],
    calcola: ['La durezza massima dipende solo dal carbonio.', 'La distanza equivalente si raffredda come il cuore dell’albero.', 'Principio: stessa velocità, stessa durezza.'],
    lavora: ['Prima regola il getto, poi scalda.', 'Dal forno al supporto in meno di 5 secondi.', 'Principio: la prova vale solo se è sempre fatta allo stesso modo.'],
    controlla: ['Prima chiediti se la prova è valida.', 'Poi confronta la durezza alla distanza equivalente.', 'Principio: un acciaio buono per un albero può non bastare per uno più grosso.']
  }
};
export const SCHEDE = [
  { t: 'Che cos’è la prova Jominy', d: 'Una barretta Ø25 lunga 100 mm si scalda e si raffredda bagnando solo un’estremità. Poi si misura la durezza ogni pochi millimetri.', f: '' },
  { t: 'Durezza e temprabilità', d: 'La durezza massima dipende dal carbonio. La temprabilità dice quanto in profondità arriva la tempra, e dipende dagli elementi di lega. Un acciaio può essere durissimo fuori e tenero dentro.', f: 'Hmax = 60 · √C + 20' },
  { t: 'Le misure della norma', d: 'Forno 30 minuti a circa 50 °C sopra Ac3. Foro del getto Ø12,5 mm, a 12,5 mm dalla provetta. Getto libero alto 65 mm. Trasporto entro 5 secondi. Acqua per almeno 10 minuti.', f: '' },
  { t: 'Spianatura', d: 'Due facce piane opposte, profonde 0,4–0,5 mm, molate con molta acqua. Servono ad appoggiare il penetratore e a togliere la pelle senza carbonio.', f: '' },
  { t: 'Le impronte', d: 'A 1,5 – 3 – 5 – 7 – 9 – 11 – 13 – 15 mm, poi ogni 5 mm. Si scrive così: J 45-15, cioè 45 HRC a 15 mm.', f: '' },
  { t: 'Dalla provetta all’albero', d: 'Il cuore di un albero in olio si raffredda come un punto della provetta. Je è la distanza di quel punto, D il diametro in mm.', f: 'Olio agitato: Je = 0,36 · D − 3   Olio fermo: Je = 0,42 · D − 2' },
  { t: 'Metà martensite', d: 'La distanza dove la durezza scende a H50 si usa per confrontare due acciai: più è lontana, più l’acciaio è temprabile.', f: 'H50 = 24 + 48 · C' },
  { t: 'Bande di temprabilità', d: 'Ogni colata è un po’ diversa. Gli acciai con la lettera H, come 42CrMo4+H, sono garantiti dentro due curve, una minima e una massima.', f: '' },
  { t: 'Le norme', d: 'Prova: UNI EN ISO 642. Acciai da bonifica: UNI EN ISO 683. Rockwell: UNI EN ISO 6508-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Sicurezza', d: 'Provetta a 850 °C: pinza lunga, guanti, visiera, percorso libero. Acqua sul pavimento e forno elettrico non vanno d’accordo: si asciuga subito. Alla mola occhiali e schermo.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Le curve sono tipiche e regolari, senza dispersione. Le formule per Je e H50 sono regole approssimate: in reparto si usano i diagrammi del fornitore. I 10 minuti d’acqua passano in pochi secondi. Il getto è disegnato. Non sostituisce il laboratorio.', f: '' }
];
export const FILTRI = [['Acciaio', { C45: 'C45', '41Cr4': '41Cr4', '42CrMo4': '42CrMo4', '34CrNiMo6': '34CrNiMo6' }, i => i.ac], ['Esito', { ok: 'Adatto', no: 'Non adatto' }, i => i.ok ? 'ok' : 'no']];
