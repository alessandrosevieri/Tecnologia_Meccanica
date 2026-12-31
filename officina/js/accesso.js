// Quali lezioni vedono gli studenti: tutte, oppure solo quelle scritte nel link con cui sono entrati.
export const LEZIONI = [
  { id: 'prova-trazione', titolo: 'Il certificato che non torna', sotto: 'Tira un provino fino a romperlo e scopri se la barra è come dichiarato.', temi: 'Prova di trazione, Rp0,2, Rm, allungamento, certificati', url: 'officina/prova-trazione.html' },
  { id: 'prova-durezza', titolo: 'L’impronta giusta', sotto: 'Scegli penetratore e carico, misura l’impronta e giudica il pezzo.', temi: 'Durezza Brinell, Vickers, Rockwell, spessore minimo', url: 'officina/prova-durezza.html' },
  { id: 'prova-resilienza', titolo: 'Il pendolo e il freddo', sotto: 'Raffredda i provini, sgancia il pendolo e scopri se l’acciaio diventa fragile.', temi: 'Resilienza Charpy, transizione duttile-fragile', url: 'officina/prova-resilienza.html' },
  { id: 'reticolo-cristallino', titolo: 'Gli atomi in fila', sotto: 'Gira la cella, trova il piano dove gli atomi scorrono e riconosci un metallo.', temi: 'Reticoli CFC e CCC, densità, piani di scorrimento, raggi X', url: 'officina/reticolo-cristallino.html' },
  { id: 'metallo-gela', titolo: 'Il metallo che gela', sotto: 'Fai nascere tanti grani, leggi la curva di raffreddamento e cola un getto fine.', temi: 'Solidificazione, nuclei, dendriti, sottoraffreddamento, inoculanti', url: 'officina/metallo-gela.html' },
  { id: 'grano-microscopio', titolo: 'Il grano al microscopio', sotto: 'Spiana, lucida, attacca con l’acido, metti a fuoco e misura quanto è grosso il grano.', temi: 'Metallografia, preparazione del campione, indice G, intercette', url: 'officina/grano-microscopio.html' },
  { id: 'ferro-carbonio', titolo: 'L’acciaio che cambia dentro', sotto: 'Trascina la temperatura, guarda i grani cambiare, poi riconosci una barra contando i punti.', temi: 'Diagramma ferro-carbonio, austenite, ferrite, perlite, leva, ricottura', url: 'officina/ferro-carbonio.html' },
  { id: 'tempra-rinvenimento', titolo: 'Dal forno al bagno', sotto: 'Scalda, spegni in fretta, rinvieni e porta l’acciaio alla durezza giusta.', temi: 'Tempra, temprabilità, martensite, rinvenimento, bonifica', url: 'officina/tempra-rinvenimento.html' },
  { id: 'strato-cementato', titolo: 'Duro fuori, tenace dentro', sotto: 'Indurisci solo la superficie, poi misura quanto è profondo lo strato.', temi: 'Cementazione, nitrurazione, microdurezza, CHD e NHD', url: 'officina/strato-cementato.html' },
  { id: 'getto-materozza', titolo: 'Il getto con il buco', sotto: 'Scegli modello e materozza, inclina la siviera e cola un getto sano.', temi: 'Fonderia, ritiro, modulo di raffreddamento, materozze, colata', url: 'officina/getto-materozza.html' },
  { id: 'laminazione-passate', titolo: 'La lamiera che si crepa', sotto: 'Assottiglia lamiere e fili passata dopo passata, e ricuoci prima che si crepino.', temi: 'Laminazione, trafilatura, estrusione, incrudimento, ricottura', url: 'officina/laminazione-passate.html' },
  { id: 'stampaggio-maglio', titolo: 'Lo stampo non pieno', sotto: 'Taglia lo spezzone, scaldalo e colpisci col maglio prima che si raffreddi.', temi: 'Fucinatura, stampaggio a caldo, bava, energia del maglio, difetti', url: 'officina/stampaggio-maglio.html' },
  { id: 'perno-comparatore', titolo: 'Il comparatore bugiardo', sotto: 'Azzera sui blocchetti, cerca il punto più alto e giudica un perno al millesimo.', temi: 'Blocchetti, comparatore, tolleranze ISO, cilindricità, temperatura', url: 'officina/perno-comparatore.html' },
  { id: 'truciolo-parametri', titolo: 'Il truciolo che parla', sotto: 'Scegli avanzamento e profondità, guarda il truciolo e capisci se il taglio va bene.', temi: 'Truciolo, forza e potenza di taglio, rugosità, tagliente di riporto', url: 'officina/truciolo-parametri.html' },
  { id: 'albero-tornito', titolo: 'L’albero dal disegno', sotto: 'Attrezza il tornio, azzera, sgrossa, misura e porta l’albero a quota.', temi: 'Tornitura, parametri di taglio, freccia, contropunta, tolleranza h9', url: 'officina/albero-tornito.html' },
  { id: 'inserto-taylor', titolo: 'L’inserto a fine vita', sotto: 'Lavora un lotto, misura l’usura e gira l’inserto al momento giusto.', temi: 'Usura degli utensili, legge di Taylor, durata, massima produzione', url: 'officina/inserto-taylor.html' },
  { id: 'cava-fresata', titolo: 'La cava in quota', sotto: 'Trova lo spigolo, sgrossa, misura e allarga una cava fino alla quota.', temi: 'Fresatura, origine pezzo, avanzamento per dente, potenza, concordanza, tolleranza H9', url: 'officina/cava-fresata.html' },
  { id: 'saldatura-mag', titolo: 'Il cordone pieno di pori', sotto: 'Regola gas, filo e tensione, poi guida la torcia senza correre e senza fermarti.', temi: 'Saldatura MIG e MAG, gola, apporto termico, difetti', url: 'officina/saldatura-mag.html' },
  { id: 'preriscaldo-cricca', titolo: 'La cricca del giorno dopo', sotto: 'Calcola il preriscaldo, muovi la fiamma, salda e aspetta: la cricca arriva dopo.', temi: 'Saldabilità, carbonio equivalente, preriscaldo, idrogeno, fiamma, TIG', url: 'officina/preriscaldo-cricca.html' },
  { id: 'liquidi-magneto', titolo: 'La cricca invisibile', sotto: 'Pulisci, spruzza, aspetta e scopri una cricca che a occhio non si vede.', temi: 'Liquidi penetranti, magnetoscopia, accettabilità, intervallo di controllo', url: 'officina/liquidi-magneto.html' },
  { id: 'ultrasuoni-eco', titolo: 'L’eco nel pezzo', sotto: 'Fai scorrere la sonda, trova un vuoto nascosto e misuralo.', temi: 'Ultrasuoni, lunghezza d’onda, campo vicino, radiografia', url: 'officina/ultrasuoni-eco.html' },
  { id: 'foro-alesato', titolo: 'Il foro H7', sotto: 'Fora scaricando i trucioli, alesa in un colpo solo e controlla con il tampone.', temi: 'Foratura, alesatura, sovrametallo, tolleranza H7, calibro passa/non passa', url: 'officina/foro-alesato.html' },
  { id: 'foglio-lavorazione', titolo: 'Il foglio di lavorazione', sotto: 'Metti in ordine le operazioni, prova il ciclo e guarda dove si ferma.', temi: 'Cicli di lavorazione, attrezzaggi, tempi, lotto di pareggio', url: 'officina/foglio-lavorazione.html' },
  { id: 'cnc-staffa', titolo: 'Il ciclo che urta la staffa', sotto: 'Scrivi il ciclo di foratura, provalo a vuoto con la manovella e poi fora.', temi: 'CNC, cicli fissi, piani di ritorno, prova a vuoto', url: 'officina/cnc-staffa.html' },
  { id: 'cam-percorso', titolo: 'Dal modello al percorso', sotto: 'Ferma uno schizzo con le quote giuste, poi scegli fresa e passo di finitura.', temi: 'CAD parametrico, vincoli, CAM, cresta residua', url: 'officina/cam-percorso.html' },
  { id: 'taglio-senza-lama', titolo: 'Il taglio senza lama', sotto: 'Scegli fra laser, plasma, acqua e scintille, trova la velocità e compensa il solco.', temi: 'Laser, plasma, getto d’acqua, elettroerosione', url: 'officina/taglio-senza-lama.html' },
  { id: 'strato-additiva', titolo: 'Strato su strato', sotto: 'Inclina un pezzo sul piano di stampa, stampalo e tiralo finché regge.', temi: 'Produzione additiva, anisotropia, supporti', url: 'officina/strato-additiva.html' },
  { id: 'linea-lean', titolo: 'La linea che aspetta', sotto: 'Sposta i lavori fra le stazioni finché la linea tiene il ritmo del cliente.', temi: 'Takt time, bilanciamento, colli di bottiglia, Lean', url: 'officina/linea-lean.html' },
  { id: 'mandrino-vibrazioni', titolo: 'Il mandrino che avvisa', sotto: 'Ascolta le vibrazioni, trova la parte che si rovina e scegli quando fermare.', temi: 'Manutenzione predittiva, vibrazioni, cuscinetti', url: 'officina/mandrino-vibrazioni.html' },
  { id: 'carta-spc', titolo: 'La carta che avverte', sotto: 'Traccia i limiti, guarda i punti ora per ora e ferma la macchina in tempo.', temi: 'Controllo statistico, carte X-R, Cpk, ISO 9001', url: 'officina/carta-spc.html' }
];
const Q = new URLSearchParams(location.search), noto = id => LEZIONI.some(l => l.id === id);
// La scelta del docente viaggia nel link: «a.b_20270120» = la lezione a subito, la b dal 20 gennaio 2027.
export const oggi = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
export const scrivi = v => v.map(x => x.dal ? x.id + '_' + x.dal : x.id).join('.');
export const leggi = t => String(t || '').split('.').map(x => { const [id, dal] = x.split('_'); return { id, dal: /^\d{8}$/.test(dal || '') ? +dal : 0 }; }).filter(x => noto(x.id));
export const aperte = t => leggi(t).filter(x => x.dal <= oggi()).map(x => x.id);
// Testo della scelta: vale solo per l'indirizzo aperto adesso. Senza link non c'è nessuna scelta e si vede tutto.
export const scelta = () => Q.has('lezioni') ? scrivi(leggi(Q.get('lezioni'))) : null;
export const coda = () => scelta() === null ? '' : '?lezioni=' + scelta();                        // tiene la scelta passando da una pagina all'altra
export const visibili = () => scelta() === null ? LEZIONI.map(l => l.id) : aperte(scelta());      // una lezione aggiunta a LEZIONI compare da sola
// Una missione si apre se è fra quelle visibili, oppure da un link del docente o di una sfida.
export async function consenti(id) {
  if (Q.has('incarico') || Q.has('sfida') || Q.has('lezione') || Q.has('docente')) return true; if (visibili().includes(id)) return true;
  document.body.innerHTML = `<main style="max-width:460px;margin:18vh auto;padding:0 20px"><h1 style="font-size:23px;margin:0 0 8px">Questa lezione non è ancora aperta</h1><p style="color:#b3babc">Usa l’ultimo link che hai ricevuto.</p><p><a style="color:#f29a2e" href="../${coda()}">Vai alle lezioni aperte</a></p></main>`; return false;
}
