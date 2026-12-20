# TESTERS — vaste werkwijze Kruin

Ingang: [Kruin-portaal](https://kruin.github.io/projects/). Deze standaard geldt voor alle huidige en toekomstige projecten. Projectspecifieke beperkingen blijven gelden. Q en T beheren dezelfde projectregistratie; testers zijn geen beheerders.

## Config → Testers

Doel: één beheeronderdeel voor alle bevoegde beheerders met projectfilter, toevoegen, wijzigen, uitnodiging, deactiveren en teststatus. Projectbeheerder ziet uitsluitend toegewezen projecten. Tot een beveiligde interface is aangesloten gebruikt de beheerder één private registratie per project; geen dubbele administratie per ChatGPT-account. Het register krijgt per tester een stabiele interne ID, project, toegestane testscope, deelnamestatus, start/einddatum en toegewezen kandidaat. Contactgegevens en identiteitskoppeling horen uitsluitend in een geautoriseerde, afgeschermde contact-/accountadministratie, niet in Git, openbare issues of exports.

## Deelnemers beheren

| Status | Actie |
| --- | --- |
| Voorgesteld | Bevoegde beheerder bevestigt project, scope en contactkanaal |
| Uitgenodigd | Deel versiegebonden testopdracht en beveiligde toegang indien vereist |
| Actief | Bevestig acceptatie, identiteit en toegestane rol; leg opdracht en deadline vast |
| Gepauzeerd | Geen nieuwe opdrachten; trek tijdelijke toegang in waar nodig |
| Gestopt | Trek toegang in, sluit open opdrachten af en pas bewaarbeleid toe |

Testers gebruiken hun eigen account indien aanmelding nodig is, krijgen geen beheerdersrol, productie- of private bron-/database-rechten. Toegang tot één project geeft geen toegang tot andere projecten. Een openbare Pages-testlink is géén beveiliging: gebruik daar uitsluitend vrijgeefbare gegevens; voor vertrouwelijke tests is bewezen afgeschermde toegang vereist. Uitnodigen en intrekken van daadwerkelijke rechten zijn expliciete beheerstappen. Leg de toegangscontrole vast; controleer ook dat ingetrokken rechten niet meer werken.

## Testcyclus

1. **Voorbereiden:** leg kandidaatversie, broncommit, hash of run-ID, testlink, testdoel, cases en acceptatiecriteria vast. Voer de vereiste technische controles uit. Test apart van productie; maak veilige testdata en wijs per tester de beoogde omgeving toe.
2. **Uitnodigen:** stuur via een bestaand privécontactkanaal de testlink, herkenbare versie, stappen, deadline, meldingsroute en wat niet mag worden getest. Gebruik geen gedeelde beheeraccounts.
3. **Testen:** tester noteert per case geslaagd, mislukt, geblokkeerd of niet getest, met daadwerkelijke versie, datum, apparaat/browser indien relevant. Meld ook verbeterwensen. Testuitslag is geen formele goedkeuring.
4. **Bevindingen behandelen:** beheerder neemt meldingen uit het privécontactkanaal op in de private bevindingenregistratie, kent een unieke ID toe, ontdubbelt en prioriteert. Leg verantwoordelijke, vervolgactie en getroffen versie vast. Status: nieuw → beoordeeld → in behandeling → gereed voor hertest → gesloten (of gemotiveerd uitgesteld/afgewezen). Kritieke fouten rond gegevensverlies, rechten of veiligheid blokkeren de betreffende release. Bewaar bewijs afgeschermd; verwijder persoonsgegevens uit screenshots en logs.
5. **Hertesten:** koppel een oplossing aan een nieuwe kandidaat en herhaal relevante tests. Sluit pas af na bewezen hertest of gemotiveerd besluit; geef oude resultaten niet automatisch aan een nieuwe versie.
6. **Besluiten:** alleen bevoegde beheerder keurt de exacte geteste kandidaat goed en geeft afzonderlijk productieakkoord, volgens [BEHEER.md](BEHEER.md) en projectregressies. Geen automatische productiepublicatie.
7. **Overdragen:** actualiseer bij iedere betekenisvolle wijziging de private werkstand: actieve kandidaten, aantallen testcases per status, open ernstige meldingen, verantwoordelijke, deadline en eerstvolgende stap. Publieke [WERKSTAND.md](WERKSTAND.md) bevat uitsluitend geschoonde projectstatus. Vrijdagoverdracht gebruikt dezelfde bronnen.

## Compact meldingsformat

- Project en kandidaatversie:
- Testcase of onderdeel:
- Verwacht / waargenomen:
- Stappen om te herhalen:
- Resultaat: geslaagd / mislukt / geblokkeerd / niet getest
- Apparaat/browser, datum (indien relevant):
- Bijlage: alleen noodzakelijke, geschoonde screenshot via afgesproken privéroute.

Een tester mag een bevinding ook gewoon in een privébericht melden; de beheerder registreert die. GitHub-account voor tester niet vereist bij statische openbare tests. Geen echte identiteiten, contactgegevens, tokens, private onderzoeksdata of ongeschoonde bijlagen in Git. Houd alleen noodzakelijke testmetadata bij; bij beëindiging verwijdert de beheerder verouderde contactgegevens en overtollig bewijsmateriaal uit de daarvoor bestemde opslag, behoudt alleen nodige geanonimiseerde testuitkomsten en volgt het afgesproken bewaarbeleid.

## Invoering

Handmatige procedure en private registers eerst; bestaande release- en aanmeldroutes niet vervangen. Voor nieuwe projecten: wijs een private beheeromgeving toe vóór registratie. De centrale interface (Config → Testers), beveiligde feedbackinvoer en serverzijdige rechten zijn afzonderlijke technische vervolgstappen; niet als werkzaam beschouwen vóór beproeving met twee geïsoleerde projectrollen, uitnodigen, intrekken, sessies, opslag, hertest en overdracht. Geen nieuwe hosting, databaseconsolidatie of kosten zonder afzonderlijk besluit.
