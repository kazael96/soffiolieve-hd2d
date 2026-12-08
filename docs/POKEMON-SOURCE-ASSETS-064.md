# Risorse e viste neutre del catalogo · 2 dicembre 2026

Verificati 147 record di specie/forma, 140 specie di base e 150 varianti grafiche, comprese le tre varianti femminili. Il perimetro rimane di 4.365 profili di lotta al limite 54. Questi conteggi non indicano che le animazioni siano tutte accettate.

## Basculin Forma Linearossa e Forma Lineablu

Con la tabella originale delle forme caricata, una sessione GEN5 di Basculin blu seleziona correttamente la grafica 699. Mancavano però `assets/pokemon/699-front.png` e `699-back.png`, mentre entrambi i banchi animati erano presenti. La candidata immutabile C25 conserva questo difetto storico.

Aggiunte ai sorgenti soltanto le due immagini statiche originali. Estrazione NCGR/NCLR da `a/0/0/4` della ROM IRBI fornita dall'utente, con il decoder originale: nessuna immagine generata o atlas animato usato come ritratto. Il controllo parallelo su Basculin rosso 550 coincide esattamente, byte PNG e pixel RGBA, con le risorse esistenti.

| File | Dimensioni | SHA-256 |
| --- | --- | --- |
| `699-front.png` | 52 × 35 | `cfce4a76ff435e5247337d7af9872d25b25939051dfe0b6b94780e36ecf5aeff` |
| `699-back.png` | 41 × 37 | `06d177f5cebb0e4a0b3f05ec4b6585e5ddd9e1956fdca61c3227c4a91ee1bfd5` |

Il file completo `tests/native-roster-assets064.test.cjs` passa 2/2 controlli: identità reali delle 150 varianti, presenza delle 300 immagini statiche e dei 300 banchi compositi, e disegno pixel per pixel delle due immagini blu attraverso la dichiarazione originale `Game.monster` quando il banco composito è dichiaratamente ancora in preparazione. Backend CPU Canvas, senza attestazione di comando effettivo, DOM/GPU o pubblicazione.

Provenienza, controllo RGBA, lettura visiva, adozione e prova completa sono conservati fuori dalla build in `outputs/ci064green/blue-basculin-static-assets-root-v1`. Ricevuta finale `completion-unit2-root.json`.

## Riferimenti neutri di tutte le varianti

Prodotte ed esaminate tutte le 300 viste, una posa neutra al tick 0 per ciascuna vista fronte/retro. Le identità provengono dalle sessioni GEN5 originali con adattatore delle forme; il disegno passa per `Game.monster` e R6 originali. Ogni PNG rimane disponibile e coincide con la propria cella nella tavola trasparente, verificata separatamente dalla tavola etichettata su fondo scuro.

Il catalogo è suddiviso esplicitamente in 30 lotti disgiunti: 00–07 con trasporto Canvas R3, 08–29 con Image decodificata R4. Nessuna specie o vista omessa. Tutti i proprietari risultano conclusi, risorse protette invariate e lease rilasciati. Non è un singolo esito della suite completa95.

I primi tentativi da 15 varianti e il lotto R3 08 restano FAIL per memoria. Nel controllo diretto del lotto 08, l'eliminazione della copia Canvas degli atlanti nel solo banco CPU riduce il massimo RSS osservato da 468.279.296 a 181.768.192 byte; tutti i dieci PNG rimangono identici byte per byte. Limiti invariati. Il dato non misura le prestazioni del gioco sul telefono.

Le tavole mostrano sorgenti integri, comprese appendici sottili, oggetti, ali, code, stagioni e differenze sessuali. La dimensione diagnostica comune esagera Tynamo e Stunfisk: non approva la scala relativa nelle lotte. Contrasto dei Pokémon scuri, appoggi, movimento, effetti, audio, comandi effettivi e dispositivi fisici richiedono le rispettive prove. La seconda lettura di root non è una revisione indipendente.

Rapporto e indice esterni: `outputs/ci064green/roster-learning-scope-root-v1/completion-neutral300-root.json` e `review-index.html`. Restano **0/147 record accettati integralmente**: questo passaggio conclude il controllo delle risorse e delle pose neutre, senza trasferire l'approvazione alle sequenze complete.
