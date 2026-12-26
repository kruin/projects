# OVERDRACHT — continuïteit en opvolging

Doel: iedere toekomstige bevoegde beheerder kan zelfstandig voortzetten, zonder persoonlijke chatgeschiedenis, lokale computer of medewerking van de oprichter nadat de overdracht is voltooid.

## Volledige overdracht

- Documenteer per project functie, actuele versies, bouw- en testprocedure, publicatieroute, gegevensbeheer, back-up/herstel en open punten. Operationele details uitsluitend privé.
- Stel een opvolger aan binnen alle projecten of expliciet geselecteerde projecten. Laat de opvolger via eigen geverifieerd account uitnodiging en rechten accepteren. Gelijkwaardig betekent dezelfde bevoegdheden binnen het toegewezen bereik, inclusief aanstellen van volgende gelijkwaardige opvolgers.
- Inventariseer en verifieer afzonderlijk de benodigde rechten en eventueel eigenaarschap bij GitHub, projectopslag/databases, ChatGPT en overige diensten, inclusief publicatie, herstel en beheer van dienstafhankelijkheden. Centrale projectrol is geen automatische externe autorisatie.
- Laat de opvolger onafhankelijk lezen, schrijven binnen een veilige testscope, een kandidaat controleren, goedkeuren, publiceren in een veilige testomgeving en herstel beproeven. Verifieer ook het kunnen aanstellen van opvolgers binnen het bereik. Leg bewijzen en resterende platformbeperkingen privé vast.
- Voltooi overdracht pas na geverifieerde acceptatie, hersteltoegang en continuïteit. Trek oude rechten zo nodig pas daarna in; bescherm de laatste bevoegde eigenaar. Deel geen wachtwoorden of tokens. Herconfigureer persoonlijke koppelingen via de daarvoor bestemde diensten.

Overdracht is pas geslaagd wanneer de opvolger de werkzaamheden en benodigde externe bevoegdheden daadwerkelijk zelfstandig kan voortzetten. Ontwerp alleen is geen bewijs.

## Gedeelde werkwijze Q en T

Q en T werken via eigen accounts en verbindingen op dezelfde geautoriseerde projectbronnen. Git en de actuele private werkstand vormen het gedeelde geheugen. Lees bij elke hervatting de in [AGENTS.md](AGENTS.md) genoemde documenten, controleer branch en head, leg actieve taak vast en voorkom parallel schrijven aan dezelfde taak. Checkpoints, tests, besluiten, blokkades en concrete volgende stap zijn verplicht. Bij conflict niet overschrijven; eerst afstemmen. Een eventuele onderbreking mag niet leiden tot een verzonnen testresultaat.

Werkelijke toegang en bevoegdheid van elke uitvoerder moeten afzonderlijk worden bevestigd. Identiteiten, uitnodigingen, toegangsproeven en interne rechtenadministratie blijven privé.

## Copilot — 22 december 2026

De [startinstructie](COPILOT-START.md) en repositorybrede [.github/copilot-instructions.md](.github/copilot-instructions.md) maken het projectgeheugen bruikbaar voor GitHub Copilot. Geen overdracht van persoonlijke chatgeschiedenis, automatische rechtenverlening of externe dienstauthenticatie. Selecteer de relevante repository als context; laat eerst de huidige werkstand en exacte volgende stap terugmelden. Bevoegde private beheerders bewaren volledige operationele checkpoints in hun project; publiek uitsluitend deze geschoonde route.

## Platformonafhankelijke overdracht — 23 december 2026

ChatGPT, Codex en Copilot werken op dezelfde geautoriseerde GitHub-repositories. Q/T is een accountwissel, geen project- of platformwissel. Chats, persoonlijke herinneringen, lokale wijzigingen, externe logins en lopende processen worden niet automatisch meegenomen. Kies een uitvoerder met de benodigde toegang en mogelijkheden.

### Checkpoint en hervatcontract

Per project is er één actuele werkstand in de bestaande beheerbron (GraphLite: PROJECT_STATE_CURRENT.md; andere projecten: bestaande WERKSTAND.md of actuele vastgelegde projectstatus). Een openbare samenvatting dient slechts als ingang. Registreer bij start en ieder betekenisvol checkpoint op de actieve branch, met inachtneming van privacy:

- datum, project, taak/issue-ID of concrete opdracht, acceptatiecriteria, status (actief / gepauzeerd / geblokkeerd / gereed voor beoordeling / afgerond);
- actieve schrijver en overdrachtsrichting (platform en Q/T alleen waar privé passend);
- repository, branch, uitgangscommit en laatste bruikbare codecommit; PR-link indien aanwezig;
- keuzes, relevante bestanden, gewijzigde onderdelen; links naar versiegebonden bron en geautoriseerde artifacts met integriteitscontrole indien nodig;
- werkelijk uitgevoerde tests met exacte kandidaat, resultaten en bewijs; niet-uitgevoerde tests apart;
- beperkingen, externe toegangsbehoefte (nooit een sleutel), risico's, open punten en één exacte volgende handeling;
- publicatiestatus: test / beoordeling / goedkeuring / productie gescheiden.

Bij vertrek (ook 'overdracht', 'qt', 'tq' of wisselen van platform): stop verdere wijzigingen, commit en push bruikbaar werk en werkstand op de actieve branch. Verifieer de GitHub-head en geef directe branch/PR- en werkstandlinks. Meld alleen-lokaal werk en onbereikbare artifacts expliciet. Neem bij abrupte limiet het laatste verifieerbare checkpoint als basis; reconstrueer ontbrekend werk niet als feit.

Bij aankomst: lees centrale en lokale AGENTS, werkstand en projectgeheugen op die branch. Vergelijk GitHub-head met checkpoint; neem niet stilzwijgend een andere branch, oude ZIP of publieke kopie. Meld wat aantoonbaar is, ontbrekende toegang en exacte vervolgstap. Bij afwijkend head of actieve ander: stem af, geen overschrijven of force-push. Pas daarna op opdracht doorgaan.

### Acceptatie van een platformwissel

1. Bevoegde uitvoerder leest dezelfde branch en werkstand en rapporteert verwachte commit en taak.
2. Voert een kleine afgesproken wijziging op een veilige werkbranch uit, test passend en pusht checkpoint met werkstand; geen publicatie.
3. Andere bevoegde uitvoerder leest het checkpoint, herhaalt relevante controle en vervolgt de taak. Controleer terugrichting eveneens.
4. Leg bewijs in de private werkstand vast. Documentatie alleen bewijst geen cross-platform toegang of uitvoering. Externe opslag, browser, toolrechten en gebruikersrollen apart verifiëren.

GitHub is het gezamenlijk geheugen. Projecten blijven zelfstandig; bestaande test-, release- en gegevensafspraken gelden. Zie [START.md](START.md).


## Drievoet – CDV (26 december 2026)

CDV is als zelfstandig onderzoeksdeel onder Semantisch overgedragen binnen de bestaande private Drievoet-beheeromgeving. Hervat aan de hand van de actuele private werkstand en het centrale hervatcontract; de onderzoekswerklaag is geen vervanging van het actieve corpus. Koppel uitsluitend in de geautoriseerde omgeving, toets vóór goedkeuring en publiceer niets zonder afzonderlijk besluit. Elke uitvoerder controleert eigen toegang; de publieke portal verleent geen rechten. Geen broncorpus of private onderzoeksnotities in de publieke repository.
