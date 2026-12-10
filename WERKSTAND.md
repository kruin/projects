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
