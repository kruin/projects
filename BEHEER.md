# BEHEER — centraal en per project

## Centrale ingang

Kruinbeheer is de beoogde gemeenschappelijke beheeromgeving met Config → Projecten en Config → Beheerders. Binnen het toegekende bereik kan een beheerder alle projecten overzien of afzonderlijk openen: SVZ, config, gebruikers, code, data, tests, goedkeuring, publicatie, back-up en herstel. De openbare ingang is geen autorisatiesysteem. Beheerinterface en rechtenregistratie zijn nog niet aangesloten.

## Gelijkwaardige beheerders

| Bereik | Bevoegdheid binnen dat bereik |
| --- | --- |
| Alle projecten | Alle huidige en toekomstige projecten, gemeenschappelijke projectlijst en bevoegde opvolgers |
| Geselecteerde projecten | Volledig beheer van expliciet toegewezen projecten, inclusief gelijkwaardige opvolgers voor die projecten |

Binnen hetzelfde bereik gelden dezelfde bevoegdheden, inclusief toevoegen van gelijkwaardige opvolgers, wijzigen/intrekken van rechten, configuratie, code, data, goedkeuring, publicatie, back-up, herstel en overdracht. Geen permanente afhankelijkheid van de oprichter. Niemand delegeert buiten eigen bereik. Alleen geverifieerde bevoegde beheerders mogen rechten wijzigen; bescherm continuïteit van de laatste bevoegde eigenaar en leg wijzigingen controleerbaar privé vast.

Centrale registratie kent niet automatisch rechten toe op externe platforms. Eigenaarschap, repositorytoegang, projectopslag en uitvoeringsdiensten afzonderlijk controleren en zo nodig overdragen. Zie [OVERDRACHT.md](OVERDRACHT.md). Geen echte identiteiten, toegangsdetails of interne beveiligingsconfiguraties publiceren.

## Versiebeheer, regressie en publicatie

1. Leg bronversie, opdracht en regressiecriteria vast; bouw een identificeerbare testkandidaat, maak herstelbare back-up waar nodig.
2. Test bestaande en nieuwe functies, projectisolatie, aanmelding, data-integriteit, desktop/mobiel en warm-cache upgrade. Leg werkelijke resultaten vast.
3. Laat de bevoegde beheerder exact de kandidaat goedkeuren. Goedkeuren, back-up en publiceren zijn afzonderlijke acties.
4. Promoveer dezelfde kandidaat zonder herbouw; behoud projectdata en overige projecten. Controleer gepubliceerde versie, portaal en routes.
5. Bij falen: stop verdere publicatie, behoud bewijsmateriaal privé en herstel gecontroleerd naar bekende goede versie. Herstel van code en data zijn afzonderlijke expliciete beslissingen.

## Back-up en herstel

Bewaar onafhankelijke versiegebonden code- en databack-ups per project. Gebruik echte herstelbare databaseback-ups waar een database wordt beheerd; gebruikers-export is niet automatisch een databaseback-up. Vertrouwelijke data, herstelmaterialen en interne artifacts blijven privé. Leg versie, integriteitscontrole, datum en hersteltest vast. Voer herstelproeven uit op geïsoleerde kopieën en verifieer data en gebruikersfunctionaliteit vóór overschakelen. Bewaar voorafgaand herstelpunt; verlies geen nieuwere gegevens door stil terugrollen.

## Automatische cachevernieuwing — release-eis

Bij elke release gewijzigde browserresources automatisch uniek identificeren met release-ID of inhoudshash, inclusief CSS, scripts, dynamische imports, config en data. HTML en eventuele service-worker/update-manifesten revalideren. Voorkom gemengde releases; behoud lokale gebruikersdata en geldige sessies. Controleer automatisch verwijzingen op ontbrekende of verouderde resource-ID's. Test gewone heropening of F5 met eerder gevulde cache; blokkeer publicatie bij falen. Ctrl+F5 is geen gebruikersvereiste.

Dit is een verplichte standaard, geen bewijs dat alle pipelines al zijn aangepast. Huidig portaal bevat alleen inline HTML/CSS; toekomstige externe resources moeten aan de standaard voldoen.

## Config → Testers

Volg [TESTERS.md](TESTERS.md). Eén gedeelde private registratie per project; bevoegde beheerders beheren deelnemers, testopdrachten, bevindingen en hertests. Testers zijn geen beheerders en krijgen uitsluitend projectgebonden testtoegang. Handmatige registers zijn de eerste werkroute; centrale beveiligde beheerinterface en feedbackinvoer moeten nog worden aangesloten en getest. Bestaande projectbeperkingen en afzonderlijke goedkeuring/publicatie blijven van kracht.
