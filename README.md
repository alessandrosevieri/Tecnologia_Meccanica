# Tecnologia meccanica

Simulazioni di officina per l’istituto tecnico: si legge il disegno, si attrezza la macchina, si costruisce il pezzo, lo si misura.

- [Il certificato che non torna](officina/prova-trazione.html): prova di trazione, Rp0,2, Rm, allungamento, certificati
- [L’impronta giusta](officina/prova-durezza.html): Brinell, Vickers, Rockwell, spessore minimo, distanza dal bordo
- [Il pendolo e il freddo](officina/prova-resilienza.html): resilienza Charpy, transizione duttile-fragile
- [Gli atomi in fila](officina/reticolo-cristallino.html): celle cristalline, densità teorica, piani di scorrimento
- [Il metallo che gela](officina/metallo-gela.html): solidificazione, sottoraffreddamento, curva di raffreddamento, grandezza del grano e inoculanti
- [Il grano al microscopio](officina/grano-microscopio.html): preparazione metallografica, indice G, metodo delle intercette
- [Due metalli in un crogiolo](officina/due-metalli.html): diagrammi di stato delle leghe binarie, eutettico, regola della leva, analisi termica
- [L’acciaio che cambia dentro](officina/ferro-carbonio.html): diagramma ferro-carbonio, regola della leva, ricottura, conteggio dei punti
- [Dalla ghisa all’acciaio](officina/ghisa-acciaio.html): diagramma ferro-carbonio intero, acciai e ghise, ledeburite, cementite secondaria, ghisa bianca e grigia
- [Dal forno al bagno](officina/tempra-rinvenimento.html): tempra, temprabilità, martensite, rinvenimento, bonifica
- [La corsa contro il naso](officina/curve-naso.html): curve TTT, perlite, bainite e martensite, tempra isotermica, effetto degli elementi di lega
- [La provetta Jominy](officina/provetta-jominy.html): prova Jominy, durezza e temprabilità, curva durezza-distanza, dalla provetta al cuore di un albero
- [Duro fuori, tenace dentro](officina/strato-cementato.html): cementazione, nitrurazione, microdurezza, CHD e NHD
- [Il getto con il buco](officina/getto-materozza.html): fonderia in sabbia, modulo, materozza, ritiro del modello
- [La lamiera che si crepa](officina/laminazione-passate.html): riduzioni, passate, forza di laminazione, incrudimento e ricottura; l’estrusione è descritta nelle schede
- [Lo stampo non pieno](officina/stampaggio-maglio.html): spezzone, temperatura, energia del colpo, difetti di stampaggio
- [Il comparatore bugiardo](officina/perno-comparatore.html): blocchetti, comparatore, tolleranze ISO, cilindricità, temperatura
- [Il truciolo che parla](officina/truciolo-parametri.html): forma del truciolo, forza e potenza di taglio, rugosità teorica
- [L’albero dal disegno](officina/albero-tornito.html): tornitura, parametri di taglio, freccia, contropunta, tolleranza h9
- [L’inserto a fine vita](officina/inserto-taylor.html): usura sul fianco, legge di Taylor, cambio del tagliente
- [La cava in quota](officina/cava-fresata.html): fresatura, origine pezzo, avanzamento per dente, potenza, concordanza, tolleranza H9
- [Il cordone pieno di pori](officina/saldatura-mag.html): MIG/MAG, gola del cordone, velocità, apporto termico, difetti
- [La cricca del giorno dopo](officina/preriscaldo-cricca.html): carbonio equivalente, preriscaldo, fiamma ossiacetilenica, TIG, cricca a freddo
- [La cricca invisibile](officina/liquidi-magneto.html): liquidi penetranti, magnetoscopia, limiti di accettabilità, intervallo fra i controlli
- [L’eco nel pezzo](officina/ultrasuoni-eco.html): ultrasuoni, lunghezza d’onda, campo vicino, metodo −6 dB, radiografia
- [Il foro H7](officina/foro-alesato.html): foratura, alesatura, sovrametallo, scarico dei trucioli, calibro passa/non passa
- [Il foglio di lavorazione](officina/foglio-lavorazione.html): cicli di lavorazione, attrezzaggi, tempi e costi, lotto di pareggio
- [Il ciclo che urta la staffa](officina/cnc-staffa.html): CNC, linguaggio ISO, G81 e G83, G98 e G99, prova a vuoto
- [Dal modello al percorso](officina/cam-percorso.html): CAD parametrico, gradi di libertà, CAM, cresta residua, tempo di finitura
- [Il taglio senza lama](officina/taglio-senza-lama.html): laser, plasma, getto d’acqua, elettroerosione a filo, compensazione del solco, costo del taglio
- [Strato su strato](officina/strato-additiva.html): deposizione di filamento, resistenza fra gli strati, supporti, orientamento, tempo di stampa
- [La linea che aspetta](officina/linea-lean.html): ritmo del cliente, bilanciamento, collo di bottiglia, legge di Little, sprechi
- [Il mandrino che avvisa](officina/mandrino-vibrazioni.html): manutenzione predittiva, spettro di vibrazione, frequenze dei cuscinetti, durata L10, blocco delle energie
- [La carta che avverte](officina/carta-spc.html): controllo statistico di processo, carte delle medie e dei campi, capacità Cpk, ISO 9001

