// DATI E TESTI DELLA MISSIONE «IL FOGLIO DI LAVORAZIONE». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3,
  // Due famiglie. A: bonificato fra sgrossatura e finitura. B: cementato e temprato dopo tutte le lavorazioni con utensile
  mat: { '42CrMo4': { tipo: 'A', tratt: 'Bonifica', dur: '30 HRC' }, 'C45': { tipo: 'A', tratt: 'Bonifica', dur: '25 HRC' }, '18CrNiMo7-6': { tipo: 'B', tratt: 'Cementazione e tempra', dur: '60 HRC' }, '16MnCr5': { tipo: 'B', tratt: 'Cementazione e tempra', dur: '59 HRC' } },
  ops: { taglio: ['Taglio della barra', 'segatrice'], centri: ['Intestatura e centri', 'tornio'], sgr: ['Sgrossatura', 'tornio'], fin: ['Finitura', 'tornio'], cava: ['Cava per linguetta', 'fresatrice'], sbav: ['Sbavatura', 'banco'], tratt: ['Trattamento termico', 'forno'], rett: ['Rettifica delle sedi', 'rettificatrice'], contr: ['Controllo finale', 'sala metrologica'] },
  ciclo: { A: ['taglio', 'centri', 'sgr', 'tratt', 'fin', 'cava', 'sbav', 'rett', 'contr'], B: ['taglio', 'centri', 'sgr', 'fin', 'cava', 'sbav', 'tratt', 'rett', 'contr'] },
  prese: { aut: ['Mandrino', 'e contropunta'], punte: ['Fra le punte', 'sui due centri'], prismi: ['Prismi a V', 'e staffe'] }, giuste: { sgr: 'aut', cava: 'prismi', rett: 'punte' },
  mac: { par: ['Tornio parallelo', 'pronto subito, lento'], cnc: ['Tornio CNC', 'preparazione lunga, veloce'] },
  nomi: ['Albero di riduttore', 'Albero di pompa', 'Albero di nastro trasportatore', 'Albero di ventilatore']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Il cliente cambia il lotto: la macchina giusta è l’altra'];
