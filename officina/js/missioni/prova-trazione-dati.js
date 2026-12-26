// DATI E TESTI DELLA MISSIONE «IL CERTIFICATO CHE NON TORNA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // Limiti di norma TIPICI: Rp0,2 minimo, Rm da/a (null: nessun massimo), A minimo %, E N/mm². ag: allungamento sotto il carico massimo, in frazione di A
  materiali: {
    C45: { nome: 'C45+QT', norma: 'EN ISO 683-1', Rp: 430, Rm: [650, 800], A: 16, E: 206000, ag: .55 },
    '42CrMo4': { nome: '42CrMo4+QT', norma: 'EN ISO 683-2', Rp: 750, Rm: [1000, 1200], A: 11, E: 206000, ag: .5 },
    '6082': { nome: 'EN AW-6082 T6', norma: 'EN 755-2', Rp: 260, Rm: [310, null], A: 8, E: 70000, ag: .65 },
    '304': { nome: 'X5CrNi18-10', norma: 'EN 10088-3', Rp: 190, Rm: [500, 700], A: 45, E: 200000, ag: .75 }
  },
  celle: [20, 50, 100, 250],          // kN
  diametri: [8, 10, 12],              // mm, provini cilindrici proporzionali: L0 = 5 · d0
  piatti: [[12, 6], [15, 6], [16, 8], [20, 8]], // mm, provini piatti: L0 = 5,65 · √S0
  serraggio: [60, 90],                // % della forza della morsa
  estMax: 3,                          // % di allungamento: oltre, l'estensimetro si rovina
  estStop: 1.5                        // % a cui conviene toglierlo
};
export const VARIANTE = ['Vincolo in più', 'Nessuno: provino tondo', 'Provino piatto: più difficile'];
export const SCOPO = { breve: 'Scopo: controllare con una prova di trazione se una barra è come dice il certificato.', saprai: ['preparare e serrare un provino;', 'scegliere la cella di carico;', 'tracciare la parallela allo 0,2 %;', 'calcolare Rp0,2, Rm, A ed E;', 'decidere se il lotto è conforme.'], argomenti: 'Prova di trazione, diagramma forza-allungamento, certificato di collaudo.', prima: 'Area del cerchio, percentuali, newton e kilonewton.' };
export const TESTI = {
  inizio: ['Il grafico fa un gradino e il provino ha dei graffi. Che cosa succede?', 'Il provino <b>scivolava</b>. Stringi le ganasce.', 'Tira ancora.'],
  scoperta: 'Ora la linea sale dritta: si allunga il provino, non scivola la presa.',
  giudizi: { buono: 'Conforme', scarto: 'Non conforme', riprendere: 'Prova non valida' },
  sbagliato: { buono: 'Lo hai dato per conforme. ', scarto: 'Lo hai dato per non conforme. ', riprendere: 'Hai detto che la prova non vale. ' },
  esiti: { buono: { t: 'Lotto conforme', d: 'La prova vale e tutti i valori rispettano la norma.' }, scarto: { t: 'Lotto non conforme', d: 'La prova vale: almeno un valore è fuori. Il lotto si rimanda al fornitore.' }, riprendere: { t: 'Prova non valida', d: 'Da questa prova non si può giudicare il materiale.' } },
  cause: {
    scivola: 'Il provino è scivolato: le ganasce erano lente.', ganasce: 'Il provino si è rotto dentro le ganasce: erano troppo strette.', fondo: 'La cella di carico era troppo piccola: la prova si è fermata prima della rottura.', noest: 'Senza estensimetro non si vede l’allungamento dello 0,2 %.', l0: 'I riferimenti L0 erano alla distanza sbagliata: A non si può confrontare con la norma.', parallela: 'La parallela non partiva dallo 0,2 % di L0: Rp0,2 è sbagliato.'
  },
  aiuti: {
    inizio: ['Guarda le teste del provino.', 'Un gradino nel grafico vuol dire che qualcosa si è mosso.', 'Principio: si misura l’allungamento del provino, non quello della presa.'],
    leggi: ['La norma dà un minimo per Rp0,2 e per A.', 'Rm può avere un minimo e un massimo.', 'Principio: il certificato è una dichiarazione, la prova è il controllo.'],
    calcola: ['Prima l’area: tutte le tensioni si dividono per S0.', '1 kN = 1000 N. N diviso mm² dà N/mm², cioè MPa.', 'Principio: Rm e Rp0,2 si calcolano sempre sull’area iniziale.'],
    lavora: ['Per la cella stima la forza massima: Rm massimo per area.', 'Lo 0,2 % di 50 mm è 0,1 mm.', 'Principio: la parallela ha la stessa pendenza del tratto dritto.'],
    controlla: ['Confronta ogni valore con il suo limite.', 'Basta un valore fuori per non accettare.', 'Principio: prima si guarda se la prova vale, poi se il materiale va bene.']
  }
};
export const SCHEDE = [
  { t: 'Area iniziale', d: 'Tondo di diametro d0, oppure piatto a per b. In mm².', f: 'S0 = π · d0² / 4' }, { t: 'Lunghezza fra i riferimenti', d: 'Provini proporzionali. Con questa regola A si può confrontare con la norma.', f: 'L0 = 5 · d0   oppure   L0 = 5,65 · √S0' },
  { t: 'Rp0,2', d: 'Tensione che lascia un allungamento permanente dello 0,2 % di L0. Si trova con una parallela al tratto dritto.', f: 'Rp0,2 = Fp / S0' }, { t: 'Rm', d: 'Carico massimo diviso l’area iniziale.', f: 'Rm = Fm / S0' }, { t: 'Allungamento a rottura', d: 'Si riuniscono le due metà e si misura Lu.', f: 'A = (Lu − L0) / L0 · 100' }, { t: 'Modulo elastico', d: 'Solo nel tratto dritto, fra due punti.', f: 'E = ΔF · L0 / (S0 · Δl)' },
  { t: 'Serraggio', d: 'Qui: dal 60 al 90 % della forza della morsa. Meno scivola, di più schiaccia e rompe nelle ganasce.', f: '' }, { t: 'Estensimetro', d: 'Serve nel tratto elastico e poco oltre. Si toglie prima della rottura: qui verso l’1,5 %, al massimo il 3 %.', f: '' }, { t: 'Il certificato 3.1', d: 'Secondo EN 10204 è rilasciato dal produttore con i risultati di prove fatte sulla fornitura.', f: '' },
  { t: 'Sicurezza', d: 'Occhiali e riparo chiuso: alla rottura il provino scatta. Mai le mani fra le traverse.', f: '' }, { t: 'La norma', d: 'Prova di trazione dei metalli: UNI EN ISO 6892-1. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La curva è un modello: elastica, incrudimento, strizione. L’allungamento si misura sempre su L0. La velocità di prova è fissa. I limiti dei materiali sono valori tipici per diametri fra 16 e 40 mm: confrontali con la norma. Il provino è mostrato più grande del vero. Non sostituisce l’addestramento in laboratorio.', f: '' }
];
// Filtri per scegliere i dati di una prova: [etichetta, { valore: nome }, incarico => valore]
export const FILTRI = [['Materiale', Object.fromEntries(Object.entries(DATI.materiali).map(([k, m]) => [k, m.nome])), i => i.mat], ['Esito del materiale', { ok: 'Conforme', no: 'Non conforme' }, i => i.caso === 'ok' ? 'ok' : 'no']];
