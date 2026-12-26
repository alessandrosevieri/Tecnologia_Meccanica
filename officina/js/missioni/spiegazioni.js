// SPIEGAZIONI: si leggono solo se richieste dal menu, e nel ripasso finale. Si possono correggere senza toccare il resto.
export const LIVELLO = {
  osservazione: 'Segui il comando che lampeggia e guarda che cosa cambia. Niente calcoli.', guidato: 'Leggi il disegno, scegli formula e dati, fai i conti. Poi lavora con i tuoi numeri.', libero: 'Hai solo il disegno e le tabelle. Decidi tu conti, attrezzaggio e passate.', verifica: 'La guida è spenta e ogni errore conta. Leggi, calcola, lavora, controlla, poi consegna.'
};
export const COMANDI = 'I pulsanti con ▶ si premono una volta: vanno da soli. Premi di nuovo per fermarli. L’utensile si può anche trascinare. Con «Torna indietro» cambi una scelta.';
export const SEGNALA = 'Se qualcosa è sbagliato o si blocca, premi «Segnala» in basso. Non perdi punti.';
export const MISSIONI = {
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
