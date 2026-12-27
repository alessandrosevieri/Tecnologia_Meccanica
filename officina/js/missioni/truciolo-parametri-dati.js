// DATI E TESTI DELLA MISSIONE «IL TRUCIOLO CHE PARLA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, eta: .8, prove: 4,                                                   // rendimento del tornio; tagli di prova ammessi
  // kc: forza specifica N/mm² (media), Vc: velocità consigliata m/min con inserto rivestito
  leghe: { 'C45': { kc: 2100, Vc: 200 }, 'S235JR': { kc: 1900, Vc: 230 }, '42CrMo4 bonificato': { kc: 2400, Vc: 160 }, 'Inox 1.4301': { kc: 2300, Vc: 150 } },
  // finestra in cui il rompitruciolo funziona: avanzamento mm/giro, profondità mm
  inserti: { M: { nome: 'media lavorazione', f: [.15, .45], ap: [1, 4.5] }, F: { nome: 'finitura', f: [.08, .25], ap: [.4, 1.8] } },
  vc: [.55, 1.3], ruvido: 1.03, nomi: ['Albero', 'Perno', 'Rullo', 'Tirante']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Tornio piccolo: la potenza non basta per la profondità prevista'];
export const SCOPO = { breve: 'Scopo: scegliere i parametri di tornitura guardando il truciolo.', saprai: ['leggere la forma del truciolo;', 'ricavare l’avanzamento dalla rugosità;', 'calcolare giri, forza e potenza;', 'usare la finestra del rompitruciolo;', 'riconoscere il tagliente di riporto.'], argomenti: 'Formazione del truciolo, rompitruciolo, forza di taglio, potenza, rugosità, tagliente di riporto.', prima: 'Velocità di taglio, avanzamento, potenza.' };
export const TESTI = {
  inizio: ['Avanzamento piccolissimo: esce un <b>nastro</b> lungo, che si avvolge ovunque. Aumenta l’avanzamento.', ''],
  scoperta: 'Il truciolo più grosso si piega contro l’inserto e si <b>spezza</b>: corto, sicuro, facile da portare via. La sua forma dice se il taglio va bene.',
  giudizi: { buono: 'Buono', riprendere: 'Da ripassare', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Taglio buono', d: 'Truciolo corto, superficie dentro la richiesta, macchina non sforzata.' }, riprendere: { t: 'Da ripassare', d: 'La superficie è troppo ruvida, ma una passata più fine la recupera.' }, scarto: { t: 'Da scartare', d: 'La superficie è strappata o rigata in profondità.' } },
  cause: { nastro: 'Truciolo a nastro: si è avvolto sul pezzo e lo ha rigato.', scheggia: 'Avanzamento o profondità oltre il limite dell’inserto: il tagliente si è scheggiato.', riporto: 'Velocità troppo bassa: il materiale si è incollato al tagliente e ha strappato la superficie.', brucia: 'Velocità troppo alta: il tagliente si è consumato in pochi secondi.', ruvido: 'Avanzamento troppo grande per la rugosità richiesta: restano solchi profondi.' },
  aiuti: {
    inizio: ['Trascina e guarda il truciolo.', 'Più spesso, più fragile.', 'Principio: un truciolo si rompe se si piega abbastanza.'],
    leggi: ['La rugosità dice quanto può essere grande l’avanzamento.', 'Il raggio di punta sta accanto alla rugosità.', 'Principio: ogni limite viene da una richiesta diversa.'],
    calcola: ['Dalla rugosità all’avanzamento, poi forza e potenza.', 'La potenza al motore è più grande di quella di taglio.', 'Principio: la sezione del truciolo decide la forza.'],
    lavora: ['Resta dentro la zona chiara e sotto l’avanzamento calcolato.', 'Fai un taglio di prova e guarda il truciolo.', 'Principio: nastro, più avanzamento. Scintille, meno.'],
    controlla: ['Guarda truciolo, superficie, potenza.', 'Troppo ruvido si ripassa, strappato no.', 'Principio: il truciolo racconta che cosa è successo al tagliente.']
  }
};
export const SCHEDE = [
  { t: 'Forme del truciolo', d: 'Nastro o matassa: pericolosi. Corto, a virgola o a spirale breve: buoni. Blu scuro e compresso: taglio sforzato. Sulla ghisa è sempre a scaglie.', f: '' },
  { t: 'Giri', d: 'D è il diametro da tornire, in mm.', f: 'n = 1000 · Vc / (π · D)' },
  { t: 'Rugosità e avanzamento', d: 'La punta lascia una filettatura sottile. Ra in µm, raggio r in mm.', f: 'Ra = 1000 · f² / (32 · r)   f = √(32 · r · Ra / 1000)' },
  { t: 'Forza di taglio', d: 'kc è la forza per ogni mm² di truciolo.', f: 'Fc = kc · ap · f' },
  { t: 'Potenza', d: 'Fc in N, Vc in m/min, risultato in kW. Il rendimento è circa 0,8.', f: 'P = Fc · Vc / (60000 · η)' },
  { t: 'Tagliente di riporto', d: 'A bassa velocità il materiale si salda sulla punta, cresce e si stacca: strappa la superficie. Si evita con velocità più alta e refrigerante.', f: '' },
  { t: 'Sicurezza', d: 'Il nastro taglia come una lama ed è caldo: mai prenderlo con le mani, neppure a macchina ferma. Gancio, riparo chiuso, occhiali.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La forza specifica è costante: in realtà cala quando il truciolo è più spesso. La rugosità è quella teorica. La finestra dell’inserto è un rettangolo: quella vera è sul catalogo. Valori tipici. Non sostituisce l’addestramento in officina.', f: '' }
];
export const FILTRI = [['Materiale', Object.fromEntries(Object.keys(DATI.leghe).map(k => [k, k])), i => i.mat], ['Inserto', { M: 'Media lavorazione', F: 'Finitura' }, i => i.ins]];
