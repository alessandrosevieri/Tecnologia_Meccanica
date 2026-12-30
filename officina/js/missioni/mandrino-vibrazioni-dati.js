// DATI E TESTI DELLA MISSIONE «IL MANDRINO CHE AVVISA». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, fmax: 150, tolF: 3, B: 40000, vCor: [4, 7],                             // Hz sullo schermo; errore sul cursore Hz; costo relativo; velocità efficace mm/s: allarme, arresto
  cusc: { 6206: { n: 9, d: 9.5, D: 46, C: 19500 }, 6207: { n: 9, d: 11.1, D: 53.5, C: 25500 }, 6208: { n: 9, d: 12, D: 60, C: 30700 }, 6305: { n: 7, d: 11.5, D: 43.5, C: 22500 }, 6306: { n: 8, d: 12.3, D: 51, C: 28100 } },   // sfere, diametro sfere, diametro primitivo mm, carico dinamico N. Valori arrotondati
  guasti: { squi: 'Squilibrio', dis: 'Disallineamento', est: 'Pista esterna rovinata', int: 'Pista interna rovinata' },
  rimedi: { squi: 'Equilibra il rotore', dis: 'Riallinea il giunto', cusc: 'Cambia il cuscinetto' },
  nomi: ['Mandrino di fresatrice', 'Ventilatore di verniciatura', 'Pompa del refrigerante', 'Motore del trasportatore']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Il fermo programmato è solo ogni due settimane: la vibrazione ci arriva?'];
export const SCOPO = { breve: 'Scopo: capire dalle vibrazioni quale parte si sta rovinando e quando fermare la macchina.', saprai: ['leggere uno spettro di vibrazione;', 'collegare un picco al suo guasto;', 'calcolare le frequenze di un cuscinetto;', 'stimare quanto manca al limite;', 'mettere in sicurezza la macchina prima di aprirla.'], argomenti: 'Manutenzione predittiva, vibrazioni, frequenze dei cuscinetti, durata L10, tendenza, blocco delle energie.', prima: 'Cuscinetti volventi, giri, frequenza.' };
export const TESTI = {
  inizio: ['Stesso rumore, tante cause. <b>Fai girare</b> il mandrino e guarda lo spettro.'],
  scoperta: 'Tre picchi: il primo è a un colpo per giro, gli altri no. Ogni guasto <b>batte a modo suo</b>, e la sua frequenza lo tradisce settimane prima della rottura.',
  giudizi: { buono: 'Intervento riuscito', riprendere: 'Intervento da rivedere', scarto: 'Macchina rotta' },
  esiti: { buono: { t: 'Intervento riuscito', d: 'Parte giusta, momento giusto.' }, riprendere: { t: 'Intervento da rivedere', d: 'Lavoro inutile, o fermo troppo presto.' }, scarto: { t: 'Macchina rotta', d: 'L’intervento è arrivato tardi.' } },
  cause: { posto: 'Sensore messo male: il segnale è debole e la diagnosi non vale.', cursore: 'Hai letto il picco sbagliato: non è quello che cresce.', guasto: 'Diagnosi sbagliata: la parte cambiata era sana e il guasto è rimasto.', rimedio: 'Rimedio non adatto a questo guasto.', rischio: 'Fermo oltre l’allarme: lì la crescita può accelerare. È andata bene, ma per caso.', tardi: 'Fermo troppo tardi: la vibrazione ha superato l’arresto e il guasto è diventato rottura.', presto: 'Fermo troppo presto: settimane di vita buttate e un fermo in più.' },
  aiuti: {
    inizio: ['Tieni premuto e guarda i picchi.', 'Un picco a un giro è diverso da uno a tre giri e mezzo.', 'Principio: la frequenza dice chi, l’altezza dice quanto.'],
    leggi: ['Servono i giri e la sigla del cuscinetto.', 'I giri al minuto vanno divisi per 60.', 'Principio: si confronta sempre con la frequenza di rotazione.'],
    calcola: ['Pista interna: segno più. Pista esterna: segno meno.', 'La tendenza è una retta: valore di oggi più crescita per giorni.', 'Principio: si interviene prima del limite, non dopo.'],
    lavora: ['Sensore sul supporto, vicino al cuscinetto, a vite o magnete.', 'Cerca il picco che non c’era un mese fa.', 'Principio: prima chi, poi quando, poi si apre.'],
    controlla: ['Il picco è sparito?', 'Quanti giorni di vita hai lasciato sul tavolo?', 'Principio: né troppo presto né troppo tardi.']
  }
};
export const SCHEDE = [
  { t: 'Tre modi di fare manutenzione', d: 'A guasto: si aspetta la rottura. Preventiva: si cambia a scadenza. Predittiva: si misura e si cambia quando serve.', f: '' },
  { t: 'Lo spettro', d: 'Lo strumento divide la vibrazione nelle sue frequenze. In orizzontale la frequenza in Hz, in verticale quanto vibra, in mm/s.', f: '1 Hz = 1 colpo al secondo' },
  { t: 'Squilibrio e disallineamento', d: 'Squilibrio: picco a un giro, fr. Disallineamento: picco a due giri, 2 · fr.', f: 'fr = n / 60' },
  { t: 'Cuscinetti', d: 'z sfere, d diametro delle sfere, D diametro primitivo. Una sfera passa sul difetto della pista esterna fe volte al secondo, su quello della pista interna fi volte.', f: 'fe = z/2 · fr · (1 − d/D)   fi = z/2 · fr · (1 + d/D)' },
  { t: 'Durata teorica', d: 'L10 è la durata che il 90 % dei cuscinetti supera. C e P in newton, risultato in ore. Dice quando cominciare a guardare, non quando cambiare.', f: 'L10 = (C / P)³ · 10⁶ / (60 · n)' },
  { t: 'Tendenza e limiti', d: 'Si misura ogni settimana e si prolunga la retta. Allarme: si programma il fermo. Arresto: si ferma subito.', f: 'g = (Va − V0) / c' },
  { t: 'Prima di aprire', d: 'Ferma, stacca l’energia, metti lucchetto e cartello, scarica le energie residue, prova che non riparta. La chiave resta a chi lavora.', f: '' },
  { t: 'Le norme', d: 'UNI ISO 20816: vibrazioni delle macchine e zone di giudizio. ISO 281: durata dei cuscinetti. I limiti dipendono da macchina e fondazione: qui sono un esempio.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Un solo guasto alla volta. La crescita è una retta: dal vero accelera verso la fine. Contatto delle sfere a zero gradi. Limiti e misure tipici.', f: '' }
];
export const FILTRI = [['Guasto', { squi: 'Squilibrio', dis: 'Disallineamento', est: 'Pista esterna', int: 'Pista interna' }, i => i.g]];
