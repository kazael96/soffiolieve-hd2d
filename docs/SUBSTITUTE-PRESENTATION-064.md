# Pokémon visibile dopo Sostituto · collaudo privato

Riproduzione del 2 dicembre 2026, tramite i comandi DOM originali e sessioni GEN5 originali, seed fisso `[1,2,3,4]`. Confronto: Azione → Azione e Sostituto → Azione. Nessun risultato del motore, PP, stato o fotogramma viene imposto.

Il descrittore `BattlePresentationOwners.read` trattava il Pokémon come alterato anche mentre tornava visibile per attaccare. Nel controllo normale Azione aveva il clock protetto in 41 disegni osservati; dopo Sostituto nessuno dei 21 disegni osservati aveva quel clock, pur mostrando correttamente la grafica 495. Danni, PP e turni erano corretti: il difetto riguardava la presentazione.

La proposta privata modifica un solo predicato in `game.js`: Sostituto impedisce l'ammissione del corpo normale quando il Pokémon non sta attaccando. Rimangono i blocchi di minimizzazione, occultamento ed esaustione. Il pupazzo visibile continua a essere distinto dal corpo originale. L'inversa ripristina esattamente il sorgente precedente; gli altri cinque sorgenti della proposta cumulativa restano identici.

## Prove concluse

- Due callback UNIT completi: inversa esatta e 32 combinazioni di ruolo, Sostituto, attacco e altri blocchi, con identità GEN5 e banchi R6 originali decodificati. Il precedente conteggio atteso 64 era un errore aritmetico del nuovo banco; il FAIL è conservato, con matrice e controlli funzionali invariati.
- Attaccante P1, tre formati e ×1/×2/×4: nove coppie formato/velocità, 36 turni nativi, 18 seconde Azioni osservate e 36 PNG di arena esaminati. Il clock resta presente dopo Sostituto. PS, PP, danni e log coincidono con il confronto precedente, salvo i timestamp di parete. Audio abilitato nel browser ma uscita muta, zero errori registrati.
- Attaccante P2 con IA originale: riprodotto il difetto anche sul Pokémon avversario (38 disegni protetti nel controllo, 0/20 dopo Sostituto). La stessa correzione passa nove coppie formato/velocità, 36 turni e 36 PNG interi esaminati. L'IA sceglie spontaneamente Sostituto e poi Azione; nessuna scelta avversaria, PP o risultato viene imposto. PS, PP, danni e log restano identici al confronto precedente salvo i timestamp. Nel primo confronto corretto i disegni protetti sono 38 nel controllo e 37 dopo Sostituto; nessun disegno del corpo normale è classificato come alterato.
- Conservati i tentativi del banco: il primo puntava al builder privato precedente e non trovava il nuovo pulsante; un controllo prima dell'apertura del browser ora rifiuta quel caso reale. Le esportazioni a più velocità sovrascrivevano i PNG omonimi: esiti nativi PASS conservati, senza accettazione dell'intera matrice grafica. Nomi distinti e controllo successivo all'esportazione richiedono ora 8/8 o 12/12 PNG.
- Il file originale dei 28 callback QA resta invariato; tre controlli aggiuntivi portano la qualifica privata del banco a 31/31. Questo conteggio è distinto dai 31 controlli del clock e dalla suite completa95.

Ricevute esterne in `outputs/ci064green/snivy-substitute-followup-root-v1`: `causal-red-evidence-root.json`, `completion-pilot-root.json`, `completion-p1-nine-root.json`, `causal-p2-red-evidence-root.json`, `completion-p2-nine-root.json`, `completion-both-roles18-root.json`. Il totale mirato è 18 coppie ruolo/formato/velocità, 72 turni e 72 PNG di arena. Qualifica del banco in `outputs/ci064green/snivy-extra-native-command-qa-root-v19/whole31-unit-r19` e `snivy-extra-native-command-qa-root-v20/whole31-unit-r20`. Pacchetto diagnostico `896f01d81c965bcb`: 399 programmi, 394 invariati rispetto alla base C25, cinque sostituzioni dichiarate. È distinto da una build standard e dalla pubblicazione.

## Lavoro ancora aperto

La prova DOM P2 è conclusa nei tre formati e alle tre velocità; la query nativa originale rimane conservata insieme al confronto fallito. Le carte di revisione conservano ogni cella RGBA intera alla risoluzione esportata, senza ritaglio o ridimensionamento. Le schermate dell'interfaccia di collaudo non certificano l'HUD del gioco.

L'ammissione esplicita dei cinque sorgenti è preparata in `outputs/ci064green/snivy-five-source-admission-root-v1`: cinque callback completi PASS, inversioni esatte, rifiuto di codice estraneo e rollback, composizione con tutti i contratti storici, 30 degli altri 35 ruoli sorgente invariati e riferimenti nativi immutati. È una prova delle guardie, non una revisione grafica aggiuntiva. Il collegamento privato ai controlli del provider è in collaudo separato; nessun pin viene aggiornato senza una migrazione dichiarata e reversibile.

Gli attacchi contro un pupazzo avversario, le altre mosse dopo Sostituto, le transizioni continue corpo/pupazzo, la revisione normale/rallentata, l'ascolto e Android fisico rimangono distinti. Rimangono 0/147 record accettati integralmente.

## Integrazione nei sorgenti di sviluppo · 2 dicembre2026

Adottati esattamente i cinque programmi qualificati e la migrazione esplicita: 19 file, 13 aggiornati e sei aggiunti, con copie precedenti e inversa in `outputs/ci064green/snivy-five-canonical-adoption-root-v1`. Passano i 15 callback dell'ammissione finale, i dieci del provider, i 31 del clock e i 29 di geometria/recupero. Il confronto ambientale conserva tutti i 32 casi e 2340 coppie RGBA, con R6 originale e limiti invariati. Il primo tentativo ambientale rifiutava correttamente la mutazione, ma il nuovo messaggio non rispettava il diagnostico atteso; conservato il FAIL, ripristinata la frase richiesta senza cambiare alcuna asserzione o dato.

Il test permanente `battle-visible-body064.test.cjs` fallisce sul Game precedente e passa su quello corretto: 32 stati di presentazione nei due ruoli, identità GEN5 reali e banchi originali decodificati. Non impone alcun turno nativo. Eseguito insieme ai due callback del catalogo/fallback in un unico processo: 3/3 PASS, picco RSS osservato 223514624 byte.

Le due nuove regressioni aggiungono un solo processo al registro: 430 file, 55 fasi unitarie e 96 CLI totali. Le 54 precedenti assegnazioni restano esattamente identiche. Il file completo dello scheduler conserva nove callback precedenti e ne aggiunge tre: RED 9 PASS/3 FAIL sullo scheduler precedente, GREEN 12/12 sul nuovo, per Windows/Linux e Node22/24. Nessun budget viene aumentato. L'adozione è locale: C26, suite96 completa e pubblicazione rimangono da eseguire.
