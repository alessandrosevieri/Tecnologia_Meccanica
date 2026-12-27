// DATI E TESTI DELLA MISSIONE «LA LAMIERA CHE SI CREPA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, R: 150, mu: .1, w: 250, C: 5000, tolLam: .05, tolTra: .03, tolStato: 4,   // raggio dei cilindri mm, attrito, larghezza mm, rigidezza della gabbia kN/mm, tolleranze mm, tolleranza sulla deformazione finale %
  // lim: riduzione totale prima della ricottura %, Km: resistenza media alla deformazione N/mm², ep: riduzione massima per passata in filiera %, ric: ricottura °C. Valori tipici
  leghe: { 'Acciaio DC04': { lim: 60, Km: 500, ep: 25, ric: 680 }, 'Rame Cu-ETP': { lim: 70, Km: 320, ep: 30, ric: 500 }, 'Ottone CuZn37': { lim: 55, Km: 480, ep: 22, ric: 550 }, 'Alluminio 1050': { lim: 75, Km: 130, ep: 30, ric: 350 }, 'Acciaio inox 1.4301': { lim: 45, Km: 900, ep: 20, ric: 1050 } },
  stato: 30,                                                                               // con il vincolo: riduzione finale richiesta dopo l'ultima ricottura, % (semiduro)
  nomi: { lam: ['Nastro per cofani', 'Lamiera per scatole', 'Nastro per contatti'], tra: ['Filo per molle', 'Filo per rete', 'Filo per rivetti'] }
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Il prodotto deve essere semiduro: la ricottura va fatta a una misura precisa'];
export const SCOPO = { breve: 'Scopo: assottigliare un metallo a freddo senza creparlo.', saprai: ['calcolare la riduzione percentuale;', 'dividere il lavoro in passate;', 'riconoscere l’incrudimento;', 'decidere quando ricuocere;', 'distinguere laminazione, trafilatura ed estrusione.'], argomenti: 'Deformazione plastica a freddo, laminazione, trafilatura, estrusione, incrudimento, ricottura.', prima: 'Percentuali, radice quadrata, resistenza a trazione.' };
export const TESTI = {
  inizio: ['Una lamiera di acciaio fra due cilindri. <b>Spingila</b> dentro.', 'Più sottile, più lunga e anche più dura. Passala ancora.', 'Ancora una volta.'],
  scoperta: 'I bordi si sono <b>crepati</b>. A freddo il metallo s’incrudisce: diventa duro e perde la voglia di allungarsi. La <b>ricottura</b> gliela restituisce.',
  giudizi: { buono: 'Buona', riprendere: 'Da riprendere', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Prodotto buono', d: 'Misura e stato sono dentro la richiesta, senza cricche.' }, riprendere: { t: 'Da riprendere', d: 'È ancora troppo grosso: serve un’altra passata.' }, scarto: { t: 'Da scartare', d: 'Il metallo tolto o crepato non torna indietro.' } },
  cause: { crepa: 'Troppa riduzione senza ricuocere: il metallo non si allunga più e si apre ai bordi.', sottile: 'Sotto la misura minima: non si può ingrossare.', spesso: 'Sopra la misura massima: manca un’ultima passata.', dura: 'Troppo lavoro dopo l’ultima ricottura: più duro del richiesto.', tenera: 'Troppo poco lavoro dopo l’ultima ricottura: resta tenero.' },
  aiuti: {
    inizio: ['Spingi e guarda la barra dell’incrudimento.', 'Il volume resta uguale: se è più sottile, è più lunga.', 'Principio: deformando a freddo si consuma la duttilità.'],
    leggi: ['Guarda misura di partenza e di arrivo.', 'La riduzione permessa dipende dalla lega.', 'Principio: poco alla volta, e ogni tanto si ricuoce.'],
    calcola: ['La riduzione si calcola sempre sulla misura di partenza.', 'Dopo la ricottura si riparte da zero.', 'Principio: la passata è limitata dalla macchina, il totale dal metallo.'],
    lavora: ['Regola, passa, misura, correggi.', 'La gabbia cede: esce più grosso della luce fra i cilindri.', 'Principio: la duttilità si consuma a ogni passata.'],
    controlla: ['Controlla misura, bordi e stato.', 'Troppo grosso si riprende, troppo sottile no.', 'Principio: lo stato dipende solo dal lavoro fatto dopo l’ultima ricottura.']
  }
};
export const SCHEDE = [
  { t: 'Laminazione', d: 'Due cilindri schiacciano il metallo e lo trascinano. Si ottengono lamiere, nastri, profilati. A caldo per le grandi riduzioni, a freddo per precisione e superficie.', f: 'ε = (h0 − hf) / h0 · 100' },
  { t: 'Trafilatura', d: 'Il filo viene tirato attraverso un foro più piccolo, la filiera. Se la passata è troppo forte il filo si strappa.', f: 'ε = (1 − (df / d0)²) · 100' },
  { t: 'Estrusione', d: 'Una massa calda, spesso alluminio, viene spinta attraverso una matrice sagomata. In un colpo solo si ottengono profili complessi, come quelli delle finestre.', f: 'Rapporto = A0 / Af' },
  { t: 'Imbocco', d: 'I cilindri trascinano la lamiera solo se la passata non è troppo grande. μ è l’attrito, R il raggio.', f: 'Δm = μ² · R' },
  { t: 'Forza di laminazione', d: 'Cresce con larghezza, resistenza del metallo e arco di contatto. Dalla forza massima si ricava la passata.', f: 'F = b · Km · √(R · Δ)' },
  { t: 'Incrudimento e ricottura', d: 'A freddo i grani si allungano: più durezza, meno allungamento. La ricottura ne fa nascere di nuovi e il conto riparte da zero.', f: 'hr = h0 · (1 − εm / 100)' },
  { t: 'Cedimento della gabbia', d: 'Sotto forza la macchina si apre di qualche decimo. La luce va regolata più piccola della misura voluta.', f: '' },
  { t: 'Sicurezza', d: 'I cilindri afferrano dita, guanti e maniche: ripari chiusi, niente guanti vicino all’imbocco, arresto a portata di mano. Il filo che si strappa frusta: schermo chiuso.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Una resistenza media sola per ogni lega, mentre in realtà cresce passata dopo passata. L’allargamento è trascurato. Limiti, attrito e rigidezza sono valori tipici. L’estrusione è solo descritta. Non sostituisce l’addestramento in reparto.', f: '' }
];
export const FILTRI = [['Lavorazione', { lam: 'Laminazione', tra: 'Trafilatura' }, i => i.tipo], ['Lega', Object.fromEntries(Object.keys(DATI.leghe).map(k => [k, k])), i => i.lega]];
