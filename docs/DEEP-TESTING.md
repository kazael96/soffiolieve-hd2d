# Collaudo approfondito e riproducibile

## Isolamento del solo BP34 dopo la mappa90 · 7 dicembre 2026

Attesi466 file,91 processi unitari, un builder e40 runtime:132 CLI,2606 callback Node e96 test Python. Il file reale `battle-presentation064.test.cjs` contiene34 callback e viene estratto soltanto dopo aver formato tutti i90 argv storici: il suo bucket ordinario perde quel solo percorso, gli altri file non sono ridistribuiti e gli82 owner protetti conservano gli argv esatti.

Il nuovo `unit-battle-presentation064` usa `--expose-gc --max-old-space-size=400 --test` con isolamento direttamente posseduto, concorrenza1 e il backend già esistente:180s, RSS400MiB, CPU2, log8MiB, nessun retry. I nomi espliciti del supervisore diventano27. Il proprietario storico `unit-native-tail541` conserva esattamente gli argv e i34 callback, ma passa allo stesso backend Windows per applicare dal vivo il limite RSS400MiB già dichiarato. Il precedente massimo499236KiB resta un FAIL; il solo riepilogo stampato non ammette il processo. Il job Linux focused conserva il proprio comando e verificatore originali, senza nuovo ownedBudget. Non si aggiungono GC nei callback, né callback, sorgenti runtime o limiti maggiori. I20 test del registro conservano le precedenti asserzioni e aggiungono nello stesso callback finale la verifica diretta della mappa91, degli argv e dei negativi.

La precedente C32 con registro131 resta una prova storica distinta: nei primi tre gruppi ordinari quattro callback BP hanno fallito il controllo RSS. Il PASS privato isolato34 sul medesimo file e programmi non certifica automaticamente il nuovo registro o il backend: servono i controlli reali Scheduler20 e owned-mode dopo l'integrazione. Non sono dedotti PASS Linux, nuova suite completa, qualità grafica o pubblicazione.


## Registro dopo integrazione110 · 7 dicembre 2026

Attesi 466 file, 90 processi unitari, un builder e 40 runtime: 131 CLI, 2606 callback Node e 96 test Python. I cinque callback reali del supervisore si aggiungono ai 2601 precedenti, senza un nuovo proprietario dedicato; gli 82 argv protetti restano identici e gli otto bucket ordinari includono il nuovo file reale. Le qualifiche private chiuse sono 13 proprietari / 124 callback e addon quattro / 42, compresi i 17 callback del figlio Tepig verificati dal parent StageRunner. Non sono una nuova suite completa.

Il workflow conserva l’unico build e i 19 comandi browser Linux nel loro ordine. L’intero sito passa a Windows con confronto di inventario, byte e SHA-256; il runner completo rimane seriale e Pages attende entrambi i gate. Il supervisore è Windows-only, con 25 nomi espliciti: nessun PASS Linux è dedotto. La suite permanente sulla candidata C32 resta da eseguire; nessun esito CLI certifica ascolto PCM, Android fisico, qualità globale o pubblicazione.


La suite distingue test del motore, della storia, degli asset e dei pixel del browser. Un esito positivo vale per la build e gli scenari indicati, non significa assenza assoluta di bug.

## Esecuzione automatica

Prima creare una build pulita con il builder documentato nel README. Poi:

```sh
node scripts/test-deep.cjs _site test-results/deep --python=python3
```

Su Windows `--python` può indicare il percorso completo di Python. La procedura limita il parallelismo a due processi dei test, usa una cartella temporanea separata e produce `report.json` e un log per ogni fase. Errori, timeout e dipendenze mancanti danno un codice d’uscita non zero. I rapporti non possono essere scritti dentro il sito pubblicato.

Copertura aggiunta:

