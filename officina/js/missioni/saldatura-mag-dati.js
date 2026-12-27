// DATI E TESTI DELLA MISSIONE «IL CORDONE PIENO DI PORI». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, eta: .8, dep: .95, gasMin: 8, gasMax: 18, gasOk: 12, fuori: [8, 20], // rendimento dell'arco e di deposito; litri/min per mm di filo; filo che sporge mm
  kOk: [.8, 1.25], corsa: 13,                                                        // velocità relativa accettata; secondi di gioco per un cordone
  // per gola a (mm): filo dw mm, velocità del filo m/min, corrente A, tensione V. Valori tipici
  mat: { 'S235JR': { proc: 'MAG', gas: 'M21', par: { 3: [1, 7, 150, 20], 4: [1.2, 8, 230, 25], 5: [1.2, 9.5, 270, 28] } }, 'S355J2': { proc: 'MAG', gas: 'M21', par: { 3: [1, 7.5, 160, 20.5], 4: [1.2, 8.5, 240, 25.5], 5: [1.2, 10, 280, 28.5] } }, 'Alluminio EN AW-5754': { proc: 'MIG', gas: 'Ar', par: { 3: [1.2, 7, 130, 20], 4: [1.2, 9, 165, 22], 5: [1.2, 11, 200, 24] } } },
  gas: { M21: ['Argon + 18 % CO₂', 'attivo'], Ar: ['Argon', 'inerte'] }, nomi: ['Telaio', 'Mensola', 'Basamento', 'Serbatoio']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Apporto di calore limitato: due passate più veloci'];
export const SCOPO = { breve: 'Scopo: fare un cordone d’angolo sano, della misura giusta.', saprai: ['scegliere gas, filo e parametri;', 'calcolare sezione e velocità di saldatura;', 'calcolare l’apporto termico;', 'muovere la torcia a velocità costante;', 'riconoscere pori, mancata fusione, sfondamento.'], argomenti: 'Saldatura MIG/MAG, gas di protezione, gola, apporto termico, difetti del cordone.', prima: 'Corrente e tensione, area, velocità.' };
export const TESTI = {
  inizio: ['Un cordone senza gas di protezione. <b>Salda</b> e guarda.', 'Pieno di pori: l’aria è entrata nel metallo liquido. Apri il gas e salda di nuovo.'],
  scoperta: 'Il <b>gas</b> copre il bagno e tiene lontana l’aria. Senza, il metallo si riempie di bolle e il cordone non regge.',
  giudizi: { buono: 'Buono', riprendere: 'Da riparare', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Cordone buono', d: 'Gola giusta, nessun poro, fusione completa.' }, riprendere: { t: 'Da riparare', d: 'Si molano via i tratti difettosi e si salda di nuovo.' }, scarto: { t: 'Da scartare', d: 'La lamiera è bucata o rovinata: non si recupera.' } },
  cause: { pori: 'Protezione insufficiente: gas poco, troppo, oppure filo troppo sporgente. L’aria è entrata nel bagno.', gas: 'Gas sbagliato per questo metallo.', sfonda: 'Torcia quasi ferma: il bagno ha bucato la lamiera.', fredda: 'Troppo veloce, o tensione bassa: il cordone è sottile e non ha fuso i bordi.', grosso: 'Troppo lento: cordone grosso, lamiera deformata.', incisa: 'Tensione troppo alta: ha scavato un solco accanto al cordone.' },
  aiuti: {
    inizio: ['Guarda che cosa cambia fra i due cordoni.', 'L’aria è fatta di azoto e ossigeno.', 'Principio: il metallo liquido va protetto finché non è solido.'],
    leggi: ['La gola a è l’altezza del triangolo del cordone.', 'Metallo e gas vanno in coppia.', 'Principio: la misura del cordone viene dal progetto, non dal saldatore.'],
    calcola: ['La sezione di un cordone d’angolo è a².', 'Il filo che entra è uguale al cordone che esce.', 'Principio: più veloce vai, più sottile e più freddo è il cordone.'],
    lavora: ['Regola prima, salda dopo.', 'Tieni l’ago nella zona verde.', 'Principio: velocità costante, cordone uguale.'],
    controlla: ['Guarda superficie, gola e fusione.', 'Pori e cordoni sottili si riparano, i buchi no.', 'Principio: un cordone bello può non essere sano: poi si controlla dentro.']
  }
};
export const SCHEDE = [
  { t: 'MIG e MAG', d: 'Un filo continuo fa da elettrodo e da apporto. MIG: gas inerte, per alluminio. MAG: gas attivo con CO₂, per acciaio.', f: '' },
  { t: 'Gola e lato', d: 'La gola a è l’altezza del triangolo, il lato z è quello che si vede sulla lamiera.', f: 'z = a · √2   A = a²' },
  { t: 'Velocità di saldatura', d: 'dw diametro del filo in mm, vf velocità del filo in m/min, ηd parte di filo che finisce nel cordone.', f: 'v = π · dw² / 4 · vf · 1000 · ηd / A' },
  { t: 'Apporto termico', d: 'V in volt, I in ampere, v in mm/min, risultato in kJ/mm. Troppo calore indebolisce gli acciai resistenti.', f: 'Q = η · V · I · 60 / (1000 · v)' },
  { t: 'Portata del gas', d: 'Circa 12 litri al minuto per ogni mm di filo. Troppo gas fa vortici e aspira aria.', f: 'G = 12 · dw' },
  { t: 'TIG e altri processi', d: 'TIG: elettrodo di tungsteno e bacchetta, lento e pulito. Elettrodo rivestito: adatto all’aperto. Arco sommerso: cordoni lunghi e grossi.', f: '' },
  { t: 'Sicurezza', d: 'Maschera con filtro adatto, guanti, grembiule, niente pelle scoperta. Aspirazione dei fumi. Materiali infiammabili lontani, schermi per chi passa.', f: '' },
  { t: 'Le norme', d: 'Processo MAG: 135, MIG: 131 (UNI EN ISO 4063). Livelli di difetto: UNI EN ISO 5817. Qualifica: UNI EN ISO 15614. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Torcia già inclinata e centrata. Un cordone dura pochi secondi. I parametri per ogni gola sono tipici. Il cordone è un triangolo perfetto. Non sostituisce l’addestramento con il docente né la qualifica del saldatore.', f: '' }
];
export const FILTRI = [['Materiale', Object.fromEntries(Object.keys(DATI.mat).map(k => [k, k])), i => i.mat], ['Gola', { 3: 'a3', 4: 'a4', 5: 'a5' }, i => String(i.a)]];
