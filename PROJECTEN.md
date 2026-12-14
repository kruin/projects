# PROJECTEN — zelfstandige toepassingen

Elk project behoudt eigen identiteit, aanmelding, opslag, instellingen en publicatiecyclus. Geen fysieke samenvoeging van databases zonder inventarisatie, geslaagde herstelproef en expliciet migratiebesluit.

## Publieke projectlijst

| Project-ID | Naam | Gebruikersingang in huidig portaal | Beheerroute |
| --- | --- | --- | --- |
| 3b | 3B · Drieband | [Open](https://kruin.github.io/3b/) | Nog niet gekoppeld |
| drievoet | Drievoet | [Open](https://kruin.github.io/drievoet/) | Nog niet gekoppeld |
| graphlite | GraphLite | [Open](https://kruin.github.io/graphlite/) | Nog niet gekoppeld |
| opengraph | OpenGraph | Nog te bevestigen | Nog niet gekoppeld |

De tabel weerspiegelt de bestaande portalcode, niet de beschikbaarheid van alle zelfstandige apps. Geen adressen raden of activeren zonder controle.

## Configureerbare lijst — ontwerp

Beheer via Config → Projecten. Een project heeft stabiele ID, naam, omschrijving, volgorde, zichtbaarheid, status en geverifieerde openbare gebruikers-URL. Toevoegen, wijzigen, ordenen en deactiveren zonder projectcode of data te verwijderen. Valideer unieke ID's, geldige HTTPS-adressen en ontbrekende routes. Alleen een geschoonde openbare weergave van de lijst gaat naar de publieke client; private metadata, rollen en interne adressen blijven privé. De huidige HTML is statisch. Configuratiewijzigingen afzonderlijk testen en publiceren.

## Projectauthenticatie

- Een account of sessie in project A verleent niet automatisch toegang tot B. Controleer geldigheid en rechten serverzijdig per project.
- Behoud geldige sessies per browser/apparaat over releases heen. Toon bij geldige sessie dat opnieuw aanmelden niet nodig is; verberg het overbodige aanmeldformulier. Op een nieuw apparaat is eerste aanmelding vereist. Afmelden en accountwissel expliciet.
- Het publieke portaal verzamelt geen wachtwoorden, aanmeldcodes of toegangstokens. Zichtbaarheid van knoppen of routes verleent geen rechten.
- Gebruik afzonderlijke geverifieerde identiteiten; geen gedeelde credentials. Projecten en externe diensten toetsen eigen toegang.

## SVZ en config

SVZ (stand van zaken) en persoonlijke config per project en gebruiker. Geautoriseerde projectopslag is leidend; apparaat is werklaag. Synchroniseer bij openen/terugkeer en opslaan, niet bij elke tussenbeweging. Behoud offline concepten; controleer versies bij schrijven, maak conflicten zichtbaar en voorkom stil overschrijven. Scheid officiële waarden, persoonlijke waarden, berekende waarden en goedkeuringen. Bekeken is niet geklaard.

Gemeenschappelijke modules hergebruiken zonder verplichte gelijktijdige appreleases. Implementatie en acceptatie per project vaststellen.

## Bezoekersgegevens

[Beschermd overzicht](https://kruin.github.io/projects/gebruik/) via bestaande Supabase-projecttoegang. Alleen gekoppelde openbare ingangen tellen; OpenGraph blijft ongekoppeld zolang een werkend publieksadres niet geverifieerd is. Geen gedeelde appaccounts of persoonsgegevens in de telling.
