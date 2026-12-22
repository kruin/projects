# AGENTS — gemeenschappelijke werkafspraken

Geldt voor alle uitvoerders, inclusief Q en T. Projectspecifieke afspraken blijven gelden. Raadpleeg vertrouwelijke details alleen in de private beheeromgeving. Stop bij onduidelijke bevoegdheid of strijdige instructies.

## Hervatprotocol (ook bij “go” of “ga verder”)

1. Lees README.md, AGENTS.md, PROJECTEN.md, BEHEER.md, OVERDRACHT.md, WERKSTAND.md en de actuele private beheerstand, plus relevante projectinstructies.
2. Controleer repository, branch, head, bestaande wijzigingen, bevoegdheid en opdrachtbereik. Gebruik geen oude chat als enige bron.
3. Leg vóór omvangrijk werk de actieve taak, basisversie en acceptatiecriteria privé vast. Spreek één actieve schrijver per taak/branch af. Q en T gebruiken eigen accounts en verbindingen; deel geen inlogmiddelen.
4. Maak Git-checkpoints bij afgeronde stappen. Herlees vóór schrijven, behoud gelijktijdige wijzigingen en stop bij conflict. Leg concrete commit- en testreferenties vast in de passende omgeving.
5. Bij afronding of voorzienbare onderbreking: noteer wijzigingen, werkelijke testresultaten, blokkades, risico's en exacte volgende stap; actualiseer de private werkstand en zo nodig de openbare samenvatting.

Chat voor overleg en kleine taken, Work als voorkeursroute voor GitHub-uitvoering, Codex voor specialistische ontwikkeling en tests. Controleer beschikbare toegang per verbinding. Geen Dot voorlopig. Geen achtergrondwerk veronderstellen; geen afhankelijkheid van persoonlijke chats.

## Uitvoering en publicatie

- Respecteer projectgrenzen, bestaande gegevens, instellingen, functionaliteit en gebruikersbestanden. Geen ongevraagde migratie, extra hosting of kosten.
- Maak een herleidbare versie en testkandidaat. Test relevante functies, projectisolatie, gebruikersrollen, sessies, opslag, synchronisatie, offline concepten, conflicten, desktop/mobiel.
- Scheid test, goedkeuring en productie. Productiepublicatie vereist geslaagde regressies en expliciete bevoegde goedkeuring. Promoveer exact dezelfde geteste kandidaat zonder herbouw.
- Bij releases automatisch unieke resourceversies genereren, HTML en update-manifesten revalideren, dynamische imports/CSS/config/data meenemen en gemengde versies voorkomen. Test warm-cache upgrade zonder Ctrl+F5. Blokkeer release bij falen.
- Controleer back-up en herstel per project vóór risicovolle wijzigingen. Test herstel op een kopie. Bewaar data en versies onafhankelijk van het portaal.
- Controleer na publicatie het publieke adres, de daadwerkelijk geleverde versie, relevante koppelingen en regressies. Een commit of syntaxiscontrole bewijst geen browserwerking.

## Openbaarheidscontrole

Geen persoonsgegevens, echte accountregistraties, secrets, interne beveiligingsconfiguraties, private data of ongeschoonde logs in publieke bestanden, commits, issues of artifacts. Controleer de volledige diff vóór schrijven. Beschrijf publiek alleen algemene werking en veilige statusinformatie. Bij vermoeden van blootstelling: stop publicatie, meld privé en behandel volgens het incidentproces.

Een gedocumenteerde regel is geen geïmplementeerde functie. Onderscheid ontwerp, uitvoering, verificatie en open tests.

## Testers en overdracht

Raadpleeg [TESTERS.md](TESTERS.md) en de private projectregistratie bij iedere testopdracht. Leg de exacte kandidaat, testopdrachten, feitelijke uitkomsten, bevindingen, hertests en toegangsstatus vast. Werk de private werkstand bij betekenisvolle wijzigingen bij; de publieke werkstand blijft geschoond. Geen testeruitnodiging, uitbreiding van projectscope of toegangsverlening zonder bevoegd akkoord. Testers krijgen geen beheerders- of productierechten; hun resultaat is geen releasegoedkeuring.

## Hervatten in GitHub Copilot — 22 december 2026

Kruin vraagt expliciet overdracht aan Copilot. Gebruik [COPILOT-START.md](COPILOT-START.md) en [.github/copilot-instructions.md](.github/copilot-instructions.md); deze route is een aanvulling op eerdere ChatGPT/Work/Codex-werkwijze. Overleg en geautoriseerde uitvoering kunnen in Copilot worden voortgezet. Identieke hervat-, test-, beveiligings- en publicatieregels gelden. Werk de private werkstand bij iedere betekenisvolle stap bij en behoud een geschoonde openbare samenvatting.