## Come è fatta una missione
1. **Prova iniziale:** la mano è subito sulla macchina, per scoprire un errore vero.
2. **Leggi:** quote, tolleranza, rugosità, ciclo di lavorazione.
3. **Calcola:** lo studente sceglie formula e dati. Il sito controlla impostazione, unità e conto. Non dà mai il risultato.
4. **Tornio:** attrezzaggio, sicurezza, azzeramento, previsione, sgrossatura, misura, finitura.
5. **Controlla:** misure e giudizio: buono, da riprendere, da scartare.

Nelle prove sui materiali l’ordine cambia: leggi, prova, calcola, giudica. Il giudizio è conforme, non conforme o prova non valida.

6. **Migliora:** stesso pezzo con un vincolo in più.

Tre livelli: osservazione, calcolo guidato, calcolo libero. In verifica la guida è spenta.

## Correggere testi e valori
| Cartella in `officina/js` | Contenuto |
|---|---|
| `missioni/` | testi, aiuti, materiali, limiti: si correggono qui |
| `fisica/` | equazioni e generatore degli incarichi, senza grafica |
| `disegno/` | disegno costruttivo e scala del micrometro, in SVG |
| `grafica/` | scene 3D |
| `base.js`, `kit.js`, `percorso.js` | motore comune |
| `punteggio.js` | pesi del punteggio |
| `accesso.js`, `programma.js` | elenco delle lezioni e divisione per anno |

Dopo una modifica: `node officina/test/<nome della missione>.test.mjs` e `node officina/test/regole.test.mjs`.

Aprire i file con un doppio clic non basta: i moduli JavaScript funzionano solo da un indirizzo web.

## Semplificazioni dichiarate
**L’albero dal disegno.** Un solo inserto per sgrossare e finire. Velocità di taglio, pressioni di taglio e limiti dell’inserto sono valori tipici, da confrontare con il manuale. La forza che piega il pezzo è il 40 % di quella di taglio. La freccia usa il diametro finito. La vibrazione parte da una freccia di 0,05 mm. La rugosità è quella teorica, peggiorata da velocità sbagliate e vibrazioni. Calore, refrigerante e cedimento della macchina non sono calcolati: c’è solo un piccolo gioco diverso per ogni pezzo. Le righe di lavorazione sono ingrandite.

**La cava in quota.** Cava aperta alle estremità. Velocità, avanzamenti per dente, pressioni di taglio e passata massima sono valori tipici. Il visualizzatore elimina il gioco delle viti. La rugosità dei fianchi è indicativa. Vibrazioni, calore e trucioli nella cava non sono calcolati. Nella scena lo sbandamento del cercatore è ingrandito.

**Il foro H7.** Velocità, sovrametallo e discesa massima sono valori tipici. L’allargamento della punta è indicativo, l’avanzamento è fisso. La posizione è già tracciata e bulinata. La piastra è mostrata in sezione.

**Il certificato che non torna.** La curva è un modello: elastica, incrudimento, strizione. Limiti dei materiali tipici per diametri fra 16 e 40 mm. Velocità di prova fissa.

**L’impronta giusta.** Una sola impronta invece di più impronte. L’effetto del bordo è indicativo. Campi di durezza tipici.

**Il pendolo e il freddo.** Curva di transizione modellata, tre provini poco dispersi, riscaldamento fuori dalla vasca indicativo.

**Dal forno al bagno.** Ac3, velocità critiche, tabelle di rinvenimento e coefficienti dei bagni sono valori tipici. Il cuore si raffredda con una legge semplice. Deformazioni, decarburazione e tensioni residue non sono calcolate. Il tempo è accelerato.

**Gli atomi in fila.** Gli atomi sono palline e il metallo è puro e senza difetti. La forza di scorrimento è un confronto, non una misura.

**Il grano al microscopio.** I grani sono disegnati e le linee sono poche: una prova vera conta almeno 50 bordi su più campi. Tempi di spianatura abbreviati, tempi d’attacco tipici.

**Il getto con il buco.** Si calcola solo la parte grossa. Volume e distanza di alimentazione della materozza non sono verificati. Temperature, ritiri e coefficienti sono valori tipici.

