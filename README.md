# Vogelspot

Vogelsite voor kinderen van 8 tot 15 jaar: lees over vogels en hou bij welke vogels je al gezien hebt en waar.

Gewone HTML, CSS en JavaScript, zonder bouwstap, zodat het direct op GitHub Pages werkt
(Settings → Pages → Deploy from branch → `main`, map `/`).

## Pagina's
- `index.html` – voorpagina: levend landschap, vogel van de dag, nu te zien, vogeltegels
- `soorten.html`, `meer-vogels.html`, `zeldzaam.html`, `seizoenen.html` – zoeken en ontdekken
- `mijn-vogels.html`, `kaart.html` – wat jij gezien hebt, met plek en datum (bewaard in de browser)
- `over-mij.html` – elke geheime code heeft zijn eigen pagina; zonder code en zonder eigen pagina zie je die van Mees
- `eigen-vogel.html` – je eigen vogel aankleden met spullen die je verdient door vogels te zien
- `app.html` – uitleg: Vogelspot als app op het beginscherm (iPhone/iPad)
- `fotos.html`

## Gedeelde bestanden
- `js/zoeken.js` – zoeken op naam, met bijnamen en typfoutjes (ook voor de vraagbaak)
- `js/kies-vogel.js` – het invulvak waarin je een vogel typt en kiest
- `js/uiterlijk.js` – hoe een vogel eruitziet, hoe een jonge eruitziet en op wie hij lijkt (`LIJKT_OP`), voor de grote kaart en de vraagbaak
- `js/herken.js` – vogels herkennen aan grootte, kleur en gedrag, voor de vraagbaak
- `jaarStand()` in `js/vogels.js` – de jaarlijst op Mijn vogels
- `js/kaartjes.js` – het kaartje, de grote kaart, rangen en het feest bij een nieuwe soort
- `js/decor.js` – het landschap in elk `.welkom`-blok (verandert met seizoen en tijd), praatvogel, bovenbalk
- `img/iconen.svg` – alle icoontjes; `fonts/` – Bungee, Titan One en Nunito (SIL Open Font License)
- Alle eigen css/js heeft hetzelfde `?v=`-nummer. Iets veranderd? Hoog het op alle pagina's op.
- Safari 16 moet blijven werken: geen functies in een los `{ }`-blok.

## Look (gekozen door Mees)
Zee-kleuren (blauw `#0a74da`, geel `#ffcc00`), licht, titels in Bungee, tekst in Nunito,
ronde hoeken, zigzag onder de bovenbalk, menu aan de zijkant, groot welkomstblok met pratende koolmees,
sticker-kaartjes met dikke rand in tegels, 3D-knoppen, stippenpatroon, lijst met plekken,
voortgang als eitjes en een rode stempel GEZIEN.

Vogels staan in `js/vogels.js`. Een vogel kan een `foto` krijgen (`{src, door, licentie}`); zonder foto toont de site een getekende vogel.

## Mijn geheime code
Op Mijn vogels kan je een code maken (bv. `roze-uil-eet-122`) en die op een andere computer intypen.
De lijst staat dan versleuteld (AES-GCM, sleutel uit de code via PBKDF2) in Firebase Firestore, project `vogelspotmees`.
Plekken gaan afgerond op ongeveer 100 meter mee. De Over mij-pagina gaat ook op slot mee. Code: `js/code.js`, databaseregels: `firestore.rules`
(plak die in de Firebase-console bij Firestore > Regels).

## App op het beginscherm
Het icoon is een 3D-plaatje uit `tools/maak-icoon.js` (Playwright nodig).
`manifest.webmanifest` en de `apple-`regels in de kop van elke pagina maken er een app van (nieuwe pagina: die regels meenemen).
Zo'n app heeft op de iPhone een eigen opslag, los van Safari. Vogels gaan mee met de geheime code. `inApp()` in `js/vogels.js` zegt of de site als app open is.

## Vraag het de koolmees

`vraag.html` beantwoordt vragen in gewone taal. Er draait geen AI-model en er gaat niets naar een server.

- `js/vraagbaak.js`: haalt de vogel en het onderwerp uit de vraag en zoekt het antwoord op. Onbekend is onbekend, hij verzint niets.
- `js/vraagfeiten.js`: feiten per soort (lengte, gewicht, eieren, nest, eten, leeftijd, trek), uiterlijk, vogels in de stad en algemene vragen. De cijfers komen uit [Storchová & Hořák (2018)](https://doi.org/10.5061/dryad.n6k3n), CC0.
- Nieuwe soort? Die werkt meteen mee met wat er in de soortenlijst staat. Zet voor eten, grootte en nest een regel in `FEITEN`.

## Mijn eigen vogel

- `js/eigen-vogel.js`: tekeningen (SVG), de lijst `SPULLEN` en wanneer je iets verdient (`doel`, zoals `['groep', 10, 'tuin']`).
- Een verenpak kan in delen: `pak` is het lijf, `kop` en `veren` (vleugels en staart) zijn leeg als ze van hetzelfde pak komen. Loopt de tekening van een kop verder door dan de hals, geef dat pak dan `hals`.
- Verdiende spullen worden altijd uitgerekend uit Mijn vogels. Bewaard wordt alleen wat de vogel aan heeft en zijn naam (`js/code.js`, veld `eigen`, op slot mee met de geheime code).

## Levende versiering
- `js/decor.js`: de drie werelden in het welkomstblok. Kies er een met `data-wereld="polder"`, `"bos"` of `"kust"` op `<section class="welkom">`. Seizoen en moment van de dag gaan vanzelf; tik op de zon om het avond of nacht te maken. Ook de onderwaterwereld onderaan.
- `js/leven.js`: vogeltjes op de draad, de uil in het menu, titels met losse letters en veertjes bij een tik. Puur versiering.
- `js/decor-3d.js`: de 3D-look van alle achtergronden. **Terug naar de platte tekeningen:** zet bovenaan `ACHTERGROND = 'plat'` en hoog overal het `?v=`-nummer op. Vergelijken kan met `?achtergrond=plat` of `?achtergrond=3d` achter het adres.

## Topspot
`topspot.html` toont per maand de plekken waar in eerdere jaren de meeste soorten zijn gemeld.
De bestanden in `topspot/` maakt `tools/topspot.mjs` uit de gegevens van Observation.org (waarneming.nl) bij GBIF
(https://doi.org/10.15468/5nilie, CC BY-NC 4.0). Eén keer per jaar opnieuw draaien met nieuwe jaren is genoeg.
