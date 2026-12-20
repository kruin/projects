# WERKSTAND — publiek portaal

Datum: 2026-12-20. De private beheerstand blijft het centrale hervatpunt.

## Testersbeheer — 20 december 2026

- [TESTERS.md](TESTERS.md) legt de gemeenschappelijke cyclus voor deelnemers, testkandidaten, bevindingen, hertesten, intrekken en Q/T-overdracht vast. Private projectregisters voor 3B en Drievoet voorbereid.
- Bestaande projectbeperkingen en releaseprocedures blijven gelden. Geen extra testers uitgenodigd, geen rechten of productie-apps gewijzigd.
- Eerstvolgende stap: bij een concrete kandidaat de tester(s), scope, cases en deadline bevestigen; bij overige projecten private beheeromgeving vaststellen. Beveiligde Config → Testers-interface en feedbackinvoer nog niet geïmplementeerd.


## Actuele uitbreiding

- De openbare ingangen van 3B, Drievoet, GraphLite en dit portaal zijn bereikbaar gecontroleerd. Hun aanmelding en appgegevens blijven gescheiden.
- Gedeelde bron voor cookieloze bezoekmeting staat in `gebruik/`, met vaste inhoudshashes, privacyvoorkeuren en een beschermd overzicht via bestaande Supabase-projecttoegang. Feitelijke koppeling en starttijd per project staan in dat overzicht.
- OpenGraph blijft ongekoppeld zolang een werkend publieksadres niet geverifieerd is.
- Config → Beheerders en de overige gemeenschappelijke beheerfuncties blijven afzonderlijke ontwerp-/aansluittaken; deze meting verleent geen nieuwe beheerrechten.

## Eerdere stand

# WERKSTAND — publiek portaal

Datum: 2026-12-10. Dit is een openbare, geschoonde samenvatting. De private beheerstand is het centrale hervatpunt voor uitvoerders.

## Stand

- Centraal portaal met vier projecttegels bestaat; 3B-gebruikerslink aanwezig. Andere gebruikersroutes en beheerlinks nog niet aangesloten.
- GitHub Pages ingeschakeld; eerdere deployment van het bestaande portaal door GitHub als geslaagd gemeld.
- Gemeenschappelijke standaard gedocumenteerd in README.md, AGENTS.md, PROJECTEN.md, BEHEER.md en OVERDRACHT.md.
- Bestaande index.html en afzonderlijke projecten blijven ongewijzigd bij deze documentatiestap.
- Configureerbare projectlijst, gelijkwaardig beheer, opvolging, projectauthenticatie, synchronisatie en cachevernieuwing zijn vastgelegde eisen; implementatie en acceptatietests nog niet integraal bevestigd.

## Eerstvolgende stappen

1. Controleer de openbare projectadressen; inventariseer de afzonderlijke projecten en bestaande aanmelding, SVZ en config.
2. Ontwerp en test Config → Projecten en Config → Beheerders met veilige projectgrenzen, gelijkwaardige bevoegdheden en opvolging.
3. Verifieer per project sessiebehoud, data-isolatie, synchronisatie, conflictbehoud en onafhankelijke back-up/herstel.
4. Realiseer en test de automatische resourceversies en warm-cache upgrade in de publicatieprocedure.
5. Koppel alleen geverifieerde routes; behoud bestaande werking; publiceer na relevante regressies en expliciete goedkeuring.

Volg bij elke hervatting [AGENTS.md](AGENTS.md) en de private werkstand. Geen persoonsgegevens, interne toegangsdetails of vertrouwelijke operationele notities in dit bestand.


## Config → Testers — proefkandidaat (20 december 2026)
Een private interactieve proefkandidaat voor 3B en Drievoet is gebouwd met gesimuleerde projectkeuze, testopdrachten, resultaten en bevindingen; 17 kerncontroles geslaagd. Browserproef geblokkeerd door ontbrekende browserinstallatie. Geen echte aanmeldingen, rechten, gegevens of productiepublicatie. De private registers blijven leidend. Vervolg: browseracceptatie, geverifieerde projectrollen en gedeelde beveiligde opslag, uitnodigings-/intrekkings- en feedbackproeven voordat het portaal wordt gekoppeld.


## Testers — beveiligde opslag voorbereid (20 december 2026)
Een private SQL-proefkandidaat en acceptatieprotocol voor afzonderlijke projectopslag, revisieconflicten, audit en bevoegd beheer opgesteld. Geen database uitgerold of rechten gewijzigd. Browseracceptatie en serverproeven nog niet uitgevoerd wegens ontbrekende browserinstallatie en databaseverbinding. Eerstvolgende stap: geautoriseerde databaseverbinding herstellen, alleen-lezen bestaande projectrollen inventariseren en geïsoleerde testproeven uitvoeren. Bestaande private registers blijven leidend; geen nieuwe testers uitgenodigd.