**La lamiera che si crepa.** Una resistenza media sola per ogni lega, allargamento trascurato. Limiti, attrito e rigidezza sono valori tipici. L’estrusione è solo descritta.

**Lo stampo non pieno.** La forma è uguale per tutti i pezzi. Deformazione media, bava ammessa, temperature e resistenze a caldo sono valori tipici.

**Il truciolo che parla.** Forza specifica costante, rugosità teorica, finestra dell’inserto rettangolare. Valori tipici.

**L’inserto a fine vita.** La durata varia del 10 % circa da un tagliente all’altro. La curva di usura è un modello regolare. n e C sono valori tipici.

**Il cordone pieno di pori.** Torcia già inclinata e centrata, cordone triangolare, parametri tipici per ogni gola. Un cordone dura pochi secondi.

**La cricca del giorno dopo.** Composizioni tipiche, formula scolastica di Séférian, cricca certa quando manca una condizione. Il riscaldo dura pochi secondi.

**La cricca invisibile.** I minuti di attesa passano in pochi secondi. Limiti arrotondati, crescita della cricca costante, regola pratica per il freddo.

**L’eco nel pezzo.** Un solo difetto piatto, fascio di larghezza costante, limite sulla sola lunghezza. Velocità del suono tipiche.

**Il foglio di lavorazione.** Ciclo più comune per questi alberi, stesso costo orario per le due macchine, tempi tipici.

**Il ciclo che urta la staffa.** Si vede solo il piano XZ, linguaggio di tipo Fanuc, una sola punta con centrino già fatto.

**Dal modello al percorso.** Passate parallele su fondo quasi piano, giri sul diametro nominale, niente rientri. Il grezzo vero è un po’ più grande del modello.

**Il taglio senza lama.** Resa costante per materiale, niente conicità del bordo, costi orari tipici.

**Strato su strato.** Legge di resistenza con cos², tempo uguale per ogni strato, riempimento pieno, resistenze tipiche.

**La linea che aspetta.** Tempi sempre uguali, nessun guasto, un operatore per stazione.

**Il mandrino che avvisa.** Un guasto alla volta, crescita in linea retta, limiti di vibrazione di esempio.

**La carta che avverte.** Una causa per volta, misure senza errore di strumento, limiti da 20 campioni di un processo sano.

**Il metallo che gela.** Alluminio quasi puro. Resa dell’inoculante, calore dello stampo e legame fra sottoraffreddamento e grano sono tipici.

**Due metalli in un crogiolo.** Linee del diagramma dritte, bismuto solido puro, raffreddamento uguale per tutte le leghe. Valori arrotondati.

**Dalla ghisa all’acciaio.** Liquidus, solidus e Acm dritti, senza la zona del ferro delta. Nel convertitore brucia solo carbonio. Strutture disegnate.

**La corsa contro il naso.** Curve tipiche di un acciaio con 0,8 % di carbonio. Raffreddamento continuo letto sulle TTT, una sola temperatura in tutto il pezzo.

**La provetta Jominy.** Curve tipiche e regolari. Distanza equivalente e durezza con metà martensite sono regole approssimate. L’acqua scorre in tempo accelerato.

**L’acciaio che cambia dentro.** La linea A3 è una formula semplice che passa per 912 e 727 °C. Manganese e silicio non sono considerati. I grani sono disegnati e i punti contati sono pochi rispetto a un controllo vero.

**Duro fuori, tenace dentro.** Coefficienti di diffusione, durezze e limiti sono valori tipici. La curva di durezza è un modello regolare. Tempra e rinvenimento dopo la cementazione sono automatici. Strato bianco e austenite residua non sono calcolati.

**Il comparatore bugiardo.** Polvere e aria fra i blocchetti hanno un effetto fisso. La cilindricità è stimata con tre diametri. Lo spostamento del perno è ingrandito. Il calore delle mani non è calcolato.

La simulazione prepara al laboratorio, non sostituisce l’addestramento in officina.

## Dati e privacy
Nessun account. Sul dispositivo restano solo livello, lavori fatti, soprannome facoltativo e segnalazioni. Le segnalazioni arrivano anche in un foglio di chi cura il sito, senza nome: dal sito il foglio non si può leggere. Fa eccezione la fine di una verifica: nome, classe e risultato vanno a chi l’ha creata, solo quando lo studente consegna. La consegna usa il modulo comune `https://alessandrosevieri.github.io/consegna.js`, importato da quell’indirizzo. Il punteggio nel link di una sfida si può falsificare: va bene per giocare, non per i voti.

I nomi dei dati salvati nel browser cominciano con `tecmec.`.

Grafica: [Three.js](https://threejs.org), licenza MIT, in `officina/js/vendor`.
