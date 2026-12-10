# Soffiolieve HD-2D — 0.64

Un progetto amatoriale di **Pokémon Nero** per browser, con ambienti HD-2D e
risorse originali convertite dalla ROM fornita per lo sviluppo.

I sorgenti collegano il percorso fino alla Lega e al primo finale della storia, comprese la
cattura di Reshiram e le lotte con N e Ghecis. Non comprende il postgame.
I [criteri della revisione](docs/START-MENU-058.md) distinguono i controlli richiesti dalla
distribuzione. Il [manifest pubblico](https://kazael96.github.io/soffiolieve-hd2d/build.json)
indica la versione effettivamente servita da Pages.

La0.64 consolida le correzioni delle animazioni e dei menu di battaglia.
Il [repertorio di Petilil e i criteri di consegna](docs/PETILIL-064.md)
distinguono le prove della specie dalla revisione ancora aperta degli altri Pokémon.

Il percorso comprende Soffiolieve, Quattroventi, Levantopoli, Zefiropoli,
Austropoli, Sciroccopoli, Libecciopoli, Ponentopoli, Mistralopoli e Boreduopoli,
con gli itinerari e gli eventi principali che conducono alla Lega e al Castello
di N. Il limite cresce con le sfide native: 50 per i Superquattro, 52 per N e
54 per Ghecis. I livelli e l’esperienza già superiori nei vecchi salvataggi
vengono conservati.

[Gioca alla demo](https://kazael96.github.io/soffiolieve-hd2d/)

## Regole permanenti di sviluppo

Demo e versione completa seguono gli [standard vincolanti A–H](docs/DEVELOPMENT-RULES.md): continuità degli NPC fino al prossimo evento, fedeltà HD-2D, sfondi e presenze ambientali, animazioni Pokémon–mossa e reazioni su entrambi i lati, audio sincronizzato, comandi/menu, salvataggi e regressioni. La candidata del primo finale estende la copertura numerica a 4.365 coppie Pokémon–mossa su 147 record di specie/forme, comprese le specie degli avversari. Ottenibilità, livelli ed evoluzioni conservano vincoli distinti; la presenza di un avversario non rende automaticamente catturabile la sua specie. [Inventario del primo finale](docs/FIRST-ENDING-053.md) e [prove e limiti](docs/QA-053.md). Le istruzioni operative sono in [AGENTS.md](AGENTS.md); ogni PR usa la [checklist di consegna](.github/PULL_REQUEST_TEMPLATE.md).

## Primo finale

La0.53 comprende i quattro Superquattro, il Castello, il risveglio e
la cattura di Reshiram, N, Ghecis, crediti originali, salvataggio e FINE in
italiano. Mantiene sfondi legati al luogo, animazioni dei due lati della lotta,
audio originale, menu, velocità ×1/×2/×4 e riavvio con conferma. Le prove devono
riferirsi alla candidata effettiva prima della pubblicazione; i risultati di
componenti separati non certificano da soli tutta la campagna.

La0.54 aggiunge il Pokémon che compie le MN nel mondo:60 profili di Taglio,
16 di Volo e29 di Surf, comprese le forme compatibili. Comprende corpo,
salita/discesa, contatto, nuoto, decollo, atterraggio e richiamo; conserva
permessi, PP, coste e undici destinazioni native della storia principale.
[Matrice e origine delle animazioni](docs/FIELD-HMS-054.md).

La 0.55 sostituisce i gesti condivisi con 105 sequenze esclusive per coppia
Pokémon/forma–MN: preparazione, azione e recupero con ordine dei gesti distinto.
Le parti originali sono articolate mediante mappe specifiche del campo,
verificate sulle due viste native. [Matrice delle coreografie](docs/FIELD-HMS-055.md)
e [prove della candidata](docs/QA-055.md) distinguono implementazione, verifica
grafica e distribuzione effettiva.

La0.56 aggiunge l'introduzione con Aralia, scelta ragazzo/ragazza e nome con
tastiera italiana. L'identità segue il protagonista in campo, bicicletta,
MN, Interpoké e scheda Allenatore; le partite precedenti conservano nome e
progressi. Per rivedere l'introduzione usare Ricomincia, dopo la conferma.
Volo alza temporaneamente la camera per mostrare la salita anche vicino ai
tetti; Taglio, Volo e Surf conservano le pose anche a×4 con FPS bassi.
Sono corretti il recupero delle transizioni Surf e le tracce native di
visibilità/texture delle medaglie. [Introduzione e adattamenti](docs/INTRODUCTION-056.md),
[presentazione delle MN](docs/FIELD-PRESENTATION-056.md) e
[prove della candidata](docs/QA-056.md) precisano perimetro e verifiche.


## Storico delle prime versioni

La 0.48 prosegue fino all’arrivo a Libecciopoli: N e ruota panoramica, palestra di Camelia con carrelli e scambi, Medaglia Volt/MT72, Percorso 5 con Nardo e lotta in coppia, ponte mobile e confronto con Rafan. Limite di allenamento 30, con conservazione dei livelli superiori nei salvataggi precedenti. Nuovi incontri, sette contesti di lotta e coreografie sui due lati; 849 coppie su 58 specie/forme predisposte. Inventario, adattamenti e attività escluse in [NIMBASA-DRIFTVEIL-048.md](docs/NIMBASA-DRIFTVEIL-048.md), matrice in [SPECIES-MOVES-048.md](docs/SPECIES-MOVES-048.md), prove in [QA-048.md](docs/QA-048.md).

La 0.47 aggiunge Percorso 4, sfida con Komor e chiamata di Aralia, dieci Ultra Ball al varco, arrivo a Sciroccopoli, Team Plasma, Bicicletta e Centro Pokémon. Sandile, Darumaka e Scraggy sono catturabili sulla sabbia scura; forme native di Basculin, nuovi fondali, tempesta di sabbia e musiche stagionali conservano le regole del luogo. Limite 25. Teatro Musical, luna park e palestra di Camelia proseguiranno nel capitolo successivo. Inventario in [ROUTE4-NIMBASA-047.md](docs/ROUTE4-NIMBASA-047.md), prove in [QA-047.md](docs/QA-047.md).

La 0.46 aggiunge le strade di Austropoli, il recupero del Pokémon di Belle dal Team Plasma, il covo, la palestra di miele di Artemisio e la sfida con Belle dopo la terza medaglia. Aggiunge evoluzioni delle tre scimmiette con pietre, MT70/76, coreografie e fondali legati ai nuovi luoghi, mantenendo il limite 25. Geometria della città e risorse della palestra si caricano quando servono. Inventario, confini e adattamenti in [CASTELIA-046.md](docs/CASTELIA-046.md); prove in [QA-046.md](docs/QA-046.md).

La 0.45 riprende automaticamente i caricamenti interrotti di scene, modelli, menu, lotte ed evoluzioni. Attende il ritorno della connessione o della scheda in primo piano e mantiene in attesa la stessa operazione: non riavvia eventi o combattimenti. Dopo tentativi limitati resta disponibile «Riprova»; durante il recupero puoi anticiparlo con «Riprova ora». Le immagini già presenti nel pacchetto possono essere riutilizzate anche senza rete, senza dichiarare l’intera demo disponibile offline. Comportamento, prove e limiti in [RECOVERY-045.md](docs/RECOVERY-045.md).

La 0.44 riduce il lavoro iniziale preparando geometria e texture della scena attiva, con tutti i fotogrammi dei personaggi necessari. Carica i dettagli dei menu quando servono, riutilizza le immagini decodificate con una cache limitata e prepara l’interfaccia di lotta quando una lotta è imminente. Mantiene coperti i cambi mappa incompleti e permette di riprenderli con «Riprova»; annullare un menu durante il caricamento non lo riapre in seguito. Analisi, misure e limiti in [PERFORMANCE-044.md](docs/PERFORMANCE-044.md); prove della candidata e stato della consegna in [QA-044.md](docs/QA-044.md).

La 0.43 aggiunge museo, biblioteca e palestra di Aloé, furto e recupero del Teschio, Bosco Girandola, Ponte Freccialuce e arrivo ad Austropoli. Porta il limite a 25, gestisce le evoluzioni per livello e amplia animazioni, menu, strumenti e risorse del Pokédex. Inventario e adattamenti in [NACRENE-CASTELIA-043.md](docs/NACRENE-CASTELIA-043.md); la matrice delle coreografie è in [SPECIES-MOVES-043.md](docs/SPECIES-MOVES-043.md). Non equivale al completamento di tutte le strade o della palestra di Austropoli.

La 0.42 prosegue lungo il Percorso 3, l’asilo e la Grotta Minerale fino a Zefiropoli, con lotte in doppio, Komor alleato, nuove specie, MT46, Centro Pokémon e incontro con N. Il limite resta 15. Museo, palestra di Aloe e Bosco Girandola sono il confine del prossimo capitolo. Inventario e adattamenti in [ROUTE3-NACRENE-042.md](docs/ROUTE3-NACRENE-042.md) e [SPECIES-MOVES-042.md](docs/SPECIES-MOVES-042.md).

La 0.41 migliora la Borsa in battaglia (icone originali, quantità, margini, pagine e ritorno alla selezione), corregge i volti Interpoké di Komor e Alcide e permette di parlare con Komor prima del comizio. Raggruppa gli script, gli stili e le immagini iniziali per ridurre le richieste, prepara in anticipo il tutorial di cattura e corregge un’attesa infinita causata da un camminatore non presente sul campo. Prove e limiti in [QA-041.md](docs/QA-041.md).

La 0.40 aggiunge scuola, regalo del Pokémon complementare, palestra con tre tende, allenatori e Capopalestra scelto dallo starter, Medaglia Tris e MT83. Seguono Zania, MN01 Taglio, Munna e Team Plasma al Cantiere dei Sogni, restituzione del Fumonirico e traguardo C-Gear offline. Nuove animazioni personalizzate per le specie aggiunte, su entrambi i lati. Inventario e adattamenti in [STRIATON-DREAMYARD-040.md](docs/STRIATON-DREAMYARD-040.md) e [SPECIES-MOVES-040.md](docs/SPECIES-MOVES-040.md).

La 0.39 aggiunge Percorso 2, chiamata della mamma e Scarpe da Corsa, tre allenatori, nuova sfida con Belle, Purrloin catturabile, strumenti originali e Centro Pokémon di Levantopoli. Conserva le animazioni precedenti, aggiunge il repertorio di Purrloin e verifica le chiamate Interpoké nei tre formati. Inventario e limiti in [ROUTE2-STRIATON-039.md](docs/ROUTE2-STRIATON-039.md) e [SPECIES-MOVES-039.md](docs/SPECIES-MOVES-039.md).

La 0.38 aggiunge un audit delle collisioni, delle ricariche durante gli spostamenti e degli input ripetuti. Corregge celle vuote bloccate da NPC futuri, ripresa delle porte dopo ricarica e rimozione erronea di residenti in attesa; isola i record di viaggio non validi e permette di riprovare i caricamenti falliti di menu, font e Borsa. Prove e limiti in [DEEP-AUDIT-038.md](docs/DEEP-AUDIT-038.md).

La 0.37 corregge gli itinerari di Aralia, Komor e Belle verso gli eventi successivi e consente di parlare all’infermiera attraverso il bancone del Centro Pokémon, anche dopo una ricarica. Resta compatibile con i salvataggi precedenti. Dettagli in [CITY-CONTINUITY-037.md](docs/CITY-CONTINUITY-037.md).

La 0.36 completa83 coppie Pokémon–mossa della partita: tutti i livelli delle cinque specie ottenibili, tutorial, avversari e Scontro. Mantiene le21 animazioni precedenti e ne aggiunge62 con pose anatomiche, effetti originali e reazioni sui due lati. Inventario e limiti in [SPECIES-MOVES-036.md](docs/SPECIES-MOVES-036.md).

La 0.35 estende la storia fino al Percorso 2, conserva i salvataggi 0.34 e aggiunge interni, personaggi, servizi, fondale urbano, Purrloin e musica originale. Inventario e limiti in [QUATTROVENTI-035.md](docs/QUATTROVENTI-035.md).

La 0.34 riporta Aralia al laboratorio anche dai vecchi salvataggi, riduce le attese a basso framerate e verifica tutte le 19 animazioni personalizzate anche nei turni degli avversari. Dettagli in [docs/ROUTE-BATTLES-034.md](docs/ROUTE-BATTLES-034.md).

La 0.33 corregge il caricamento delle immagini, elimina i ripieghi bianchi in caso di errore, consente di riprovare e ripristina ripetutamente la grafica senza perdere lo stato. Controlli e limiti in [docs/STABILITY-033.md](docs/STABILITY-033.md).

La 0.32 aggiunge ↺ Ricomincia con conferma e controllo diretto ×1/×2/×4 (tasto F), senza aprire le Opzioni. Corregge la riscrittura del vecchio salvataggio durante il riavvio. Dettagli in [docs/DEMO-CONTROLS-032.md](docs/DEMO-CONTROLS-032.md).

La 0.31 corregge luce degli interni, giunzioni dei tasselli degli sprite, gestione delle interruzioni grafiche/audio su mobile e navigazione touch/tastiera dei menu. Prove, cause accertate e limiti in [docs/BUGFIXES-031.md](docs/BUGFIXES-031.md).

La 0.29 aggiunge le quattro coppie di Patrat: Azione, Fulmisguardo, Morso e Pazienza, con parti originali articolate, incisivi, concentrazione persistente e fasi di accumulo/attesa/rilascio guidate dagli eventi del motore. Studio: `?patrat=1`. Matrice15/19 e prove in [docs/SPECIES-MOVES-029.md](docs/SPECIES-MOVES-029.md).

La 0.28 aggiunge le tre coppie di Oshawott: Azione, Colpocoda e Pistolacqua, con movimenti delle parti originali, perni del collo e delle zampe, getto dal muso e spruzzi. Studio: `?oshawott=1`. Matrice11/19 e prove in [docs/SPECIES-MOVES-028.md](docs/SPECIES-MOVES-028.md).

La 0.27 rifinisce Braciere di Tepig: preparazione ed espulsione più leggibili, tre raffiche di braci con scie irregolari, origine fissata al muso al momento del lancio, scintille e piccolo sbuffo all’impatto. Dettagli in [docs/EMBER-027.md](docs/EMBER-027.md).

La 0.26 aggiunge le quattro coppie di Tepig: Azione, Colpocoda, Braciere e Segugio, con gesti delle parti originali, muso articolato, braci e ricerca olfattiva. Studio: `?tepig=1`; quello di Snivy resta disponibile. Matrice 8/19 e verifiche in [docs/SPECIES-MOVES-026.md](docs/SPECIES-MOVES-026.md).

La 0.25 introduce coreografie personalizzate di Snivy per Azione, Fulmisguardo, Frustata e Avvolgibotta: parti del corpo originali, preparazione, esecuzione, recupero e percorsi delle liane. Studio interattivo: `?snivy=1`. Copertura e limiti in [docs/SPECIES-MOVES-025.md](docs/SPECIES-MOVES-025.md).

La 0.24 mostra insieme Patrat e Lillipup nella fascia lontana del Percorso1 e corregge il taglio degli sprite ambientali: canvas più ampio, piedi vincolati al suolo e punti liberi della scena. Sono le due specie selvatiche disponibili nella demo. Audit dei cicli animati e limiti in [docs/BATTLE-AMBIENT-024.md](docs/BATTLE-AMBIENT-024.md).

La 0.23 arretra e riduce i Pokémon ambientali, mantenendoli lontani dai due combattenti. Verifica della separazione e limiti in [docs/BATTLE-AMBIENT-023.md](docs/BATTLE-AMBIENT-023.md).

La 0.22 migliora i Pokémon ambientali del Percorso1 con animazioni di attesa originali, riferimento dei piedi opaco, ombre sul suolo, scala più leggibile e occlusione della vegetazione. Rimane una presenza per variante: Patrat sul sentiero e Lillipup nell’erba. Dettagli in [docs/BATTLE-AMBIENT-022.md](docs/BATTLE-AMBIENT-022.md).

La 0.21 corregge i Pokémon sospesi: piedi e ombre usano la proiezione del terreno e la stessa camera del fondale, con scala legata alla distanza. Esclude i margini trasparenti dal riferimento dei piedi e aggiorna gli ancoraggi di mosse e cattura. Verifiche in [docs/BATTLE-GROUND-021.md](docs/BATTLE-GROUND-021.md).

La 0.20 ricostruisce i tre fondali delle lotte effettive con geometria, materiali e UV originali: camera di Alcide in disordine, Percorso1 sentiero ed erba. Aggiunge presenze ambientali di Patrat e Lillipup, con profondità e occlusione reali. Inquadratura e luce sono adattate al combattimento HD-2D. Verifiche e limiti in [docs/BATTLE-BACKGROUNDS-020.md](docs/BATTLE-BACKGROUNDS-020.md).

La 0.19 introduce un HUD di lotta ispirato a Pokémon Nero, adattivo per telefono e desktop, e fondali HD-2D legati al luogo fisico di avvio. Conserva le texture originali degli ambienti e i menu nativi di Borsa e Squadra. Inventario: [docs/BATTLE-ENVIRONMENTS-019.md](docs/BATTLE-ENVIRONMENTS-019.md).

La 0.18 applica la regola delle uscite senza sparizioni visibili: i personaggi attraversano porte e scale; all’aperto continuano a camminare e vengono rimossi dalla visuale solo dopo due riscontri di invisibilità nel rendering. Conserva gli attori visivi durante il passaggio fra Soffiolieve e Percorso1 e nei salvataggi. Verifiche e limiti: [docs/ACTOR-EXITS-018.md](docs/ACTOR-EXITS-018.md).

La 0.17 completa il contesto della squadra in lotta con Scambia, INFO, MOSTRA MOSSE e dettaglio delle mosse, usando dati vivi della lotta. Corregge frecce e ripetizione della quantità, riordino del menu Y, selezione dei tipi, scorrimento della ricerca e composizione RGB555 di messaggi e habitat. Integra font, lampeggio e ritaglio originali della lista Pokédex e luminosità selettiva delle pagine. Usa i messaggi originali per mosse, statistiche, KO e stati comuni.

Verifiche e limiti: [docs/FEDELTA-017.md](docs/FEDELTA-017.md).

La 0.16 corregge gli elenchi e le sagome della ricerca Pokédex, la selezione combinata di due tipi, il grafico dei versi da PCM originale, le maschere habitat e il loro lampeggio. Aggiunge il pannello quantità originale della Borsa con comandi ±1/±10, il menu Y sullo schermo superiore con riordino e i font, gli stati e la pressione originali della squadra in lotta.

Le verifiche e i limiti della conversione sono in [docs/FEDELTA-016.md](docs/FEDELTA-016.md).

La 0.15 ricostruisce le schermate principali con fondi, font e controlli estratti dalla ROM italiana: Squadra, Borsa, Riepilogo, Opzioni, Scheda Allenatore, tastiera dei soprannomi, Salva e Pokédex con ricerca. Le lotte usano pannelli delle mosse, colori PP, cursori, Borsa e selettore squadra originali. I tasti touch A/B e la croce funzionano anche nei menu.

Prove, risorse certificate e differenze residue: [INTERFACES-015](docs/INTERFACES-015.md).

- Camera di Alcide, scelta fra Snivy, Tepig e Oshawott al livello 5.
- Lotte iniziali con Belle e Komor nell’ordine originale, con i rispettivi starter. Si prosegue anche perdendo.
- Mamma e Interpoké, casa di Belle, laboratorio di Aralia, Pokédex e Mappa Città.
- Partenza sul Percorso 1, dimostrazione di cattura con Minccino e Patrat, cinque Poké Ball.
- Incontri nell’erba alta, catture, squadra fino a sei Pokémon, esperienza e apprendimento per livello.
- Pozione della viandante, confronto delle catture e chiamata di Aralia, conclusione all’ingresso di Quattroventi.
- Interni e terreno convertiti dalla ROM italiana fornita dall’utente; sprite e motore della demo conservati.

La 0.14 esegue i programmi degli eventi e i dialoghi italiani originali del tratto,
con movimenti sincronizzati, camera riordinata/disordinata, scelta originale dello
starter, Interpoké animato, Pokédex e Mappa Città consultabili. Incontri, catture,
statistiche individuali, premi delle lotte e movimenti ambientali sono stati
confrontati con i dati e le routine IRBI.

**La fedeltà non è ancora completa.** Restano transizioni, effetti, interfacce e
altre differenze elencate in [docs/ORIGINAL-OPENING.md](docs/ORIGINAL-OPENING.md).

La 0.14 aggiunge apertura/chiusura delle porte, fumo nella camera e ricezione
animata del Pokédex con modelli, tracce scheletriche, trasparenze, particelle e
suoni estratti dalla ROM. I tempi assoluti e la proiezione delle particelle
richiedono ancora un confronto video con la console.

La 0.14 elimina gli elementi HUD aggiunti dal porting: il campo resta libero. Squadra, audio e salvataggi sono accessibili dal menu X (anche J); su touch restano i soli tasti A/B/X e la croce direzionale.

## Comandi e salvataggi

WASD/frecce: muovi; Shift: corri; E: parla, apri il regalo, usa porte e scale;
X/J: menu, salvataggio e impostazioni; V: messa a fuoco; +/−: zoom.
Il pulsante della squadra sceglie chi mandare in testa. Nei combattimenti sono
disponibili mosse, cambi, pozioni e, contro i selvatici, Poké Ball e fuga.
Il Laboratorio lotte rimane una prova separata e non modifica la squadra della storia.

Il salvataggio è locale al browser, ogni cinque secondi e dopo gli eventi, fuori
dalle lotte. Ricaricare durante una lotta ripristina il punto precedente.
La storia usa una nuova chiave: il salvataggio della 0.9 resta disponibile nei
dati del browser ma non viene interpretato come progressione di Pokémon Nero.
Le preferenze di visualizzazione vengono recuperate. Ricomincia richiede conferma.

## Build e pubblicazione

Il [collaudo approfondito](docs/DEEP-TESTING.md) aggiunge stress di input, salvataggi e combattimenti, riprese della storia e un collaudo grafico isolato per il browser. Comando completo: `node scripts/test-deep.cjs _site test-results/deep --python=python3`. I risultati automatici e quelli della GPU/browser rimangono distinti.

`src/` contiene i sorgenti pubblicati e i nuovi asset di questo tratto.
Gli asset precedenti e il simulatore `battle-sim.js` provengono dalla
[release v0.8](https://github.com/kazael96/soffiolieve-hd2d/releases/tag/v0.8).
La build verifica lo SHA-256 originale:
`2451b9f6531a90bcec395037624de300fa16a2e49f88becbe2701969a77176d6`.
I vecchi `site-part-*.zip` non sono usati. La ROM non è inclusa né richiesta per giocare.

```sh
curl -L --fail https://github.com/kazael96/soffiolieve-hd2d/releases/download/v0.8/soffiolieve-demo-v08.zip -o site.zip
node --test tests/*.test.cjs
python -m unittest discover -s tests -p 'test_*.py'
python scripts/build-site.py site.zip _site --native572-tail-partition064
node tests/check-built-site.cjs _site
node tests/check-story-runtime.cjs _site
python -m http.server 4174 --bind 127.0.0.1 --directory _site
```

Il flag `--native572-tail-partition064` è richiesto dal controller corrente di
Minccino: prepara le mappe delle parti native della coda, conservando i PNG
originali. Senza il flag la build si interrompe prima di creare il sito.

La destinazione della build deve essere nuova. Il workflow esegue i test,
controlla gli asset e il percorso e pubblica su GitHub Pages da `main`.
Gli URL JavaScript/CSS cambiano con il contenuto; `build.json` riporta versione,
revisione e hash. La patch storica `patches/fix-player-facing.py` resta conservata;
l’orientamento corretto è già incorporato nei sorgenti.

## Rigenerare i nuovi asset localmente

`tools/extract-opening.py` legge una ROM IRBI fornita localmente e usa
[apicula](https://github.com/scurest/apicula) per convertire i modelli.
Servono Python con `ndspy`, `numpy` e `Pillow`. Nessun eseguibile della ROM viene
copiato nel sito. Gli archivi intermedi restano in `_extract/`, esclusa da Git.

```sh
python tools/extract-opening.py --rom "percorso/Pokemon.nds" --apicula "percorso/apicula.exe" --output src --work-dir _extract
```

La 0.30 completa Lillipup (Azione, Fulmisguardo, Segugio e Morso), aggiunge reazioni anatomiche ai bersagli delle cinque specie e velocità x1/x2/x4 nelle Opzioni. Studio `?lillipup=1`, con bersaglio selezionabile. Matrice19/19 del perimetro livello10 e limiti in [docs/SPECIES-MOVES-030.md](docs/SPECIES-MOVES-030.md).

La0.59 aggiunge il lancio della Poké Ball di Aralia nella presentazione: [coreografia e prove](docs/ARALIA-RELEASE-059.md).

Al termine del discorso introduttivo la stessa Soffiolieve attraversa gli stili delle generazioni fino a Nero e alla versione HD-2D: [montaggio e limiti](docs/INTRO-HISTORY-059.md).
