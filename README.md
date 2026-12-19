# Vogelspot

Vogelsite voor kinderen van 8 tot 15 jaar: lees over vogels en hou bij welke vogels je al gezien hebt en waar.

Gewone HTML, CSS en JavaScript, zonder bouwstap, zodat het direct op GitHub Pages werkt
(Settings → Pages → Deploy from branch → `main`, map `/`).

## Pagina's
- `index.html` – voorpagina met zoekbalk en vogeltegels
- `mijn-vogels.html` – vogels die je gezien hebt, met plek en datum (bewaard in de browser)

## Look (gekozen door Mees)
Zee-kleuren (blauw `#0a74da`, geel `#ffcc00`), licht, titels in Bungee, tekst in Nunito,
ronde hoeken, zigzag onder de bovenbalk, menu aan de zijkant, groot welkomstblok met pratende koolmees,
sticker-kaartjes met dikke rand in tegels, 3D-knoppen, stippenpatroon, lijst met plekken,
voortgang als eitjes en een rode stempel GEZIEN.

Vogels staan in `js/vogels.js`. Een vogel kan een `foto` krijgen (`{src, door, licentie}`); zonder foto toont de site een getekende vogel.

## Mijn geheime code
Op Mijn vogels kan je een code maken (bv. `roze-uil-eet-122`) en die op een andere computer intypen.
De lijst staat dan versleuteld (AES-GCM, sleutel uit de code via PBKDF2) in Firebase Firestore, project `vogelspotmees`.
Plekken gaan afgerond op ongeveer 100 meter mee. Code: `js/code.js`, databaseregels: `firestore.rules`
(plak die in de Firebase-console bij Firestore > Regels).
