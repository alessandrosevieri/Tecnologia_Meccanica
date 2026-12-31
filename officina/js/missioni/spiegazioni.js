// SPIEGAZIONI: si leggono solo se richieste dal menu, e nel ripasso finale. Si possono correggere senza toccare il resto.
export const LIVELLO = {
  osservazione: 'Segui il comando che lampeggia e guarda che cosa cambia. Niente calcoli.', guidato: 'Leggi il disegno, scegli formula e dati, fai i conti. Poi lavora con i tuoi numeri.', libero: 'Hai solo il disegno e le tabelle. Decidi tu conti, attrezzaggio e passate.', verifica: 'La guida è spenta e ogni errore conta. Leggi, calcola, lavora, controlla, poi consegna.'
};
export const COMANDI = 'I pulsanti con ▶ si premono una volta: vanno da soli. Premi di nuovo per fermarli. L’utensile si può anche trascinare. Con «Torna indietro» cambi una scelta.';
export const SEGNALA = 'Se qualcosa è sbagliato o si blocca, premi «Segnala» in basso. Non perdi punti.';
export const MISSIONI = {
  'provetta-jominy': {
    vedi: 'Un forno, un getto d’acqua che sale e una barretta rovente appesa sopra.', capire: 'Perché due acciai ugualmente duri in superficie sono diversissimi dentro.', serve: 'Prima di scegliere l’acciaio di un albero si guarda la sua curva Jominy: dice se il cuore si tempra.',
    passi: [
      ['Leggere acciaio, diametro e durezza al cuore.', 'Conta il cuore, dove il raffreddamento è più lento.', 'Un acciaio duro fuori può essere tenero dentro.'],
      ['Calcolare forno, durezze e distanza equivalente.', 'Un punto della provetta si raffredda come il cuore dell’albero.', 'La durezza massima dipende solo dal carbonio.', 1],
      ['Regolare il getto, scaldare, portare la provetta.', 'La prova vale solo se è sempre uguale: 65 mm, 30 minuti, 5 secondi, 10 minuti.', 'Se tardi, la provetta comincia a trasformarsi in aria.'],
      ['Spianare e fare le impronte.', 'Si toglie la pelle senza carbonio e si appoggia bene il penetratore.', 'Molare a secco rinviene la superficie.'],
      ['Leggere la curva e decidere.', 'Alla distanza equivalente si legge la durezza al cuore dell’albero.', 'Lo stesso acciaio può bastare per un albero sottile e non per uno grosso.']
    ]
  },
  'curve-naso': {
    vedi: 'Un grafico con due curve a forma di naso e un pezzo da raffreddare.', capire: 'Come lo stesso acciaio diventa perlite, bainite o martensite.', serve: 'Molle, fili, lame e punzoni nascono dallo stesso acciaio, raffreddato in modi diversi.',
    passi: [
      ['Leggere struttura, durezza e spessore.', 'Ogni struttura ha la sua zona sul grafico.', 'Un pezzo spesso si raffredda più piano.'],
      ['Calcolare temperatura e tempi.', 'Per evitare la perlite bisogna passare a 550 °C prima che cominci.', 'ln è il logaritmo naturale, non log.', 1],
      ['Scegliere il bagno.', 'Acqua e olio portano a freddo. Il sale fuso tiene il pezzo fermo a una temperatura scelta.', 'Acqua e sale fuso insieme schizzano.'],
      ['Aspettare la fine.', 'La curva tratteggiata dice quando non cambia più niente.', 'Se esci prima, il resto diventa martensite.'],
      ['Controllare durezza e struttura.', 'La piega scopre la martensite nascosta.', 'Gli elementi di lega spostano le curve e danno più tempo.']
    ]
  },
  'ghisa-acciaio': {
    vedi: 'Un convertitore, il diagramma ferro-carbonio intero e il microscopio.', capire: 'Come dallo stesso ferro liquido nascono acciai e ghise molto diversi.', serve: 'Un basamento, una lima e un albero sono ferro e carbonio: cambia quanto, e come si raffredda.',
    passi: [
      ['Leggere carbonio e materiale.', 'Sotto 2,11 % è acciaio, sopra è ghisa.', 'Bianca o grigia non dipende solo dal carbonio.'],
      ['Calcolare soffio, colata e struttura.', 'I chili di carbonio dicono quanto ossigeno serve.', 'Il liquidus sale mentre il carbonio scende.', 1],
      ['Soffiare e correggere la temperatura.', 'Il carbonio bruciando scalda il metallo. Il minerale freddo lo riporta giù.', 'Se il carbonio scende troppo non torna indietro.'],
      ['Colare e scendere lungo il diagramma.', 'A ogni linea nasce qualcosa: grani, ferrite o cementite, infine perlite.', 'Per la grafite servono silicio e tempo.'],
      ['Confrontare con le foto campione.', 'La leva dice quanto grano scuro, rete o grafite aspettarsi.', 'In laboratorio si fa con foto campione normalizzate.']
    ]
  },
  'due-metalli': {
    vedi: 'Un crogiolo con stagno e bismuto, una curva e un diagramma da riempire.', capire: 'Come si costruisce un diagramma di stato, e perché una lega fonde prima dei suoi metalli.', serve: 'Saldature, tappi di sicurezza, ghise e leghe da fonderia si scelgono così. Il diagramma ferro-carbonio si legge allo stesso modo.',
    passi: [
      ['Leggere temperatura, lato e massa.', 'La stessa temperatura si trova in due leghe, una per lato dell’eutettico.', 'Conta anche quale metallo è più abbondante.'],
      ['Calcolare bismuto, eutettico e pendenza.', 'Il liquidus è una retta: basta una proporzione.', 'Nella leva la parte cercata sta dal lato opposto.', 1],
      ['Costruire il diagramma.', 'Ogni ginocchio è un punto del liquidus. Le soste stanno tutte alla stessa altezza.', 'Bastano due leghe e i due metalli puri.'],
      ['Pesare, fondere, raffreddare piano.', 'In fretta il ginocchio arriva in ritardo e si legge troppo in basso.', 'Un lingotto impuro sposta la temperatura.'],
      ['Leggere e correggere.', 'I gradi di differenza, divisi per la pendenza, dicono quanto bismuto manca.', 'Dopo ogni aggiunta si riprova.']
    ]
  },
  'metallo-gela': {
    vedi: 'Un crogiolo di alluminio, una tazzina con il termometro e una curva.', capire: 'Come nascono i grani, e perché a volte sono pochi e grossi.', serve: 'Il grano fine rende il getto più resistente e meno fragile. In fonderia si controlla prima di ogni colata.',
    passi: [
      ['Leggere grano, metallo e forma.', 'La forma decide quanto in fretta esce il calore.', 'Grano piccolo vuol dire tanti inizi.'],
      ['Calcolare grani, dose e tempi.', 'Ogni kg per tonnellata di barretta dà un numero di grani.', 'Kg per tonnellata, per kg di metallo, dà grammi.', 1],
      ['Scaldare e mettere la barretta.', 'Il titanio e il boro danno al metallo un appoggio per cominciare.', 'Barretta umida e metallo liquido insieme esplodono.'],
      ['Far gelare una tazzina e leggere la curva.', 'Più la curva scende sotto la sosta, meno grani sono nati.', 'La termocoppia può sbagliare: conta la differenza fra due letture.'],
      ['Decidere se colare.', 'Se il minimo è profondo si aggiunge barretta e si riprova.', 'Troppo inoculante lascia grumi duri.']
    ]
  },
  'carta-spc': {
    vedi: 'Una fila di punti tranquilli, e uno che scappa.', capire: 'Perché la carta avverte prima che nascano gli scarti.', serve: 'Nelle aziende certificate ogni lotto importante viaggia con la sua carta.',
    passi: [
      ['Leggere media, campo e numero di pezzi.', 'I limiti nascono dal processo, non dal disegno.', 'Tolleranza e limiti di controllo sono due cose diverse.'],
      ['Calcolare limiti e capacità.', 'A2 serve per le medie, D4 per i campi, d2 per la dispersione.', 'Le costanti cambiano se misuri 3 pezzi invece di 5.', 1],
      ['Tracciare le righe.', 'Troppo larghe avvertono tardi, troppo strette danno falsi allarmi.', 'Si usano almeno tre decimali.'],
      ['Seguire le ore e fermarsi al segnale.', 'Dentro le righe si lascia lavorare la macchina.', 'Correggere quando non serve aumenta la dispersione.'],
      ['Trovare la causa e correggere.', 'Sale piano, salta o balla: tre forme, tre cause.', 'Si scrive che cosa si è fatto: lo chiede anche la ISO 9001.']
    ]
  },
  'mandrino-vibrazioni': {
    vedi: 'Uno schermo con tre picchi, e uno solo che cresce.', capire: 'Come la frequenza di un colpo dice quale parte si rovina.', serve: 'Una macchina ferma all’improvviso costa molto più di un cuscinetto.',
    passi: [
      ['Leggere giri, cuscinetto e limiti.', 'Tutte le frequenze partono dai giri.', 'I limiti sono due: allarme e arresto.'],
      ['Calcolare le frequenze e i giorni.', 'La pista interna incontra le sfere più spesso di quella esterna.', 'La tendenza parte dal valore di oggi, non da zero.', 1],
      ['Mettere il sensore e trovare il picco.', 'Vicino al cuscinetto, su una parte rigida.', 'Conta il picco nuovo, non quello più a sinistra.'],
      ['Dare un nome e scegliere il giorno.', 'L’ultimo fermo prima dell’allarme usa tutta la vita buona.', 'Dopo l’allarme si rischia la rottura.'],
      ['Mettere in sicurezza e intervenire.', 'Energia staccata, lucchetto, cartello.', 'Si apre solo una macchina che non può ripartire.']
    ]
  },
  'linea-lean': {
    vedi: 'Quattro stazioni che lavorano e una fila che cresce.', capire: 'Perché accelerare la stazione sbagliata non serve a niente.', serve: 'Ogni reparto, anche piccolo, ha una stazione che decide per tutte.',
    passi: [
      ['Leggere pezzi, turno e tempi.', 'Il ritmo lo decide il cliente, non la macchina.', 'Il tempo del turno è già senza pause.'],
      ['Calcolare ritmo e stazioni.', 'La somma dei lavori divisa per il ritmo dà il minimo di stazioni.', 'Si arrotonda sempre per eccesso.', 1],
      ['Distribuire i lavori.', 'Nessuna colonna deve superare la riga del ritmo.', 'Un lavoro non può venire prima di quello che gli serve.'],
      ['Limitare i pezzi in linea.', 'Più pezzi dentro, più tempo per attraversarla.', 'Meno pezzi che stazioni: qualcuno aspetta.'],
      ['Provare un turno e controllare.', 'Pezzi, tempo e stazioni devono tornare insieme.', 'Una stazione in più nasconde il problema e costa.']
    ]
  },
  'strato-additiva': {
    vedi: 'Un tirante stampato in piedi che si apre fra due strati.', capire: 'Perché la direzione di stampa vale quanto il materiale.', serve: 'Prototipi, attrezzature e pezzi metallici complessi si fanno così.',
    passi: [
      ['Leggere carico, gambo e strato.', 'Il carico tira lungo l’asse del pezzo.', 'La parte debole è il gambo.'],
      ['Calcolare tensione e inclinazione massima.', 'Più in piedi, più lavora l’incollaggio fra gli strati.', 'La tensione va presa con il coefficiente di sicurezza.', 1],
      ['Scegliere posizione e supporti.', 'Da 45 gradi in su il pezzo si regge da solo.', 'I supporti costano materiale e rovinano una faccia.'],
      ['Scegliere ugello e strato.', 'Il calore salda uno strato all’altro.', 'Strato più sottile del richiesto: solo ore in più.'],
      ['Stampare e provare.', 'Si tira fino al carico moltiplicato per il coefficiente.', 'Se si rompe, guarda se la rottura segue uno strato.']
    ]
  },
  'taglio-senza-lama': {
    vedi: 'Un raggio che taglia l’acciaio, finché non corre troppo.', capire: 'Come le righe sul bordo raccontano la velocità.', serve: 'Quasi tutta la carpenteria moderna comincia da una lamiera tagliata così.',
    passi: [
      ['Leggere spessore, tolleranza e calore ammesso.', 'Ogni richiesta esclude qualche processo.', 'Il più preciso non è sempre il più adatto.'],
      ['Calcolare velocità, solco, tempo e costo.', 'La resa è l’area di bordo tagliata al minuto.', 'I secondi di sfondamento vanno in minuti.', 1],
      ['Trovare la velocità sullo sfrido.', 'Righe poco piegate vuol dire raggio che attraversa bene.', 'Troppo piano rovina il bordo quanto troppo forte.'],
      ['Compensare il solco.', 'Il raggio mangia metà per parte: il percorso va nello scarto.', 'Fuori per il contorno, dentro per il foro.'],
      ['Partire nello scarto e controllare.', 'Il cratere dello sfondamento non deve toccare il pezzo.', 'Pezzo stretto e foro largo hanno la stessa causa.']
    ]
  },
  'cam-percorso': {
    vedi: 'Uno schizzo che sembra finito e si deforma appena lo tocchi.', capire: 'Perché le quote dicono al modello che cosa deve restare fermo.', serve: 'Stampi e pezzi complessi nascono così: modello, percorso, macchina.',
    passi: [
      ['Leggere riferimenti, raccordo e cresta.', 'Si quota dalle facce su cui il pezzo appoggia.', 'A e B possono essere a destra o in alto.'],
      ['Calcolare passo, giri, tempo.', 'La cresta dipende dal passo e dal raggio della fresa.', 'La formula dà il passo intero, non la metà.', 1],
      ['Fermare lo schizzo.', 'Quattro gradi di libertà, quattro quote.', 'Una quota dalla faccia sbagliata si scopre solo con un altro grezzo.'],
      ['Scegliere fresa e passo.', 'La fresa copia solo raccordi grandi almeno quanto lei.', 'Passo più piccolo del necessario vuol dire ore perse.'],
      ['Lavorare e misurare.', 'Posizione, raccordi, creste, tempo.', 'La simulazione non vede morsa e portautensile.']
    ]
  },
  'cnc-staffa': {
    vedi: 'Una punta che fora bene e poi va dritta contro una staffa.', capire: 'Perché la macchina ubbidisce al programma e non vede gli ostacoli.', serve: 'Un urto su un centro di lavoro costa migliaia di euro: si evita prima di premere avvio.',
    passi: [
      ['Leggere spessore, diametro e staffe.', 'Le staffe decidono i piani di sicurezza.', 'Conta anche in quale spazio stanno.'],
      ['Calcolare S, F e Z.', 'Il cono della punta deve uscire dal pezzo.', 'Oltre 4 diametri di profondità serve G83.', 1],
      ['Scrivere i ritorni.', 'G98 torna in alto, G99 torna vicino al pezzo.', 'Il ritorno alto si scrive nel foro prima della staffa.'],
      ['Provare a vuoto.', 'La manovella fa scorrere il programma quanto vuoi piano.', 'Un urto a vuoto non rompe niente.'],
      ['Forare e controllare.', 'Fori passanti, nessun segno.', 'Su un lotto grande contano anche i secondi in aria.']
    ]
  },
  'foglio-lavorazione': {
    vedi: 'Un albero durissimo, e una fresa che ci prova lo stesso.', capire: 'Perché le stesse operazioni, in un altro ordine, rovinano il pezzo.', serve: 'Chi scrive il ciclo decide costo e qualità prima di accendere la macchina.',
    passi: [
      ['Leggere trattamento, durezza e lotto.', 'La durezza dice quando non si può più usare un utensile.', 'Il lotto dice quale macchina conviene.'],
      ['Calcolare tempi e pareggio.', 'La preparazione si divide per tutti i pezzi.', 'Con pochi pezzi il CNC può costare di più.', 1],
      ['Mettere in ordine le operazioni.', 'Prima i riferimenti, poi togliere tanto, poi finire.', 'La rettifica viene dopo il trattamento, perché corregge le deformazioni.'],
      ['Scegliere le prese.', 'Forza per sgrossare, appoggio per fresare, precisione per rettificare.', 'Una presa sbagliata si vede solo sul pezzo.'],
      ['Provare un pezzo e controllare.', 'Il primo pezzo prova il ciclo, non solo la macchina.', 'Si controlla per ultimo.']
    ]
  },
  'ultrasuoni-eco': {
    vedi: 'Un blocco pieno, una sonda e uno schermo con tre eco.', capire: 'Come il ritardo di un’eco dice dove si trova un difetto.', serve: 'Si controllano così rotaie, ganci, saldature e assali.',
    passi: [
      ['Leggere spessore e limite.', 'Il limite vale per la lunghezza del difetto.', 'Lo spessore dice dove aspettarsi l’eco di fondo.'],
      ['Calcolare onda, campo vicino, tempi.', 'Il suono va e torna: la strada è doppia.', 'Un difetto più piccolo di mezza onda non si vede.', 1],
      ['Tarare lo strumento.', 'La profondità si ricava dalla velocità del suono.', 'Velocità sbagliata, profondità sbagliate.'],
      ['Trovare l’eco e i suoi bordi.', 'Al bordo passa mezzo fascio: l’eco si dimezza.', 'Senza gel non passa niente.'],
      ['Confermare con la lastra e giudicare.', 'Due metodi diversi, stessa risposta.', 'Con i raggi X: cabina chiusa, zona libera, dosimetro.']
    ]
  },
  'liquidi-magneto': {
    vedi: 'Un pezzo che sembra sano, una bomboletta rossa e una bianca.', capire: 'Come si fa vedere una cricca larga pochi millesimi.', serve: 'Sterzi, ganci e alberi si controllano così prima che si rompano.',
    passi: [
      ['Leggere materiale e limiti.', 'La calamita decide se si può usare la magnetoscopia.', 'Le indicazioni lineari hanno il limite più severo.'],
      ['Calcolare tempi, correnti e intervallo.', 'Si ricontrolla molto prima che la cricca diventi critica.', 'Con il freddo il liquido entra più piano.', 1],
      ['Pulire.', 'Lo sporco chiude le cricche e le nasconde.', 'Tutta la superficie, non solo dove sembra servire.'],
      ['Far apparire il difetto.', 'Il liquido esce sulla polvere bianca. La polvere magnetica si raccoglie sulla cricca.', 'Con il magnetismo servono due direzioni.'],
      ['Leggere e giudicare.', 'Lineare o tonda, poi la lunghezza.', 'Se la procedura è sbagliata, «nessun difetto» non vuol dire niente.']
    ]
  },
  'preriscaldo-cricca': {
    vedi: 'Un cannello, una piastra con i gessetti e un orologio che va avanti di due giorni.', capire: 'Perché alcuni acciai si crepano ore dopo la saldatura, e come si evita.', serve: 'Gru, telai e alberi riparati si sono rotti così, dopo un controllo andato bene.',
    passi: [
      ['Leggere composizione e spessore.', 'Carbonio e lega dicono quanto l’acciaio si tempra.', 'Più spessore, raffreddamento più rapido.'],
      ['Calcolare carbonio equivalente e preriscaldo.', 'Il preriscaldo rallenta il raffreddamento.', 'I divisori delle due formule sono diversi.', 1],
      ['Regolare la fiamma e scaldare.', 'Fiamma neutra, sempre in movimento.', 'Bombole legate, niente olio sull’ossigeno.'],
      ['Saldare e raffreddare piano.', 'Apporto pulito e asciutto, poi coperta isolante.', 'L’acqua tempra: mai.'],
      ['Aspettare e controllare.', 'L’idrogeno si muove piano: la cricca può arrivare dopo un giorno.', 'Un controllo immediato non vale.']
    ]
  },
  'saldatura-mag': {
    vedi: 'Un giunto a T, una torcia e un ago che dice se vai troppo svelto.', capire: 'Come nasce un cordone sano e da dove vengono pori e mancate fusioni.', serve: 'Telai, serbatoi e carpenterie tengono solo se il cordone è sano.',
    passi: [
      ['Leggere gola, metallo e processo.', 'Il progetto dice quanto metallo serve.', 'Alluminio: gas inerte. Acciaio: gas attivo.'],
      ['Calcolare sezione, velocità e calore.', 'Il filo che entra è uguale al cordone che esce.', 'Più svelto vuol dire più sottile e più freddo.', 1],
      ['Regolare in sicurezza.', 'Gas, filo, tensione e distanza prima di accendere l’arco.', 'Maschera, guanti, fumi aspirati, niente di infiammabile.'],
      ['Saldare a velocità costante.', 'Se ti fermi il calore buca la lamiera.', 'Se corri i bordi non si fondono.'],
      ['Controllare.', 'Superficie, gola e fusione.', 'Dentro si guarda con altri controlli.']
    ]
  },
  'inserto-taylor': {
    vedi: 'Un inserto al microscopio e un lotto di pezzi da finire.', capire: 'Come si consuma un tagliente e quando conviene cambiarlo.', serve: 'Cambiare presto costa inserti, tardi costa pezzi.',
    passi: [
      ['Leggere le due prove.', 'Stessa usura finale, velocità diverse.', 'Un po’ più di velocità toglie molta durata.'],
      ['Ricavare Taylor e la velocità.', 'Dalle due prove si ottengono n e C.', 'n è un esponente, non un fattore.', 1],
      ['Lavorare i pezzi.', 'L’usura cresce prima piano e poi di colpo.', 'Ogni tagliente dura un po’ diverso.'],
      ['Misurare e decidere.', 'Si misura la striscia lucida e ci si chiede se regge un altro pezzo.', 'Il limite è 0,3 mm.'],
      ['Controllare il lotto.', 'Prima gli scarti, poi il numero di taglienti.', 'Qualità e costo si decidono insieme.']
    ]
  },
  'truciolo-parametri': {
    vedi: 'Un inserto che taglia, il truciolo che esce e una mappa con la zona buona.', capire: 'Perché il truciolo si spezza oppure no, e quanto sforza la macchina.', serve: 'Un truciolo a nastro ferisce, riga il pezzo e ferma la macchina.',
    passi: [
      ['Leggere rugosità, profondità e potenza.', 'Ogni richiesta limita un parametro diverso.', 'La potenza è quella del motore, non quella del taglio.'],
      ['Calcolare giri, avanzamento, forza e potenza.', 'La rugosità fissa l’avanzamento massimo.', 'Ra cresce con il quadrato dell’avanzamento.', 1],
      ['Preparare in sicurezza.', 'Chiave tolta, occhiali, riparo chiuso.', 'Il nastro non si tocca mai con le mani.'],
      ['Fare un taglio di prova.', 'Il truciolo dice subito se i parametri vanno bene.', 'Nastro: serve più avanzamento. Blu scuro: troppa velocità.'],
      ['Fare la passata e controllare.', 'Superficie, truciolo e potenza devono andare bene insieme.', 'Troppo ruvido si ripassa, strappato no.']
    ]
  },
  'stampaggio-maglio': {
    vedi: 'Due stampi tagliati a metà, un maglio e un pezzo rovente.', capire: 'Come il metallo caldo riempie uno stampo e perché a volte resta un vuoto.', serve: 'Bielle, ganci, chiavi e mozzi si fanno così: sono più tenaci di un pezzo fuso.',
    passi: [
      ['Leggere volume, bava e temperature.', 'Il pezzo ha un volume preciso, la bava si aggiunge.', 'Ogni lega ha un minimo e un massimo.'],
      ['Calcolare spezzone, energia e colpi.', 'Lo stesso volume può essere corto e grosso o lungo e sottile.', 'Troppo snello si piega.', 1],
      ['Tagliare e scaldare.', 'Vicino al massimo il metallo resiste di meno.', 'Oltre il massimo brucia e non si recupera.'],
      ['Battere.', 'Ogni colpo dà un po’ dell’energia che serve. Intanto il pezzo si raffredda.', 'Sotto il minimo si crepa: si torna in forno.'],
      ['Controllare.', 'Spigoli pieni, bava sottile, superficie sana.', 'Se manca solo energia si ribatte. Se manca metallo no.']
    ]
  },
  'laminazione-passate': {
    vedi: 'Due cilindri che schiacciano una lamiera, o un filo tirato in una filiera.', capire: 'Come si deforma un metallo a freddo e perché ogni tanto va ricotto.', serve: 'Lamiere, nastri, fili e profilati nascono così.',
    passi: [
      ['Leggere misure e lega.', 'Ogni lega sopporta una certa riduzione prima di creparsi.', 'La tolleranza finale è di pochi centesimi.'],
      ['Calcolare riduzione, limiti e passate.', 'La macchina limita la singola passata, il metallo limita il totale.', 'Nel filo conta l’area, quindi il quadrato del diametro.', 1],
      ['Passare e misurare.', 'Il metallo esce un po’ più grosso della luce, perché la gabbia cede.', 'Maniche strette, mani lontane dall’imbocco.'],
      ['Ricuocere.', 'Il calore fa nascere grani nuovi e ridà duttilità.', 'Troppo tardi, le cricche restano.'],
      ['Finire e controllare.', 'Misura, bordi e durezza dipendono dalle ultime passate.', 'Troppo sottile non si recupera.']
    ]
  },
  'getto-materozza': {
    vedi: 'Uno stampo di sabbia tagliato a metà e una siviera di metallo liquido.', capire: 'Perché un getto può avere un buco dentro e come si evita.', serve: 'Blocchi motore, pompe e valvole nascono così: un vuoto nascosto li fa rompere.',
    passi: [
      ['Leggere il disegno.', 'La parte grossa si raffredda per ultima, il braccio per primo.', 'La misura del disegno è quella a freddo.'],
      ['Calcolare modulo, materozza e modello.', 'Il modulo dice quanto a lungo un pezzo resta liquido.', 'La materozza deve restare liquida dopo il pezzo.', 1],
      ['Preparare lo stampo.', 'La materozza va sulla parte che si solidifica per ultima.', 'Umidità e metallo liquido esplodono: lo stampo va asciutto.'],
      ['Colare.', 'Con il bacino pieno la scoria galleggia e resta fuori.', 'La siviera si vuota: va inclinata sempre di più.'],
      ['Controllare.', 'Il buco deve essere nella materozza, che si taglia via.', 'Un getto si guarda anche dentro.']
    ]
  },
  'grano-microscopio': {
    vedi: 'Carte abrasive, una goccia d’acido e un microscopio.', capire: 'Come si rendono visibili i grani di un metallo e come si misurano.', serve: 'Dal grano dipendono resistenza, tenacità e aspetto dopo lo stampaggio.',
    passi: [
      ['Leggere la richiesta.', 'L’indice G dice quanto è piccolo il grano.', 'G alto vuol dire grano fine.'],
      ['Calcolare i limiti.', 'Dal grano più grosso e da quello più fine si trova quanti bordi aspettarsi.', 'Sull’immagine le misure sono ingrandite.', 1],
      ['Spianare e lucidare.', 'Ogni carta cancella i graffi della precedente.', 'Girando di 90° si vede quando sono spariti.'],
      ['Attaccare e mettere a fuoco.', 'L’acido scava i bordi. Troppo poco non si vedono, troppo annerisce.', 'Occhiali, guanti e cappa.'],
      ['Contare e giudicare.', 'Più bordi sulla stessa linea, più il grano è piccolo.', 'Un graffio scambiato per un bordo falsa la prova.']
    ]
  },
  'reticolo-cristallino': {
    vedi: 'Una cella di atomi che si gira con un dito, e una bilancia.', capire: 'Come sono disposti gli atomi nei metalli e perché questo decide densità e deformabilità.', serve: 'Spiega perché rame e alluminio si imbutiscono bene, e l’acciaio al freddo può spezzarsi.',
    passi: [
      ['Leggere i dati e osservare la cella.', 'Oltre ai vertici ci sono atomi sulle facce, oppure uno al centro.', 'Due metalli possono avere celle quasi uguali.'],
      ['Contare atomi e calcolare la densità.', 'Ogni atomo di confine è diviso fra più celle.', 'Il lato va elevato al cubo: un piccolo errore pesa tre volte.', 1],
      ['Pesare il campione.', 'La bilancia dice quanto pesano davvero quegli atomi.', 'Azzerare prima, con lo sportello chiuso.'],
      ['Trovare il piano di scorrimento.', 'Sul piano più fitto gli atomi scivolano con meno forza.', 'Un piano rado incastra gli atomi.'],
      ['Giudicare.', 'La massa trovata deve essere quella attesa, entro lo scarto.', 'La cella da sola non basta a riconoscere un metallo.']
    ]
  },
  'ferro-carbonio': {
    vedi: 'Il diagramma ferro-carbonio, un forno e un microscopio.', capire: 'Come cambiano i grani dell’acciaio con temperatura e carbonio.', serve: 'Spiega tutti i trattamenti termici, e permette di riconoscere una barra senza cartellino.',
    passi: [
      ['Leggere la bolla.', 'La sigla promette un campo di carbonio.', 'Una barra bonificata non mostra la perlite: va prima ricotta.'],
      ['Calcolare temperatura, leva e limiti.', 'La leva dice quanta parte dell’acciaio è diventata grano scuro.', 'La parte cercata sta sul braccio opposto.', 1],
      ['Scaldare, mantenere, raffreddare.', 'Sopra A3 si cancella la struttura vecchia. Scendendo piano nasce quella del diagramma.', 'Un raffreddamento troppo svelto cambia i grani.'],
      ['Contare i punti.', 'La parte di punti nel grano scuro è uguale alla parte di area.', 'Un campo solo inganna: se ne contano diversi.'],
      ['Giudicare la barra.', 'Troppi punti vuol dire troppo carbonio, pochi vuol dire poco.', 'È un controllo rapido: la conferma è l’analisi chimica.']
    ]
  },
  'strato-cementato': {
    vedi: 'Un forno a gas, una provetta e un microdurometro.', capire: 'Come si rende dura solo la pelle di un pezzo, e come si misura quanto è spessa.', serve: 'Ingranaggi, camme e perni lavorano così: superficie che non si consuma e cuore che non si spezza.',
    passi: [
      ['Leggere profondità, sovrametallo e durezza.', 'La profondità è un campo. La rettifica ne toglierà una parte.', 'Dimenticare il sovrametallo lascia lo strato troppo sottile.'],
      ['Calcolare ore, limite e impronte.', 'La profondità cresce con la radice del tempo.', 'Il doppio di profondità costa quattro volte le ore.', 1],
      ['Trattare pezzo e provetta.', 'La provetta è dello stesso acciaio e fa lo stesso ciclo: si taglia quella, non il pezzo.', 'Prima del gas il forno si lava con azoto.'],
      ['Fare la fila di impronte.', 'Ogni impronta deve cadere in metallo non disturbato.', 'Troppo vicino al bordo o fra loro, i valori sono falsi.'],
      ['Leggere la curva e giudicare.', 'La profondità è dove la durezza taglia il limite.', 'Uno strato troppo profondo non si toglie: rende fragile il dente.']
    ]
  },
  'tempra-rinvenimento': {
    vedi: 'Un forno, tre modi di raffreddare e un perno d’acciaio.', capire: 'Come lo stesso acciaio può diventare tenero, durissimo o tenace.', serve: 'Alberi, perni e bulloni importanti sono bonificati: da questo dipende se reggono o si spezzano.',
    passi: [
      ['Leggere acciaio, diametro e durezza.', 'L’acciaio dice che cosa può diventare. Il diametro dice quanto è difficile raffreddarlo dentro.', 'La durezza richiesta è un campo, non un numero.'],
      ['Calcolare temperatura, tempi e rinvenimento.', 'Il cuore deve passare da 800 a 500 °C in meno del tempo massimo.', 'Il tempo del bagno cresce con il quadrato del diametro.', 1],
      ['Scaldare e tenere in forno.', 'Sopra Ac3 tutto diventa austenite. Serve tempo perché ci arrivi anche il cuore.', 'Troppo caldo il grano cresce e il pezzo diventa fragile.'],
      ['Spegnere in fretta e agitare.', 'Meno secondi in aria, e il velo di vapore rotto dal movimento.', 'Un bagno più violento del necessario incrina il pezzo.'],
      ['Rinvenire e controllare.', 'Il rinvenimento toglie un po’ di durezza e restituisce tenacità.', 'Un cuore non temprato può avere la durezza giusta e non essere buono.']
    ]
  },
  'perno-comparatore': {
    vedi: 'Un piano di riscontro, un comparatore su colonna, blocchetti e un perno.', capire: 'Perché uno strumento preciso può dare un numero falso, e come si evita.', serve: 'Il confronto con un campione è alla base di ogni controllo di precisione, anche in linea.',
    passi: [
      ['Leggere diametro, cilindricità e temperatura.', 'Le quote valgono a 20 °C. La cilindricità è una tolleranza in più.', 'Un perno può avere i diametri giusti e non essere cilindrico.'],
      ['Calcolare limiti, pila e limiti di lettura.', 'Il comparatore segna perno meno pila: i limiti vanno riportati alla pila.', 'Usare gli scostamenti del disegno come limiti di lettura è l’errore più comune.', 1],
      ['Comporre la pila e azzerare.', 'Blocchetti puliti e accostati, precarico, vite stretta. Solo dopo si azzera.', 'La polvere pesa quanto metà della tolleranza.'],
      ['Cercare il punto di inversione in tre sezioni.', 'Il diametro è il valore più alto. Tre sezioni mostrano se il perno è conico o panciuto.', 'Un perno caldo sembra più grosso.'],
      ['Ricontrollare lo zero e giudicare.', 'Se lo zero non torna, tutte le letture sono da rifare.', 'Prima la validità della misura, poi il giudizio sul perno.']
    ]
  },
  'foro-alesato': {
    vedi: 'Un trapano a colonna. La piastra è in sezione: si vede dentro il foro.', capire: 'Perché per un foro preciso servono più utensili e perché ognuno si usa in modo diverso.', serve: 'Spine, perni e cuscinetti entrano solo in fori precisi. Il tampone si usa ogni giorno nel controllo di serie.',
    passi: [
      ['Leggere diametro, tolleranza e spessore.', 'H7 dice quanto può essere più grande il foro. Lo spessore dice quanto scendere.', 'Un foro H7 non può mai essere più piccolo della quota.'],
      ['Calcolare punte, giri, corsa e discese.', 'Ogni utensile ha il suo diametro e la sua velocità.', 'Usare per l’alesatore la velocità della punta strappa la superficie.', 1],
      ['Centrare e fare il foro guida.', 'Il centro impedisce alla punta di scivolare. Il foro guida toglie il lavoro al centro della punta grossa.', 'Pezzo sempre bloccato: se la punta si incastra, lo fa girare.'],
      ['Allargare, scaricando i trucioli.', 'Rilasciando la leva la punta torna fuori e porta via i trucioli.', 'I trucioli fermi nelle scanalature spezzano la punta.'],
      ['Alesare in una discesa sola e controllare.', 'L’alesatore toglie pochi decimi e dà misura e superficie. Il tampone dice subito se il foro è buono.', 'Se l’alesatore si ferma a metà lascia una riga.']
    ]
  },
  'cava-fresata': {
    vedi: 'Una fresatrice verticale con morsa, cercatore di spigoli e fresa a candela.', capire: 'Come si mette una cava nel punto giusto e come si porta in tolleranza la larghezza.', serve: 'Chiavette, guide e scorrimenti funzionano solo se la cava è precisa. L’origine pezzo si prende così anche sulle macchine CNC.',
    passi: [
      ['Leggere riferimento, posizione, larghezza e profondità.', 'La faccia A dice da dove si misura. La tolleranza H9 dice quanto può allargarsi la cava.', 'Misurare dalla faccia sbagliata sposta tutto.'],
      ['Calcolare parallele, giri, avanzamento, passate e potenza.', 'L’avanzamento conta tutti i denti. La potenza dice se il motore regge.', 'Dimenticare i denti: l’avanzamento viene un terzo del giusto.', 1],
      ['Bloccare il pezzo e battere.', 'Le parallele tengono il fondo della cava sopra le ganasce.', 'Se il pezzo non appoggia bene, la profondità cambia da un capo all’altro.'],
      ['Trovare lo spigolo.', 'Quando il cercatore smette di sbandare, l’asse è a mezzo diametro dalla faccia.', 'Scrivere zero in quel punto sposta la cava del raggio.'],
      ['Sgrossare, misurare e finire i fianchi.', 'La fresa riaffilata taglia più stretto. La misura dice quanto manca, da dividere fra due fianchi.', 'In discordanza il fianco viene ruvido.']
    ]
  },
  'prova-durezza': {
    vedi: 'Un durometro: una tavola che sale, un penetratore e un comparatore.', capire: 'Come si sceglie la prova giusta e quando un’impronta vale.', serve: 'La durezza si misura su pezzi finiti, senza romperli: è il controllo più usato dopo un trattamento termico.',
    passi: [
      ['Leggere scala, campo e spessore.', 'La sigla dice penetratore e metodo.', 'Un numero di durezza senza sigla non serve.'],
      ['Scegliere penetratore, carico e posizione.', 'L’impronta deve avere materiale sano attorno e sotto.', 'Troppo vicino al bordo o su un pezzo sottile il valore è falso.'],
      ['Appoggiare e dare il carico.', 'Il tempo e il precarico rendono le prove confrontabili.', 'Mani lontane mentre la tavola sale.'],
      ['Misurare l’impronta.', 'Due letture a 90° correggono una forma non perfetta.', 'Un errore piccolo sulla lettura pesa il doppio sulla durezza.'],
      ['Calcolare e giudicare.', 'Prima lo spessore minimo, poi il campo del disegno.', 'Una durezza troppo alta non è un bene: il pezzo può essere fragile.']
    ]
  },
  'prova-resilienza': {
    vedi: 'Un pendolo pesante, due appoggi e una vasca fredda con tre provini.', capire: 'Perché un acciaio buono a temperatura ambiente può spezzarsi al freddo.', serve: 'Ponti, serbatoi, gru e navi lavorano anche d’inverno: l’acciaio deve restare tenace.',
    passi: [
      ['Leggere energia e temperatura.', 'La sigla J2 o K2 le contiene tutte e due.', 'Un valore senza temperatura non dice niente.'],
      ['Preparare vasca, intaglio e mezzeria.', 'L’intaglio deve aprirsi sotto il colpo, in mezzo agli appoggi.', 'Tutto va preparato prima di prendere il provino freddo.'],
      ['Fare il colpo a vuoto.', 'Misura l’energia persa per attrito.', 'Nessuno nel piano di oscillazione del pendolo.'],
      ['Rompere tre provini.', 'La resilienza varia molto da un provino all’altro.', 'Fuori dalla vasca il provino si scalda: al massimo 5 secondi.'],
      ['Calcolare e giudicare.', 'Conta la media, ma anche il valore più basso.', 'Un solo provino molto basso basta per fermare l’acciaio.']
    ]
  },
  'prova-trazione': {
    vedi: 'Una macchina che tira un provino e disegna la forza e l’allungamento.', capire: 'Come si controlla se un materiale è davvero quello dichiarato.', serve: 'Chi compra materiale riceve un certificato. Una prova dice se fidarsi.',
    passi: [
      ['Leggere i limiti della norma.', 'Rp0,2 e A hanno un minimo. Rm spesso ha anche un massimo.', 'Il valore dichiarato non è il limite: si confronta con la norma.'],
      ['Preparare e serrare il provino.', 'L0 proporzionale permette di confrontare l’allungamento. La presa non deve scivolare né schiacciare.', 'Una cella troppo piccola ferma la prova.'],
      ['Tirare fino alla rottura.', 'L’estensimetro vede i primi centesimi, poi si toglie.', 'Alla rottura il provino scatta: riparo chiuso e occhiali.'],
      ['Tracciare la parallela allo 0,2 %.', 'Dà la forza che lascia una deformazione permanente piccola e ben definita.', 'Lo 0,2 % è di L0, non 0,2 mm.'],
      ['Calcolare e giudicare.', 'Le tensioni si calcolano sull’area iniziale. Basta un valore fuori per fermare il lotto.', 'Prima si controlla se la prova è valida.']
    ]
  },
  'albero-tornito': {
    vedi: 'Un tornio parallelo con una barra nel mandrino e un inserto in metallo duro.', capire: 'Come si arriva dalla barra alla quota del disegno, senza buttare il pezzo.', serve: 'È il lavoro di ogni officina: leggere, attrezzare, tagliare, misurare, correggere.',
    // [il lavoro, perché, attenzione, solo con i calcoli]
    passi: [
      ['Leggere tolleranza, lunghezza e rugosità.', 'La tolleranza decide come misurare. La rugosità decide l’avanzamento di finitura.', 'Leggere h9 come «uguale alla quota» porta spesso fuori misura.'],
      ['Calcolare giri, avanzamento, forza e freccia.', 'I giri dipendono dal diametro e dal materiale. La freccia dice se serve la contropunta.', 'Dimenticare che la sporgenza conta al cubo: pochi millimetri cambiano molto.', 1],
      ['Bloccare la barra e sfacciare.', 'La faccia pulita è il riferimento delle lunghezze.', 'Una sporgenza corta fa urtare le griffe. Una presa corta fa sfilare il pezzo.'],
      ['Azzerare e sgrossare.', 'Lo zero nasce dal contatto. La passata si conta sul raggio: il diametro cala del doppio.', 'Dopo la sgrossatura la quota vera non è mai quella prevista.'],
      ['Misurare, correggere e finire.', 'La misura comprende gioco e flessione. La finitura leggera piega poco e lascia la superficie liscia.', 'Si misura solo a mandrino fermo.']
    ]
  }
};
