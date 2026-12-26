// DATI E TESTI DELLA MISSIONE «IL COMPARATORE BUGIARDO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  diametri: [16, 20, 25, 30, 35, 40],
  // Scostamenti ISO 286 in micrometri: fino a Ø, [es, ei]
  classi: { h6: [[18, 0, -11], [30, 0, -13], [50, 0, -16]], g6: [[18, -6, -17], [30, -7, -20], [50, -9, -25]], k6: [[18, 12, 1], [30, 15, 2], [50, 18, 2]], f7: [[30, -20, -41], [50, -25, -50]] },
  cil: { 11: 2, 13: 3, 16: 3, 21: 5, 25: 6 },      // cilindricità ammessa in µm, secondo l'ampiezza della tolleranza
  alfa: .0115,                                     // acciaio: µm per ogni mm e ogni grado
  polvere: 5, aria: 3,                             // µm in più per ogni blocchetto sporco e per ogni giunto non accostato
  comparatori: { grande: { nome: '0,01 mm', r: 10 }, fine: { nome: '0,001 mm', r: 1 } },
  preMin: .2, preMax: .5, preLim: 1,               // precarico consigliato e corsa massima, mm
  slitta: 2,                                       // µm persi a ogni lettura se la vite non è stretta
  corsa: 4,                                        // mm da una parte e dall'altra del punto più alto
  L: 80, sezioni: ['A', 'B', 'C'],
  nomi: ['Perno di centraggio', 'Rullo di guida', 'Spina di riferimento', 'Perno della ruota']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Non si può aspettare: il perno è caldo e va corretto con il conto'];
export const SCOPO = { breve: 'Scopo: controllare un perno al micrometro con blocchetti e comparatore.', saprai: ['comporre una pila di blocchetti;', 'azzerare il comparatore con il precarico giusto;', 'cercare il punto di inversione;', 'correggere l’effetto della temperatura;', 'giudicare diametro e cilindricità.'], argomenti: 'Blocchetti di riscontro, comparatore, tolleranze ISO, cilindricità, dilatazione, errori di misura.', prima: 'Tolleranze, millesimi di millimetro, uso della calcolatrice.' };
export const TESTI = {
  inizio: ['Il comparatore è già azzerato sul blocchetto. Passa il perno sotto la punta e guarda il massimo.', 'Massimo <b>0</b>: il perno sembra perfetto. Il cliente dice che balla. Rimetti il blocchetto campione.', 'Segna ancora <b>0</b>. Il comparatore non sbaglia… Pulisci il blocchetto.'],
  scoperta: 'Sotto c’era polvere: <b>20 µm</b>. Lo zero era falso, e il perno è 20 µm più piccolo. Il comparatore dice solo <b>differenze</b>.',
  giudizi: { buono: 'Conforme', scarto: 'Non conforme', riprendere: 'Misura da rifare' },
  sbagliato: { buono: 'Lo hai accettato, ma non andava bene. ', scarto: 'Lo hai respinto, ma non era il caso. ', riprendere: 'Volevi rifare la misura, ma era valida. ' },
  esiti: { buono: { t: 'Perno conforme', d: 'Diametro e cilindricità sono dentro il disegno.' }, scarto: { t: 'Perno non conforme', d: 'La misura è valida e almeno un valore è fuori.' }, riprendere: { t: 'Misura da rifare', d: 'Da questa misura non si può giudicare il perno.' } },
  cause: {
    pila: 'La pila di blocchetti non era alta quanto dovevi: tutte le letture sono spostate.', sporco: 'I blocchetti erano sporchi: la pila era più alta del vero.', aria: 'I blocchetti non erano accostati: fra uno e l’altro restava aria.', grosso: 'Il comparatore da 0,01 non vede i millesimi: qui la tolleranza è troppo piccola.', precarico: 'Il precarico era sbagliato: la punta non lavorava nella parte buona della corsa.', vite: 'La vite del braccio non era stretta: lo zero si è spostato durante la misura.', caldo: 'Il perno era ancora caldo: era più grosso del vero.', punto: 'Una lettura non era sul punto più alto: il diametro sembrava più piccolo.'
  },
  aiuti: {
    inizio: ['Guarda che cosa segna il comparatore sul blocchetto.', 'Se il campione è sbagliato, è sbagliato tutto il resto.', 'Principio: il comparatore confronta, non misura.'],
    leggi: ['Il diametro ha due numeri piccoli accanto.', 'La cilindricità è il cerchio fra due linee inclinate.', 'Principio: le quote valgono a 20 °C.'],
    calcola: ['1 µm è un millesimo di millimetro.', 'I limiti di lettura partono dalla pila, non dalla quota.', 'Principio: lettura = pezzo meno campione.'],
    lavora: ['Pila pulita e accostata, precarico, vite, zero. Poi il perno.', 'Il punto giusto è dove la lancetta torna indietro.', 'Principio: alla fine si ricontrolla sempre lo zero.'],
    controlla: ['Confronta ogni lettura con i due limiti.', 'Per la cilindricità: metà fra lettura più grande e più piccola.', 'Principio: prima la validità, poi il giudizio.']
  }
};
export const SCHEDE = [
  { t: 'Comporre la pila', d: 'Meno blocchetti possibile. Si parte dal più piccolo, che toglie l’ultima cifra, e si finisce con il più grande.', f: '' },
  { t: 'Accostare', d: 'Puliti e fatti scorrere uno sull’altro, i blocchetti restano uniti. Si toccano il meno possibile: il calore della mano li allunga.', f: '' },
  { t: 'Altezza della pila', d: 'Il più vicino possibile a metà tolleranza, arrotondata al centesimo.', f: 'H = D + (es + ei) / 2' },
  { t: 'Limiti di lettura', d: 'Con lo zero sulla pila, il comparatore segna la differenza fra perno e pila.', f: 'ls = Dx − H   li = Dn − H' },
  { t: 'Scelta del comparatore', d: 'La divisione deve essere al massimo un decimo della tolleranza.', f: 'u = IT / 10' },
  { t: 'Precarico', d: 'Prima di azzerare la punta deve già essere entrata di 0,2–0,5 mm. Così può muoversi in su e in giù.', f: '' },
  { t: 'Punto di inversione', d: 'Il perno passa sotto la punta: la lancetta sale, si ferma, torna indietro. Vale il valore più alto.', f: '' },
  { t: 'Temperatura', d: 'Per l’acciaio α = 0,0115 µm per ogni mm e ogni °C. Le quote valgono a 20 °C.', f: 'ΔL = α · D · (T − 20)' },
  { t: 'Cilindricità', d: 'Stima con tre sezioni: metà della differenza fra il diametro più grande e il più piccolo. La prova completa chiede uno strumento apposito.', f: 'c = (max − min) / 2' },
  { t: 'Sicurezza', d: 'L’alcol per pulire è infiammabile: poco, sul panno, lontano da fiamme. I blocchetti pesano e scivolano: si lavora sul piano, non per aria.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Polvere e aria hanno un effetto fisso, uguale per ogni blocchetto. Il calore delle mani non è calcolato. La punta è piana e il braccio non flette. La cilindricità è stimata con tre diametri. Lo spostamento del perno è mostrato più grande del vero. Non sostituisce l’addestramento in laboratorio.', f: '' }
];
export const FILTRI = [['Tolleranza', { h6: 'h6', g6: 'g6', k6: 'k6', f7: 'f7' }, i => i.cl], ['Esito del perno', { ok: 'Conforme', no: 'Non conforme' }, i => i.caso === 'ok' ? 'ok' : 'no']];