- 20.000 operazioni riproducibili di tastiera e multitouch, con rilascio, cancellazione e reset.
- 12.000 cambi di direzione nei menu con voci disabilitate e geometria traslata.
- 600 salvataggi e ricaricamenti: ordine della squadra, PP, fase e immutabilità dell’input.
- 80 mappe con ostacoli confrontate con un algoritmo indipendente per il percorso minimo.
- 30 ricaricamenti del controller della storia, dai tre starter fino all’arrivo, conservando variabili, squadra, uscite degli NPC e oggetti non duplicabili.
- Una prima azione per ciascuna delle 559 mosse, più 75 combattimenti prolungati a semi fissi: 634 sessioni complessive. Controlli su HP, PP, stati, modificatori e messaggi di errore del motore. Questo non confronta ogni effetto con l’hardware originale.

La procedura comprende anche i test preesistenti: errori delle risorse, salvataggi non scrivibili, contesto grafico perso, menu, catture, porte, audio sospeso, tutte le combinazioni velocità/audio e i 38 percorsi delle animazioni specifiche nei log di lotta reali.

## Browser reale

```sh
node scripts/build-browser-qa.cjs _site test-results/browser-site
python scripts/serve-browser-qa.py _site test-results/browser-site --port 4182
```

Aprire `http://127.0.0.1:4182/qa-browser.html`. La fixture imposta la modalità isolata **prima** della creazione di Journey: nessun salvataggio della partita viene letto o scritto. Non viene copiata nella release e il generatore rifiuta una destinazione interna al sito. Verificare separatamente 1280×720, 390×844 e 844×390, compresi cambi di dimensione sulla stessa pagina.

Eseguire i controlli grafici e menu, quindi il ripristino GPU e il controllo negativo. Salvare il JSON del pannello come `browser-desktop.json`, `browser-portrait.json` e `browser-landscape.json` nella cartella del rapporto automatico. Il test GPU richiede l’estensione di collaudo `WEBGL_lose_context`; se non disponibile, la prova non viene falsamente dichiarata superata.

Per ciascun formato vengono verificati:

- 10 scene a zoom 0,9/1,4/2, errori WebGL, presenza di dettagli e miniature per revisione visiva.
- 159 texture NPC: lettura effettiva dalla GPU contro un PNG decodificato separatamente. I 13 slot trasparenti presenti negli originali non sono confusi con risorse mancanti.
- 840 fotogrammi da 14 atlanti Pokémon: silhouette presenti, margini, animazioni non congelate.
- Tre ambienti di battaglia; 228 fotogrammi delle 19 coppie Pokémon–mossa su entrambi i lati, anche con esito mancato. Si verifica la specie effettivamente adottata dalla sessione.
- Tutti i 770 assetti ambientali di Patrat e i 384 di Lillipup, senza tagli, immagini vuote o piedi sotto il terreno.
- 600 direzioni del menu, comandi A/B attraverso il ponte touch reale, scheda mosse, ritorno alla squadra e selezione conservata.
- Annullamento del riavvio senza cambiare i progressi e due perdite/ripristini consecutivi della GPU con scena, camera e texture conservate.
- Errori JavaScript e Promise rifiutate, anche durante l’avvio; un canvas vuoto introdotto intenzionalmente deve essere rifiutato dal controllo negativo.

Queste sono verifiche strutturali e pixel, non un confronto fotogramma per fotogramma con un video di Pokémon Nero. Restano distinti il confronto audio udibile e il collaudo sulle GPU dei telefoni fisici.

## Rapporto completo e integrazione continua

```sh
node scripts/summarize-deep.cjs test-results/deep
```

Produce `report.html` e `summary.json`. Se manca uno dei tre rapporti del browser, l’esito complessivo è **INCOMPLETO**, anche se i test automatici passano. Una prova ancora in esecuzione non appare come PASS.

Le pull request eseguono il workflow `Deep regression checks`, conservando log e JSON come artifact. La pubblicazione Pages esegue anche gli stress di salvataggio e combattimento: non distribuisce una build che li fallisce. I test del browser richiedono la sessione grafica e restano documentati separatamente.

## Regressione ambientale064: readback delimitato

