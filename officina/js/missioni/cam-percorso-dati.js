// DATI E TESTI DELLA MISSIONE «DAL MODELLO AL PERCORSO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, W: 120, H: 70, dW: 5, dH: 4,                                  // piastra nominale mm; quanto è più grande il grezzo vero
  D: [6, 8, 10, 12, 16], z: 2, h: [.005, .008, .01, .015, .02],              // frese sferiche mm; taglienti; cresta ammessa mm
  mat: { 'Acciaio C45': [120, .05], '1.2311 bonificato': [100, .04], 'Alluminio EN AW-7075': [200, .08] },   // Vc m/min e fz mm/dente per metallo duro. Valori tipici
  tol: { h: 1.12, n: [.6, 1.25], fz: [.5, 1.4], ae: .5, posto: .3 },
  nomi: ['Stampo per maniglia', 'Impronta di guscio', 'Matrice di coperchio', 'Stampo per pulsante']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Macchina con pochi giri e tempo massimo: serve la fresa più grande che entra'];
export const SCOPO = { breve: 'Scopo: bloccare lo schizzo con le quote giuste e scegliere il percorso della fresa sferica.', saprai: ['contare i gradi di libertà di uno schizzo;', 'quotare dai riferimenti del disegno;', 'scegliere la fresa dal raggio di raccordo;', 'calcolare il passo laterale dalla cresta ammessa;', 'stimare il tempo di finitura.'], argomenti: 'CAD parametrico, vincoli e quote, CAM, finitura 3D, cresta residua, tempo di percorso.', prima: 'Quotatura, fresatura, parametri di taglio.' };
export const TESTI = {
  inizio: ['Lo schizzo della tasca sembra finito. <b>Trascinala.</b>'],
  scoperta: 'Si sposta e si deforma: non aveva <b>nessuna quota</b>. Un disegno che sembra giusto può valere niente, se il modello non sa dove stare.',
  giudizi: { buono: 'Stampo approvato', riprendere: 'Da riprendere', scarto: 'Stampo da scartare' },
  esiti: { buono: { t: 'Stampo approvato', d: 'Tasca al suo posto, superficie nei limiti.' }, riprendere: { t: 'Da riprendere', d: 'C’è ancora materiale da togliere, o il ciclo è troppo lento.' }, scarto: { t: 'Stampo da scartare', d: 'Tasca fuori posto, o fresa rotta.' } },
  cause: { libero: 'Schizzo ancora libero: la tasca non era ferma e si è spostata.', riferimento: 'Quotata dalla faccia sbagliata: il grezzo era un po’ più grande e la tasca si è spostata.', raccordo: 'Fresa più grande del raccordo: negli angoli è rimasto materiale.', cresta: 'Passo laterale troppo largo: le creste superano il limite.', brucia: 'Troppi giri: il tagliente si è bruciato.', rompe: 'Avanzamento troppo alto: la fresa si è rotta.', lento: 'Passo, giri o avanzamento molto più bassi del necessario: ore perse.', tempo: 'Superficie buona, ma il tempo massimo è superato.' },
  aiuti: {
    inizio: ['Trascina la tasca, o premi il tasto.', 'Uno schizzo senza quote è solo un disegno.', 'Principio: il modello deve sapere perché è fatto così.'],
    leggi: ['Guarda da quali facce partono le quote.', 'Il raccordo decide la fresa.', 'Principio: si quota da dove si misura.'],
    calcola: ['Il passo viene dalla cresta e dal raggio della fresa.', 'Più passate, più tempo.', 'Principio: superficie più liscia, tempo più lungo.'],
    lavora: ['Due quote in orizzontale e due in verticale.', 'Fresa grande quanto il raccordo, non di più.', 'Principio: prima il modello fermo, poi il percorso.'],
    controlla: ['Guarda posizione, raccordi e creste.', 'Il tempo rientra nel limite?', 'Principio: un errore nel modello arriva fino al pezzo.']
  }
};
export const SCHEDE = [
  { t: 'Gradi di libertà', d: 'Un rettangolo con i lati già orizzontali e verticali ha 4 gradi di libertà: due di posizione e due di misura. Ogni quota ne toglie uno. A zero lo schizzo è fermo.', f: '4 − numero di quote' },
  { t: 'Da dove si quota', d: 'Si parte dalle facce di riferimento A e B del disegno, le stesse su cui si appoggia il pezzo in macchina. Se il grezzo è più lungo, la tasca resta al suo posto.', f: '' },
  { t: 'Una quota di troppo', d: 'Tre quote sulla stessa direzione si contraddicono appena una cambia. Il CAD le rifiuta.', f: '' },
  { t: 'Fresa e raccordo', d: 'Una fresa sferica copia raccordi di raggio uguale o più grande del suo. Più grande è la fresa, più largo può essere il passo.', f: 'R ≤ rc' },
  { t: 'Cresta residua', d: 'Fra due passate resta una cresta alta h. Dipende dal passo laterale ae e dal raggio R.', f: 'ae = 2 · √(h · (2 · R − h))' },
  { t: 'Tempo di finitura', d: 'Numero di passate per la lunghezza, diviso l’avanzamento.', f: 'np = B / ae   t = np · L / vf' },
  { t: 'Dal CAM alla macchina', d: 'Il CAM calcola il percorso, il post-processor lo scrive nel linguaggio di quel controllo. Prima di tagliare si guarda la simulazione.', f: 'CAD → CAM → post-processor → CNC' },
  { t: 'Sicurezza', d: 'Il percorso simulato non vede tutto: morsa, portautensile, sporgenza. Prima prova a vuoto, porta chiusa.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Passate parallele su fondo quasi piano, giri calcolati sul diametro nominale: una fresa sferica al centro taglia più piano. Niente tempi di aggancio e di rientro.' }, { t: 'Quando la macchina ha pochi giri', d: 'Se il mandrino non arriva ai giri calcolati, tutte le frese avanzano uguale. Allora vince la più grande, perché può fare passi più larghi.', f: '' }
];
export const FILTRI = [['Riferimento orizzontale', { s: 'Faccia sinistra', d: 'Faccia destra' }, i => i.rx], ['Fresa', { 6: 'Ø6', 8: 'Ø8', 10: 'Ø10', 12: 'Ø12', 16: 'Ø16' }, i => String(i.D)]];
