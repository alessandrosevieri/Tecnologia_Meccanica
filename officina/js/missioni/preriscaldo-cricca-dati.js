// DATI E TESTI DELLA MISSIONE «LA CRICCA DEL GIORNO DOPO». Si può correggere senza toccare il resto.
export const DATI = {
  grezziMax: 3, sopra: 140, HV: 350, piu: 50,                                        // °C oltre Tp ammessi; durezza massima della zona termica; aumento con molto idrogeno
  // composizione tipica in % e spessori possibili, mm
  acciai: { 'S355J2': { C: .18, Mn: 1.4, Cr: 0, Mo: 0, V: 0, Ni: 0, Cu: 0, s: [30, 40, 50] }, 'C45': { C: .45, Mn: .65, Cr: 0, Mo: 0, V: 0, Ni: 0, Cu: 0, s: [12, 16, 20, 25] }, '25CrMo4': { C: .25, Mn: .75, Cr: 1.05, Mo: .2, V: 0, Ni: 0, Cu: 0, s: [12, 16, 20, 30] }, '42CrMo4': { C: .42, Mn: .75, Cr: 1.05, Mo: .2, V: 0, Ni: 0, Cu: 0, s: [10, 12, 16, 20] } },
  fiamma: { neutra: [1, 1.18], usa: 1.1 }, acetilene: 100,                           // rapporto ossigeno/acetilene; litri/ora per mm di spessore
  apporto: { tig: ['TIG con bacchetta pulita', 'pochissimo idrogeno', 0], secchi: ['Elettrodi basici essiccati', 'poco idrogeno', 0], umidi: ['Elettrodi basici rimasti aperti', 'umidi', 1], rutili: ['Elettrodi rutili', 'molto idrogeno', 1] },
  dopo: { coperta: ['Coperta isolante', 'lento'], aria: ['Aria e corrente', 'medio'], acqua: ['Acqua', 'rapido'] },
  piastra: [14, 6], calore: 1500, perdita: .02, conduce: 1.5, vel: 7,                // griglia della piastra; parametri di gioco del riscaldo
  nomi: ['Supporto', 'Albero riparato', 'Staffa di sollevamento', 'Piastra di base']
};
export const VARIANTE = ['Vincolo in più', 'Nessuno', 'Ci sono solo elettrodi rutili: più idrogeno, più preriscaldo'];
export const SCOPO = { breve: 'Scopo: saldare un acciaio difficile senza che si crepi il giorno dopo.', saprai: ['calcolare il carbonio equivalente;', 'calcolare la temperatura di preriscaldo;', 'regolare una fiamma neutra;', 'scaldare in modo uniforme;', 'evitare la cricca da idrogeno.'], argomenti: 'Saldabilità, carbonio equivalente, preriscaldo, cricca a freddo, idrogeno, fiamma ossiacetilenica, TIG.', prima: 'Composizione degli acciai, tempra e martensite.' };
export const TESTI = {
  inizio: ['Saldatura appena finita, su un acciaio con molto carbonio. È perfetta. Fai passare <b>il tempo</b>.'],
  scoperta: 'Dopo un giorno si è aperta una <b>cricca</b>, accanto al cordone. Zona dura, idrogeno e tensioni: quando ci sono tutti e tre, il pezzo cede in ritardo.',
  giudizi: { buono: 'Buono', riprendere: 'Controllo da rifare', scarto: 'Da scartare' },
  esiti: { buono: { t: 'Giunto buono', d: 'Dopo 48 ore nessuna cricca, durezza sotto il limite.' }, riprendere: { t: 'Controllo da rifare', d: 'È stato guardato troppo presto: la cricca nasce anche dopo un giorno.' }, scarto: { t: 'Da scartare', d: 'Il giunto è criccato o l’acciaio è rovinato.' } },
  cause: { freddo: 'Preriscaldo sotto la temperatura calcolata: la zona accanto al cordone è diventata martensite.', caldo: 'Troppo caldo: il grano è cresciuto e l’acciaio ha perso tenacità.', idrogeno: 'Troppo idrogeno dal materiale d’apporto: umido o non adatto.', rapido: 'Raffreddato troppo in fretta: tempra e tensioni hanno aperto la cricca.', ossida: 'Fiamma con troppo ossigeno: la superficie si è ossidata e bruciata.', carbura: 'Fiamma con troppo acetilene: ha dato carbonio e nerofumo alla superficie.', presto: 'Guardato subito dopo la saldatura: il giudizio non vale.' },
  aiuti: {
    inizio: ['Fai passare le ore e guarda accanto al cordone.', 'La cricca non nasce nel cordone.', 'Principio: il difetto peggiore è quello che arriva dopo il controllo.'],
    leggi: ['Più carbonio e più lega, più facile che si tempri.', 'Lo spessore porta via calore.', 'Principio: saldare è anche un trattamento termico.'],
    calcola: ['Prima il carbonio equivalente, poi la correzione per lo spessore.', 'Sotto 0,25 il preriscaldo non serve.', 'Principio: scaldare prima fa raffreddare più piano dopo.'],
    lavora: ['Fiamma neutra: dardo nitido, senza alone.', 'Muovi sempre il cannello, anche oltre i bordi.', 'Principio: niente zona dura, niente idrogeno, niente fretta.'],
    controlla: ['Aspetta due giorni prima di guardare.', 'Durezza e cricche si guardano accanto al cordone.', 'Principio: un controllo fatto presto non vale.']
  }
};
export const SCHEDE = [
  { t: 'Carbonio equivalente', d: 'Somma l’effetto degli elementi sulla tempra. Sotto 0,40 si salda bene, oltre 0,60 è difficile.', f: 'CE = C + Mn / 6 + (Cr + Mo + V) / 5 + (Ni + Cu) / 15' },
  { t: 'Formula di Séférian', d: 'Ct dalla composizione, Cp dallo spessore s in mm, poi la temperatura di preriscaldo.', f: 'Ct = C + (Mn + Cr) / 9 + Ni / 18 + Mo / 13   Cp = Ct · (1 + 0,005 · s)   Tp = 350 · √(Cp − 0,25)' },
  { t: 'Cricca a freddo', d: 'Nasce da ore a giorni dopo, sotto 200 °C. Servono insieme: struttura dura, idrogeno, tensioni. Basta togliere uno dei tre.', f: '' },
  { t: 'Fiamma ossiacetilenica', d: 'Neutra: dardo nitido, per l’acciaio. Con troppo acetilene: alone lungo e fuligginoso. Con troppo ossigeno: dardo corto e viola, sibila.', f: 'Qa = 100 · s' },
  { t: 'TIG', d: 'Arco fra elettrodo di tungsteno e pezzo, sotto argon, con bacchetta. Lento, pulito, pochissimo idrogeno.', f: '' },
  { t: 'Gessetti termici', d: 'Segni che fondono a una temperatura precisa. Si mettono vicino al giunto: quando si sciolgono tutti, il pezzo è pronto.', f: '' },
  { t: 'Sicurezza', d: 'Bombole legate e dritte, valvole contro il ritorno di fiamma, niente olio o grasso sull’ossigeno. Occhiali filtranti, guanti. Prima di aprire, controlla le perdite con acqua saponata.', f: '' },
  { t: 'Le norme', d: 'Raccomandazioni per saldare: UNI EN 1011-2. Durezza dei giunti: UNI EN ISO 9015. Controlla l’edizione in vigore.', f: '' },
  { t: 'Che cosa abbiamo semplificato', d: 'La composizione è tipica: quella vera è sul certificato. La cricca nasce sempre se manca una condizione, mentre nella realtà è una probabilità. Il riscaldo dura pochi secondi. La formula è scolastica: le norme usano anche idrogeno e apporto termico. Non sostituisce l’addestramento con il docente.', f: '' }
];
export const FILTRI = [['Acciaio', Object.fromEntries(Object.keys(DATI.acciai).map(k => [k, k])), i => i.ac]];