`tests/ambient-readback064.test.cjs` è un unico proprietario Node con32passi sequenziali e fail-fast: confronto tra ambientPose storico immutabile e funzioni/helper estratti dal `src/battle-diorama.js` corrente. Entrambi usano lo stesso `src/pokemon-anim.js` originale. Per504/506front copre i cicli completi770/384tick, ripetuti a caldo, con uguaglianza byte dell'intero frameRGBA256×256 e della sourceRGBA, metriche, fallback e ownership. Non fornisce pixel sintetici ai renderer. La prova privata R3 ha riportato32PASS,2340coppie,1154campioni per ciclo cold/warm e piccoRSS135060KiB; questi risultati non sono trasferiti automaticamente al port o a Chrome.

Il nuovo file appartiene a un solo gruppo dedicato su Windows e Linux, con `--expose-gc --max-old-space-size=400 --test` e il flag di isolamento scelto per la versione Node. Gli altri51processi conservano argomenti/callback. Inventario atteso dopo l'inserimento:425file `.test.cjs`,52fasiunit e93fasi totali della CLI. Il guard170s/RSS400MiB, il limite esterno180s/heap400MiB/output8MiB e la stessa raccoltaGC con yield event-loop ogni32coppie e a fine passo non sono ridotti per inserirlo in un gruppo ordinario.

Dipendenze: `SOFFIOLIEVE_CANVAS_MODULE` oppure `@napi-rs/canvas`0.1.100 già previsto in CI; asset da `SOFFIOLIEVE_TEST_SITE` oppure `_site`. Le firme di programmi/metadata normalizzano soltanto CRLF→LF prima delloSHA, mentre i byteUTF8 effettivi vengono compilati senza modifiche. PNG e JSON nativi mantengonoSHAraw. Il fixture ambientPose storico e i corpi/assert dei32passi R3 restano preservati; il port adatta soltanto loader, luogo del rapporto e registrazione come test. Un risultato CPU positivo dimostra equivalenza e riduzione dell'area richiesta nei casi controllati, non velocitàGPU/FPS o qualità visiva: Chrome e browser vanno qualificati separatamente.
## Diagnostica del processo nativo541 · 27 novembre 2026

I tentativi di cache della compilazione e di separazione dei buffer non hanno dimostrato un beneficio RSS: i FAIL precedenti restano conservati. Le CI117 e CI118 hanno 92 fasi PASS su 94: tutti i 16 callback nativi passano, ma il picco del job completo supera 409600 KiB (428344 e 467728 KiB); fallisce anche il controllo Python che ancora prevedeva due job. I corrispondenti job Windows nominale/recupero503 passano separatamente.

