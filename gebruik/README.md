# Bezoekmeting · gebruik-20261213.1

Gedeelde cookieloze telling voor aangesloten projecten. Beheer: https://kruin.github.io/projects/gebruik/ (Supabase-projecttoegang vereist). Instellingen: https://kruin.github.io/projects/gebruik/privacy.html.

De browser verstuurt alleen project, publiekscategorie en herkomstcategorie. Geen account, gebruikersgegevens, volledige URL, IP of bezoekers-ID in de telling. Eigen/beheerapparaat kan expliciet worden uitgesloten; Global Privacy Control en Do Not Track schakelen verzending uit. Bekende tests en automatisering tellen apart. Het zijn gemeten openingen, geen unieke bezoekers.

`build.mjs` bouwt uit `usage-core.mjs`, `config.json` en `client.js` een onveranderlijk script met inhoudshash en een kleine asynchrone loader. De loader bewaart alleen twee privacyvoorkeuren, onafhankelijk van appopslag. Scripts zijn op de bekende productie-origin en projectpaden begrensd. Ingesloten voorbeeldframes worden niet geteld. De bron bevat uitsluitend een publieke API-sleutel; geen serversleutels of persoonsgegevens.

Backend en toegangscontrole worden privé beheerd. Dagtotalen zijn niet via publieke appaccounts leesbaar. OpenGraph blijft ongekoppeld zolang een werkend publieksadres niet geverifieerd is. Er worden geen historische bezoeken gereconstrueerd.
