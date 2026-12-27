// DATI E TESTI DELLA MISSIONE «L'INSERTO A FINE VITA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, VBmax: .3, VBrotto: .46, VBpezzo: .33,                               // usura limite mm; oltre VBrotto il tagliente si rompe; oltre VBpezzo il pezzo è fuori misura
  materiali: { 'C45': { n: .25, C: [330, 400] }, '42CrMo4 bonificato': { n: .23, C: [250, 310] }, 'Ghisa EN-GJL-250': { n: .27, C: [300, 380] }, 'Inox 1.4301': { n: .21, C: [220, 270] } }, // valori tipici, inserti rivestiti
  durate: [12, 15, 18], pezzi: 12, nomi: ['Boccola', 'Puleggia', 'Mozzo', 'Distanziale']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Consegna urgente: si sceglie la durata che dà la massima produzione'];
export const SCOPO = { breve: 'Scopo: scegliere la velocità e cambiare l’inserto al momento giusto.', saprai: ['riconoscere l’usura sul fianco;', 'misurare VB al microscopio;', 'ricavare n e C dalla legge di Taylor;', 'calcolare velocità e pezzi per tagliente;', 'decidere quando cambiare tagliente.'], argomenti: 'Usura degli utensili, legge di Taylor, durata del tagliente, tempo di taglio, massima produzione.', prima: 'Velocità di taglio, logaritmi e potenze con la calcolatrice.' };
export const TESTI = {
  inizio: ['Un inserto che taglia. Fallo lavorare e guarda il <b>fianco</b>.'],
  scoperta: 'La striscia lucida cresce: è l’<b>usura</b>. Prima piano, poi di colpo. Cambiare presto spreca inserti, tardi rovina i pezzi.',
  giudizi: { buono: 'Lotto buono', riprendere: 'Buono ma costoso', scarto: 'Lotto con scarti' },
  esiti: { buono: { t: 'Lotto buono', d: 'Tutti i pezzi in misura, con pochi taglienti.' }, riprendere: { t: 'Buono ma costoso', d: 'Pezzi giusti, ma troppi taglienti usati: il lotto va ripianificato.' }, scarto: { t: 'Lotto con scarti', d: 'Almeno un pezzo è stato fatto con un tagliente finito.' } },
  cause: { tardi: 'Tagliente cambiato tardi: gli ultimi pezzi sono fuori misura e rugosi.', rotto: 'Il tagliente si è rotto sul pezzo: l’usura era già oltre il limite.', presto: 'Taglienti girati troppo presto: metà della loro vita è finita nel cestino.', veloce: 'Velocità più alta di quella calcolata: i taglienti durano molto meno.' },
  aiuti: {
    inizio: ['Lascia lavorare e guarda la striscia.', 'L’usura non cresce sempre allo stesso modo.', 'Principio: un utensile non finisce all’improvviso, avvisa.'],
    leggi: ['Due prove a velocità diverse, con la stessa usura finale.', 'Più veloce, molto meno durata.', 'Principio: due prove bastano per conoscere la coppia inserto-materiale.'],
    calcola: ['Prima n, dal rapporto fra le due prove, poi C.', 'C è la velocità per un minuto di vita.', 'Principio: un po’ più di velocità costa molta durata.'],
    lavora: ['Porta la linea sul bordo della striscia lucida.', 'Chiediti se il tagliente regge un altro pezzo.', 'Principio: si decide sulla misura, non a occhio.'],
    controlla: ['Conta scarti e taglienti usati.', 'Se nessun pezzo è scarto, guarda il costo.', 'Principio: qualità prima, costo subito dopo.']
  }
};
export const SCHEDE = [
  { t: 'Usura sul fianco', d: 'VB è l’altezza della striscia consumata sotto il tagliente. Per la finitura il limite tipico è 0,3 mm.', f: '' },
  { t: 'Legge di Taylor', d: 'Lega velocità e durata. n dipende dall’utensile: circa 0,1 acciaio rapido, 0,2–0,3 metallo duro.', f: 'Vc · T^n = C' },
  { t: 'Ricavare n e C', d: 'Servono due prove con velocità e durate diverse. T in minuti, Vc in m/min.', f: 'n = log(V1 / V2) / log(T2 / T1)   C = V1 · T1^n' },
  { t: 'Pezzi per tagliente', d: 'Tempo di contatto di un pezzo, poi quante volte sta nella durata. Si arrotonda per difetto.', f: 'tc = π · D · L / (1000 · Vc · f)   z = T / tc' },
  { t: 'Massima produzione', d: 'tu è il tempo per cambiare tagliente. Se il cambio è rapido conviene correre di più.', f: 'T = (1 / n − 1) · tu' },
  { t: 'Altre usure', d: 'Craterizzazione sulla faccia superiore, scheggiature, tagliente di riporto, deformazione per il calore. Ognuna ha una causa diversa.', f: '' },
  { t: 'Sicurezza', d: 'Si gira l’inserto solo a mandrino fermo, con guanti sottili: il tagliente taglia e scotta. Occhiali: un inserto che si rompe lancia schegge.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La durata vera cambia di circa il 10 % da un tagliente all’altro. La curva d’usura è un modello regolare. La norma ISO 3685 descrive le prove vere, molto più lunghe. n e C sono valori tipici. Non sostituisce l’addestramento in officina.', f: '' }
];
export const FILTRI = [['Materiale', Object.fromEntries(Object.keys(DATI.materiali).map(k => [k, k])), i => i.mat]];
