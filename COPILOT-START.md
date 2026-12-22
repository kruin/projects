# Start met GitHub Copilot — Kruin-projecten

Vastgelegd op 22 december 2026 op verzoek van Kruin. Dit portaal is openbaar; de inhoudelijke en operationele projectgeheugens blijven in hun bestaande, geautoriseerde projectrepositories.

## Begin

1. Open [GitHub Copilot Chat](https://github.com/copilot). Meld je aan met het bevoegde GitHub-account.
2. Voeg de relevante repository als context/bijlage toe. Voor algemeen overleg: [kruin/projects](https://github.com/kruin/projects). Voor beheer: selecteer de bevoegde private beheerrepository van het betreffende project; een openbare repository is geen vervanging.
3. Plak de startopdracht hieronder; controleer dat Copilot de actuele bestanden daadwerkelijk heeft gelezen. In de referenties van een antwoord kun je nagaan of `.github/copilot-instructions.md` is toegepast.

> Hervat het werk van Kruin vanuit de actuele GitHub-projectdocumentatie. Lees eerst .github/copilot-instructions.md, AGENTS.md indien aanwezig, de projectgeheugens en de actuele (private) werkstand. Controleer repository, branch, head, toegang en bestaande wijzigingen. Geef eerst per project de laatst bevestigde stand, blokkades en concrete volgende stap, met deeplinks. Voer nog geen wijzigingen of publicatie uit. Wacht op mijn opdracht.

## Centrale documentatie

- [AGENTS.md](AGENTS.md): verplichte hervat- en uitvoeringsregels.
- [PROJECTEN.md](PROJECTEN.md): projecten en projectgrenzen.
- [BEHEER.md](BEHEER.md): beheer, regressie, publicatie, herstel, cache.
- [OVERDRACHT.md](OVERDRACHT.md): continuïteit en bevoegdheden.
- [WERKSTAND.md](WERKSTAND.md): geschoonde projectstatus.
- [TESTERS.md](TESTERS.md): gemeenschappelijke testersprocedure.

## Projecten

| Project | Openbare broncode en startdocumentatie | Beheer |
| --- | --- | --- |
| 3B / De Waaier | [Repository](https://github.com/kruin/3b), [AGENTS](https://github.com/kruin/3b/blob/main/AGENTS.md), [START-HIER](https://github.com/kruin/3b/blob/main/START-HIER.md) | Bevoegde private beheerrepository; lees actuele WERKSTAND en COPILOT-OVERDRACHT. |
| Drievoet / Ark / Corpus | [Repository](https://github.com/kruin/drievoet), [README](https://github.com/kruin/drievoet/blob/main/README.md) | Bevoegde private beheerrepository; lees actuele WERKSTAND en COPILOT-OVERDRACHT. |
| GraphLite | [PROJECT_MEMORY](https://github.com/kruin/graphlite/blob/main/PROJECT_MEMORY.md), [PROJECT_STATE_CURRENT](https://github.com/kruin/graphlite/blob/main/PROJECT_STATE_CURRENT.md), [HANDOVER](https://github.com/kruin/graphlite/blob/main/HANDOVER_FOR_COLLABORATORS.md), [UP_ONLY](https://github.com/kruin/graphlite/blob/main/research/UP_ONLY.md) | Volg de projectdocumentatie; geen wijzigingen aan testmateriaal zonder voorafgaand overleg. |
| OpenGraph / Mapping V4 | [Repository](https://github.com/kruin/Graph-OpenGraph), [projectie-master-spec](https://github.com/kruin/Graph-OpenGraph/blob/main/projectie-master-spec.md) | Identiteit van publieksroute en actuele release eerst vaststellen; geen onbevestigde koppeling. |
| JGraphEd (legacy) | [Repository](https://github.com/kruin/Graph-JGraphEd), [README](https://github.com/kruin/Graph-JGraphEd/blob/main/README.md) | Historische Java-editor; niet samenvoegen met GraphLite of OpenGraph zonder besluit. |

## Richtlijn voor continuïteit

ChatGPT, Copilot en andere bevoegde uitvoerders lezen en onderhouden dezelfde Git-documentatie; chats zijn geen primaire bron. Hou per project één actuele private werkstand bij, en werk deze tussentijds bij vóór onderbreking of overstap. Laat oude checkpoints staan als geschiedenis. Documenteer bronnen, uitkomst, blokkades en opvolgactie. Projecten behouden eigen code, data, authenticatie, publicatiecyclus en rechten. Geen aanname dat een Copilot-repositorybijlage toegang geeft tot andere repositories.

Geen chats, persoonlijke bestanden, accountgegevens, database-inhoud of geheime sleutels kopiëren naar dit openbare portaal. Geplaatste instructies zijn geen Copilot-login, toegangsverlening of bewijs van uitgevoerde Copilot-acties.

Officiële uitleg: [Repository-instructies toevoegen](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions).