export const SCOPO = { breve: 'Scopo: scrivere il ciclo di un albero, provarlo e scegliere la macchina giusta per il lotto.', saprai: ['mettere le operazioni nell’ordine giusto e dire perché;', 'collocare il trattamento termico nel ciclo;', 'scegliere come bloccare il pezzo in ogni fase;', 'calcolare tempo macchina e tempo per pezzo;', 'trovare il lotto di pareggio fra due macchine.'], argomenti: 'Cicli di lavorazione, foglio di lavorazione, attrezzaggi, tempi e costi, lotto di pareggio.', prima: 'Tornitura, fresatura, rettifica, trattamenti termici.' };
export const TESTI = {
  inizio: ['Qualcuno ha temprato l’albero <b>prima</b> di fresare la cava. Prova ad avviare la fresa.'],
  scoperta: 'Fresa rotta: l’acciaio è a 60 HRC, quasi duro come l’utensile. Le operazioni erano giuste, <b>l’ordine</b> no.',
  giudizi: { buono: 'Ciclo approvato', riprendere: 'Ciclo da rivedere', scarto: 'Pezzo da scartare' },
  esiti: { buono: { t: 'Ciclo approvato', d: 'Il pezzo è buono e il tempo è quello giusto per il lotto.' }, riprendere: { t: 'Ciclo da rivedere', d: 'Il pezzo è buono, ma costa troppo.' }, scarto: { t: 'Pezzo da scartare', d: 'Un’operazione ha rovinato il pezzo.' } },
  cause: {
    taglio: 'Mancava il pezzo: la barra non era ancora tagliata.', centri: 'Senza centri la contropunta non sostiene: il pezzo ha flesso e saltava.', sgross: 'Finitura sul grezzo: truciolo enorme, inserto rotto.', mola: 'Rettifica prima della finitura: troppo materiale per la mola, che si è impastata.', niente: 'Sbavatura fatta prima della cava: le bave dovevano ancora nascere.', cava: 'Cava fresata prima della finitura: la profondità era riferita a un diametro poi cambiato.', duro: 'Acciaio già temprato: l’utensile si è rotto.', cuore: 'Bonifica sulla barra intera: lo strato migliore è finito nei trucioli.', scaglia: 'Bonifica dopo la finitura: superficie ossidata e misure cambiate.', deforma: 'Trattamento dopo la rettifica: il pezzo si è deformato e le sedi non sono più in tolleranza.', bava: 'Bave della cava non tolte in tempo: hanno segnato il pezzo.', segno: 'Fresata la cava su sedi già rettificate: le staffe le hanno segnate.', contr: 'Controllo fatto troppo presto: dopo, il pezzo è cambiato ancora.',
    p_sgr: 'Sgrossatura con la presa sbagliata: lo sforzo è alto e il pezzo si è mosso.', p_cava: 'Cava con la presa sbagliata: il pezzo ha vibrato e girato sotto la fresa.', p_rett: 'Rettifica con la presa sbagliata: le sedi non sono coassiali.', macchina: 'Macchina non adatta a questo lotto: ogni pezzo costa più del necessario.'
  },
  aiuti: {
    inizio: ['Premi e guarda la fresa.', 'La tempra rende l’acciaio durissimo.', 'Principio: ogni operazione deve lasciare possibile la successiva.'],
    leggi: ['Il trattamento decide metà del ciclo.', 'Il lotto decide la macchina.', 'Principio: prima si capisce il pezzo, poi si sceglie come farlo.'],
    calcola: ['La preparazione si divide per tutti i pezzi.', 'Sopra il lotto di pareggio conviene la macchina veloce.', 'Principio: si confronta il totale, non il singolo tempo.'],
    lavora: ['Dal grezzo al preciso.', 'Bonifica: fra sgrossatura e finitura. Tempra dura: dopo le frese, prima della mola.', 'Principio: la rettifica corregge le deformazioni del trattamento.'],
    controlla: ['Il pezzo è finito senza guasti?', 'Il tempo per pezzo è quello calcolato?', 'Principio: un ciclo buono fa il pezzo giusto al costo giusto.']
  }
};
export const SCHEDE = [
  { t: 'Il foglio di lavorazione', d: 'Elenca le operazioni in ordine, con macchina, presa, utensili, parametri e tempi. Chiunque in officina deve poterlo seguire.', f: '' },
  { t: 'L’ordine', d: 'Prima i riferimenti: facce e centri. Poi si toglie tanto, poi si finisce, infine si rettifica. Il controllo chiude.', f: 'grezzo → sgrossato → finito → rettificato' },
  { t: 'Dove va il trattamento', d: 'Bonifica intorno a 30 HRC: si lavora ancora con l’utensile, quindi va fra sgrossatura e finitura. Tempra a 60 HRC: solo la mola lavora, quindi va dopo frese e torni.', f: '' },
  { t: 'Le prese', d: 'Sgrossare chiede forza: mandrino autocentrante e contropunta. La cava vuole il pezzo fermo: prismi e staffe. La rettifica vuole precisione: fra le punte, sugli stessi centri.', f: '' },
  { t: 'Tempo macchina', d: 'Corsa totale divisa per la velocità di avanzamento.', f: 'tm = L · i / (n · f)' },
  { t: 'Lotto di pareggio', d: 'Il CNC chiede più preparazione, ma è più veloce su ogni pezzo. Al pareggio i due totali sono uguali.', f: 'Np = (P2 − P1) / (t1 − t2)' },
  { t: 'Tempo e costo per pezzo', d: 'La preparazione si divide per il lotto, poi si somma il tempo del pezzo.', f: 'Tu = P / N + t   C = Tu · ch' },
  { t: 'Sicurezza', d: 'Ogni operazione ha la sua macchina e i suoi rischi. Prima del ciclo di prova: ripari chiusi, prese controllate, occhiali.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'Il ciclo è quello più comune per questi alberi: in officina se ne usano anche altri, per esempio barre comprate già bonificate o tornitura dura con CBN. Stesso costo orario per le due macchine. I tempi sono tipici e valgono solo per la tornitura.', f: '' }
];
export const FILTRI = [['Trattamento', { A: 'Bonifica', B: 'Cementazione e tempra' }, i => i.Q.tipo], ['Macchina', { par: 'Parallelo', cnc: 'CNC' }, i => i.N < i.Np ? 'par' : 'cnc']];