Il banco torna alle esecuzioni originali `L.run`, conservando i 16 casi e i 19 cicli. Un profilo limitato registra soltanto massimi scalari di memoria per 32 programmi e contatori dei contesti V8 prima/dopo il GC già esistente: niente cache, nuovi GC, riferimenti conservati a VM o buffer, né modifiche al provider condiviso. Gli 87 host completano i 16 casi Windows in 92361 ms, RSS 333660 KiB; questo non certifica un miglioramento Linux o delle prestazioni del gioco. I contatori V8 sono indizi diagnostici, non una prova autonoma di perdita di memoria ([documentazione Node22](https://nodejs.org/docs/latest-v22.x/api/v8.html#v8getheapstatistics)).

Il job Linux aggiuntivo conserva la coppia originale, heap 400 MiB, RSS 409600 KiB, 180 s e log 8 MiB; suite completa di 94 fasi e Windows restano obbligatori. I 7 test del runner passano. Il controllo Python ora richiede esattamente i tre job e il rispettivo comando con partizione nativa: tutti i 95 test Python passano. Il precedente errore locale su un percorso temporaneo Windows di 264 caratteri resta preservato; il rapporto riuscito usa un prefisso temporaneo più corto. Nessuno di questi risultati approva grafica, movimento, ascolto o Android fisico.

La successiva revisione isola in un frame asincrono atteso ciascuno degli otto corpi di ciclo che costruiscono 82 host. I byte delle istruzioni originali, 19 cicli e 16 casi restano identici; nessun nuovo GC, host o timer. Cinque host singoli/sequenziali restano invariati. Il confronto Windows passa 16/16 in 88188 ms: RSS 280672 KiB contro 333660 KiB della baseline con il medesimo profilo. È una misura locale, con ricevute distinte, non un PASS Linux o una misura degli FPS del gioco. La verifica Linux mantiene lo stesso limite 409600 KiB.

La CI120 su `4761aa4` supera tutte le 94 fasi CLI e tutti i replay browser, compresi i 18 casi Taglio di Oshawott. Il processo nativo della suite completa registra 404608 KiB, mentre il job Linux separato esegue gli stessi 16 callback ma raggiunge 415216 KiB: il workflow complessivo resta FAIL. La differenza non dimostra una correzione stabile del limite. I PNG remoti non ancora esaminati non costituiscono approvazione estetica; il confronto locale ha inoltre evidenziato una sovrapposizione fra protagonista e Oshawott da correggere.

Il successivo intervento riguarda la durata della fixture audio, senza cambiare il gioco o i quattro corpi di prova. Il modulo CommonJS costruito manualmente conservava la VM dati anche dopo la conclusione delle quattro prove audio. Il helper prepara ora la medesima fixture al primo uso, condivide quella singola istanza fra i quattro casi e libera soltanto i propri riferimenti dopo tutti e quattro. Una regressione verifica il rapporto reale fra moduli, conservando eventuali errori primari. Con il helper precedente tutti i comandi originali vengono eseguiti e il quarto caso fallisce perché il modulo resta collegato: 15 PASS, un FAIL atteso. Il risultato e gli input verificati sono conservati in `outputs/ci064green/native541-finite-audio-direct-v1/red`; il beneficio RSS richiede misure separate e non può essere dedotto dalla sola rimozione del riferimento.

Con il helper corretto passano tutti i 16 casi in 92590 ms, con 145 input invariati e processo chiuso. Il picco locale è 327556 KiB, superiore ai 278684 KiB del RED: non si attribuisce un miglioramento RSS a questa singola misura. È verificata la liberazione del rapporto CommonJS; la successiva CI deve ancora dimostrare il rispetto stabile del budget Linux.

La successiva CI121 su `c328553` supera tutte94fasi CLI. Entrambi i processi Linux541 rispettano409600KiB:396460 nel controllo separato e398064 nella suite completa, sempre16PASS/zero skip. Il totale dei gruppi unitari conserva uno skip del caso riservato a Windows: non viene dichiarato zero skip globale. I95test Python passano; i replay browser sono registrati separatamente.

## Controllore nascosto e regressioni PowerShell Windows

`run-bounded-qa.cjs` mantiene una sola sessione PowerShell posseduta per lotto, conservando scadenze10s comprensive della coda, ricevute PID+nascita, nuove fotografie dell'ascendenza per ogni richiesta, ledger limitato e chiusura verificata. Restano240s per il lotto, heap400MiB, due CPU e prioritàBelowNormal. Un errore del helper rende FAIL anche un lotto che aveva completato i suoi casi; il fallback usa soltanto ricevute possedute dopo la chiusura del canale originale. Non opera su finestre o browser personali.

Le prove effettive hanno trovato due incompatibilità PowerShell5.1: il parametro backup di `File.Replace` richiede `[NullString]::Value`, e il reply one-shot deve entrare nella pipeline PowerShell. I FAIL24/2 e RED24/3 restano conservati. Il successivo26/1 ha individuato un'assunzione errata del test su zero discendenti iniziali: ora verifica flag/file assenti e l'assenza del figlio controllato, con il suo PID e nascita, nella prima fotografia, mantenendo scoperta successiva, scheduler e cleanup. Non attribuisce un'identità al processo incidentale.

Tutti27casi Windows passano senza skip; il nuovo wrapper `scripts/test-owned-helper-windows064.cjs` ripete la stessa prova con il runner originale180s/heap400/log8MiB e rifiuta TAP incompleti, duplicati o saltati. La sua prima esecuzione locale passa in19370ms; gli8test del runner passano in3815ms. Il workflow aggiunge questo gate al job Windows dopo la build, conservando i replay esistenti e le94fasi condivise. Le ricevute locali sono in `outputs/ci064green/owned-ci-local`; qualificano il controllore, non prestazioni o grafica del gioco.

## Uscita del worker e pulizia dei test dopo errore ·27 novembre2026

Il pilot reale Taglio conserva un FAIL del supervisore: i due casi e il worker terminano positivamente, ma il monitor riceveGONE prima dell’evento originale exit0. Il controllore registra quel terminale e attende lo stesso ChildProcess contro la scadenza già esistente;GONE non concede successo. Uscita nonzero/segnale, risultato mancante o fallito, errore del helper e scadenza restano FAIL. Nessun timer o budget viene aumentato.

Le regressioni mantengono tutti27casi precedenti e aggiungono due callback con tre ordini degli eventi e sei negativi. Il gate Windows richiede ora29/29, zero skip, TAP completo e univoco; gli8test del runner restano. Il primo RED conserva35PASS/2FAIL su37. Il successivo GREEN conserva quattro errori reali PowerShell e il limite180s, pur avendo passato i due casi nuovi: quel risultato non è riclassificato come positivo e la causa dei timeout resta non provata.

Il ledger e lo Stop esterno identificano processi del caso18 sopravvissuti alla pulizia interna. La fixture ora tenta Stop soltanto sulle ricevute attendibili dopo quiescenza, conserva gli errori precedenti, chiude e attende ogni ChildProcess originale e impedisce nuovi spawn dopo l’inizio della pulizia. I tre negativi precedenti restano; il caso26 aggiunge il root ammesso con Inspect successivo fallito. RED36PASS/1FAIL, poi GREEN37/37 in21555.5089ms;39input invariati e owner chiuso. I quattro corpi Windows originali sono preservati. Nessuna prova del movimento o delle prestazioni del gioco deriva da queste verifiche.


### Fronte di Taglio e materiale nativo ·27 novembre2026

C21 be31d14b contiene399programmi verificati contro389sorgenti e10programmi ZIP; il checker originale supera dipendenze, hash, percorsi e interazioni. Il replay locale resta FAIL dopo quattro comandi PASS per timeout10s del supervisore, con25PNG esaminati e audit delle16identità di processo note. Non sono eseguiti i lotti successivi. CI123, sul precedente6dbbb2, termina invece con94fasi PASS, Windows29PASS,54casi nativi/Tynamo e18comandi Oshawott PASS. I rapporti restano distinti e il limite grafico del protagonista frontale è confermato.

Il sorgente attuale rimuove soltanto le due eccezioni del pitch frontale: ritorna alla regia Taglio esistente verso62°. Test diretti sul canonico: RED69/2, GREEN71/71,83input ricontrollati, owner chiusi. Sono ancora obbligatori nuova build e replay visivo del suo codice; il PASS CPU non certifica il protagonista visibile.

Per Minccino i sei disegni schematici sono respinti per identità. Il corpo nativo conserva invece gli otto fotogrammi RGBA esatti e i quattro estremi legacy nel prototipo separato. La prima decomposizione dinamica della coda conserva OAM/NANR ma fallisce tre confronti RGBA: non è integrata né tollerata. Si studia un unico layer composto prima della trasformazione nativa, senza nuovi contatti495 o ricerche di pose. È materiale di lavoro, non animazione541 completata. PR58 resta DRAFT, pubblico0.63; standby bloccato e nessun controllo del PC.


### Isolamento dei ritorni fisici C24 · 1 dicembre2026

La suite C24/r2 completa94fasi:92PASS e2FAIL, tutti40runtime PASS e22734input invariati. Conservare il FAIL del gruppo5 a180566ms e quello nativo455764KiB. La successiva ricollocazione del solo bounded-QA non basta: il gruppo scade ancora e quel tentativo viene rimosso. I rispettivi RED/GREEN dei controlli strutturali non certificavano il suo budget complessivo.

La diagnostica sincrona osserva18callback completi di `opelucid-returns` per83930ms; il19esimo è ancora attivo al timeout. Il file contiene21callback e23ambienti con159programmi ciascuno, entro la cache256voci/96MiB: non emerge un overflow della cache o uno stallo di Yamask. Non aggiungere GC, yield o nuovi limiti per mascherare questi dati.

Il file dei ritorni fisici ha ora un processo CPU dedicato, come gli itinerari del Percorso10. L'estrazione avviene dopo il raggruppamento storico: tutti gli altri52argv restano identici; reinserendo il file si ricostruiscono tutti53argv originali. Restano428file, ognuno una volta, otto gruppi ordinari e tutte le dediche precedenti. Il totale diventa54fasi unitarie, un builder e40runtime:95CLI. Conservare180s/log8MiB per fase, flag originali Windows/Linux/Node22/24 e assenza di gruppi vuoti. Il nuovo owner mantiene i flag ordinari: e' isolamento CPU, non una misura o un limite RSS400MiB.

Solo il manual UNIT locale572 usa cataloghi completi moves/species derivati una volta dai programmi GEN5 originali, verificati e clonati indipendentemente per host. Nessuna Session/Dex sostitutiva; accessi alle API non offerte falliscono. Gli altri programmi, gli asset R6, i33corpi precedenti e il cleanup restano invariati. Il controllo aggiuntivo d'integrita' porta la coppia a34callback; il comando standard richiede34PASS/zero skip e rifiuta16/33parziali, conservando180s/heap400MiB/RSS409600KiB/log8MiB. Il confronto diretto passa a361028KiB; quello standard a333828KiB. Sono prove UNIT locali, non approvazione grafica o misura degli FPS del gioco.

I nuovi controlli dello scheduler devono fallire sulla vecchia collocazione, poi provare ricostruzione storica, unicita', flag e inventari piccoli/solo-CPU/custom. L'isolamento richiede ancora l'esecuzione dei due processi interessati e la nuova suite95 completa; non trasferire un PASS dai tentativi precedenti o dalla sola preparazione del codice.
# Estensione del registro nativo · 2 dicembre2026

Il registro corrente contiene 430 file e 55 processi unitari: con builder e 40 controlli runtime sono 96 fasi CLI. I due nuovi file `native-roster-assets064.test.cjs` e `battle-visible-body064.test.cjs` condividono `unit-native-roster064`, eseguito dopo tutte le 54 assegnazioni precedenti, che restano identiche. Il processo mantiene heap400MiB, isolamento disattivato con il flag Node22/24 appropriato e concorrenza1. I 12 callback completi dello scheduler passano, compresi inventario completo, Windows/Linux, piccoli inventari, coppia incompleta e basename ambiguo. Il processo dei due file passa 3/3: questo esito mirato non certifica la suite96 completa o le animazioni di tutte le specie. I rapporti95 precedenti rimangono storici.

# Estensione Tepig · 3 dicembre2026

Il registro attuale comprende432 file e98 CLI:57 processi unitari, un builder,40 runtime. I due nuovi proprietari Tepig eseguono17 controlli di presentazione/audio/proiezione/lineage e un confronto separato di7294 disegni R6. Tutte le55 assegnazioni precedenti rimangono identiche; vedere DEVELOPMENT-RULES. Il PASS96 di C26 resta storico: la nuova candidata richiede la propria esecuzione completa e i replay del codice servito.

## Diagnostica della memoria locale572 nella coppia originale

La CI125 conserva tutti34 callback riusciti, ma il proprietario Linux raggiunge573940KiB contro409600: resta FAIL. Due diagnostici separati confermano47KiB di layer residui della fixture manuale e un picco di101MiB nelle696 sole letture con validazione; nessuno dei due dimostra la causa del picco Linux.

Il helper `scalar-lifetime-diagnostic.cjs` osserva i18 callback locali senza cambiare i34 corpi originali, il comando accoppiato, le asserzioni, i cataloghi o il runtime. Registra soltanto valori scalari iniziali/finali/massimi per23 fasi: clone, GC già esistenti, caricamento e compilazione originale, decode degli atlanti, chiusura e fixture audio. Non conserva VM, immagini, buffer o risultati; non aggiunge cache, GC, yield o tentativi. I massimi di fasi diverse non sono campioni simultanei e non vanno sottratti.

La prova Windows con il proprietario canonico passa34/34 in151219ms, RSS338156KiB, con18 righe diagnostiche e zero errori di campionamento;769 input sono ricontrollati e i processi risultano chiusi. Rapporto locale: `outputs/ci064green/local18-scalar-original-pair-root-v1/actual/root-report.json`. È una qualifica della diagnostica, non una correzione della memoria Linux né un miglioramento prestazionale del gioco. Restano invariati180s, heap/RSS400MiB, CPU2, log8MiB, zero skip e zero retry automatici. Il registro corrente466file/91unitari/132CLI non cambia.

## Trasporto del riferimento536 e confine lettura–compilazione

La CI125 completa132 fasi con131PASS e unFAIL nel gruppo3: sei callback si fermano sul medesimo hash del riferimento originale `native536-original-r6064.js`. Il file locale originale misura12491byte/hash90a46066; la sola conversione CRLF→LF produce12448byte/hashf8cb57c1, esattamente il valore osservato in CI. Un attributo Git specifico `-text` conserva ora quei byte originali anche nel checkout; il programma di riferimento, i29 callback e tutti gli oracoli restano invariati. Il blob effettivo nell'indice Git è confrontato byte per byte con l'originale. Il file completo passa29/29 in29971ms; il FAIL completo resta storico, senza attribuirgli un nuovo PASS132.

La CI126 conserva34/34 callback Linux riusciti ma RSS533588KiB contro409600: restaFAIL. Il secondo campionamento misura il punto subito dopo la lettura/validazione originale e prima del Buffer/compilazione VM già esistenti. Conserva soltanto scalari per32nomi, con primo/ultimo e argmax RSS reali; la normale funzione `run` conserva arità2 e una sola lettura/compilazione, senza nuove cache, GC, yield o modifiche agli argv. I campioni di fasi diverse non sono intervalli simultanei.

La nuova prova Windows del proprietario originale passa34/34 in155426ms, RSS342392KiB:87 profili Tail e18 locali, zero errori, log4621529byte entro8MiB e770input ricontrollati. Il processo originale e gli handle risultano chiusi. Rapporto: `outputs/ci064green/read-compile-scalar-original-pair-root-v1/audit.json`. Queste misure qualificano la diagnostica Windows; la causa e la correzione del superamento Linux restano aperte. Runtime, inventario e limiti sono invariati.

## Esperimento circoscritto sull'allocatore Linux

La CI127 conserva34/34 riusciti e RSS534596KiB: restaFAIL. I2784 intervalli abbinati fra campioni reali isolano un aumento RSS di103329792byte nella prima compilazione/esecuzione di `battle-sim.js`; prima dei18 callback locali il processo occupa già462204928byte. Il catalogo di soli metadati non sostituisce il simulatore del fixture Tail: MFX ne acquisisce realmente `GEN5.Session` durante il bootstrap, anche se il banco costruisce poi un proprietario manuale. Non introdurre Session fittizie né un ritorno undefined per aggirare questa dipendenza.

Il solo step Linux della coppia prova `MALLOC_ARENA_MAX=2`, documentato nel [manuale ufficiale glibc](https://sourceware.org/glibc/manual/2.39/html_mono/libc.html) come limite al numero delle arene dell'allocatore. È un'ipotesi sulla memoria nativa trattenuta, ancora da misurare: nessun miglioramento è già certificato. Il rapporto registra esplicitamente questa singola variabile. Restano identici tutti34 callback, programmi compilati, argv, GC esistenti,180s, heap/RSS400MiB e log8MiB; non si aggiungono cache, split o retry. La prova non cambia Windows, il runtime del gioco o la lettura del picco RSS effettivo.

L'esperimento CI128 è concluso:34 callback riusciti, picco487120KiB contro409600 e durata99053ms, quindi ancoraFAIL. Il rapporto conserva la variabile richiesta2; non sono stati rilevati gli eventuali override `GLIBC_TUNABLES` o la versione effettiva di glibc, quindi non attribuire causalmente la differenza dal picco precedente al solo numero di arene. L'impostazione sperimentale viene rimossa dal workflow; restano il rapporto del tentativo e il campo diagnostico della variabile. Non ripetere una ricerca arbitraria di quantità di arene sulla base di questo risultato. Il problema Linux resta aperto.
