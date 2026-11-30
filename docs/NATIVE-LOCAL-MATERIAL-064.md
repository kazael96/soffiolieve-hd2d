# Minccino: materiali locali e verifica della revisione 0.64

La revisione in lavorazione attiva i materiali locali di Minccino per Botta e Spazzasberla senza configurazioni di collaudo nel gioco. Le pose sono adattamenti HD-2D delle parti native: non sono una nuova estrazione delle animazioni DS e non certificano il contatto fisico con il bersaglio.

I due pacchetti in `src/assets/native572-botta1-local` e `src/assets/native541-local-p1` comprendono ciascuno manifesto e atlanti frontale/posteriore. Botta contiene 109 pose per vista, Spazzasberla 127. Restano protetti i fotogrammi nativi agli estremi, il campionamento acquisito, i due lati, il protocollo dei colpi, gli ACK della presentazione e la conclusione audio. Il pool condiviso conserva due voci con limite di 16 MiB; cancellazione, errore e cambio del proprietario rilasciano i vincoli senza completamenti obsoleti.

Il builder verifica i sei file prima di produrre la build. Sono risorse ordinarie dichiarate in `build.assets`; `build.files` mantiene lo schema dei soli file alla radice. I controlli HTTP confrontano i byte effettivi con i sorgenti e rifiutano dichiarazioni inventate nel manifesto. Il recupero del manifesto di Botta comprende un caso distinto di errore 503, rete realmente offline e ripresa tramite il pulsante originale, ancora da qualificare nel browser normale della nuova candidata.

## Prove e limiti

Il processo unitario `unit-native-tail541` mantiene protocollo e audio nello stesso owner: 33 callback, inclusi i 17 nuovi casi con renderer R6 e pixel reali. Il primo run ha superato tutte le asserzioni funzionali ma fallito il limite RSS di 400 MiB. Dopo il rilascio del turno dell'event loop e il GC fra le fixture, un nuovo run ha superato anche quel limite, con margine ridotto. Il vecchio FAIL rimane conservato; la suite completa dovrà misurare nuovamente lo stesso owner. Questa misura riguarda il banco CPU, non memoria o FPS della partita.

La regressione dello schema degli asset riproduce il precedente errore usando tutti e sei i pacchetti reali e un sito temporaneo con manifesto alla radice. Il controllo del primo errore dell'osservatore usa byte QA e fingerprint correnti, conservando separatamente il suo browser simulato. Non certifica una partita effettiva.

Prima del rilascio restano necessari build coerente, suite completa, comandi GEN5/UI reali nei tre formati e alle tre velocità, recuperi pertinenti e revisione delle immagini. I precedenti PASS privati non sostituiscono queste prove.

L'audit dei sorgenti copre 147 righe specie/forma e 4.365 coppie utilizzabili, compresi 147 ripieghi Scontro; non è una revisione visiva di tutte le animazioni. Ha segnalato canali delle parti senza destinatario per 53 righe e indirizzi nativi da verificare in altre nove. Restano inoltre aperti il contatto di Azione di Snivy e appoggio/contatto di Taglio di Oshawott. Le 105 coreografie MN conservano il proprio perimetro di verifica. Nessuna copertura artistica globale o nuova pubblicazione è dichiarata da questo documento.
