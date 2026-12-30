// Mijn eigen vogel: een vogel die je aankleedt met spullen die je verdient door echte vogels te zien.
// Hier staan de tekeningen, de lijst met spullen en wanneer je iets verdient. De pagina zelf is eigen-vogel.html.
// Wat je verdiend hebt wordt altijd uitgerekend uit Mijn vogels; bewaard wordt alleen wat je vogel aan heeft (js/code.js).
// Laad dit bestand na de lijsten met soorten en families.js.
//
// Iets nieuws erbij? Zet een regel in SPULLEN. Alles is getekend op een vel van 300 breed:
// ogen op y=108, snavel op y=130, nek op y=172, kop van x=78 tot 222, bovenkant kop y=40, het vleugeltje houdt iets vast bij (276,116).

const EV_INKT = '#1a1b2e';
const EV_LIJF = 'M150 40C196 40 222 72 222 112C222 134 238 160 238 206C238 258 200 288 150 288C100 288 62 258 62 206C62 160 78 134 78 112C78 72 104 40 150 40Z';

// ---- Verenpakken ----
const evKap = k => `<path d="M50 20H250V150C215 172 85 172 50 150Z" fill="${k}"/>`;
const evPetje = (k, y = 84) => `<path d="M50 20H250V${y}C205 ${y - 18} 95 ${y - 18} 50 ${y}Z" fill="${k}"/>`;
const evWangen = (k, rx = 30, ry = 25) => `<ellipse cx="98" cy="134" rx="${rx}" ry="${ry}" fill="${k}"/><ellipse cx="202" cy="134" rx="${rx}" ry="${ry}" fill="${k}"/>`;
const evBuik = (k, rx = 60, ry = 66, y = 236) => `<ellipse cx="150" cy="${y}" rx="${rx}" ry="${ry}" fill="${k}"/>`;
const evGezicht = (k, rx = 60, ry = 62, y = 146) => `<ellipse cx="150" cy="${y}" rx="${rx}" ry="${ry}" fill="${k}"/>`;
const evStreep = (k, w = 9) => `<path d="M70 104H230" stroke="${k}" stroke-width="${w}"/>`;
const evStip = (punten, k, r = 5) => punten.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`).join('');

const EV_PAKKEN = {
  koolmees:  { lijf: '#ffd23f', vleugel: '#5b7f9e', staart: '#5b7f9e', snavel: '#ff9f1c', op: evKap('#22233a') + evWangen('#fff', 34, 28) + '<path d="M150 150V300" stroke="#22233a" stroke-width="24"/>', band: '#fff' },
  roodborst: { lijf: '#9a7652', vleugel: '#86643f', staart: '#86643f', snavel: '#4a4a55', op: evBuik('#fff3e2', 62, 60, 256) + evGezicht('#ff7b2e', 56, 74, 156) },
  pimpelmees:{ hals: 14, lijf: '#ffe04a', vleugel: '#2b7bd6', staart: '#2b7bd6', snavel: '#4a4a55', op: '<path d="M50 20H250V152C215 172 85 172 50 152Z" fill="#fff"/>' + evPetje('#2b7bd6', 80) + evStreep('#22417a') + '<path d="M70 158C110 176 190 176 230 158" stroke="#22417a" stroke-width="11" fill="none"/>', band: '#fff' },
  'zwarte-mees': { lijf: '#f0dcc0', vleugel: '#66758c', staart: '#59667b', snavel: '#33333f', op: evKap('#22233a') + '<path d="M138 20H162L158 66H142Z" fill="#fff"/>' + evWangen('#fff', 36, 30) + '<path d="M116 150C112 176 128 194 150 194S188 176 184 150Z" fill="#22233a"/>' + evBuik('#fbf0dd', 50, 40, 262), band: '#fff' },
  merel:     { lijf: '#3a3a4c', vleugel: '#2b2b3a', staart: '#2b2b3a', snavel: '#ffa500', op: evBuik('#48485c'), oogrand: '#ffb52e' },
  huismus:   { lijf: '#d8cdbb', vleugel: '#a8683a', staart: '#7a5236', snavel: '#4a4a55', op: evKap('#a8683a') + evPetje('#8d8f99', 78) + evWangen('#f1ebe0', 34, 26) + '<path d="M122 134C126 190 174 190 178 134Z" fill="#33333f"/>', band: '#fff' },
  vink:      { lijf: '#ea9478', vleugel: '#5d4a42', staart: '#4b4a55', snavel: '#8b93a5', op: evPetje('#7296bf', 92) + evBuik('#f7c3ad', 50, 50, 256), band: '#fff' },
  putter:    { lijf: '#e6c9a0', vleugel: '#2b2b3a', staart: '#2b2b3a', snavel: '#f6dcc0', op: evKap('#fff') + evPetje('#2b2b3a', 82) + evGezicht('#e0263a', 42, 38, 122) + evBuik('#fff7ea', 48, 54, 250), band: '#ffcc00' },
  goudvink:  { lijf: '#ff7f73', vleugel: '#8492a8', staart: '#2b2b3a', snavel: '#3a3a48', op: evPetje('#2b2b3a', 104) + evGezicht('#2b2b3a', 24, 24, 130) + evBuik('#fff', 40, 26, 288), band: '#fff' },
  ekster:    { lijf: '#ffffff', vleugel: '#1f3f8a', staart: '#17604f', snavel: '#4a4a55', op: '<path d="M50 20H250V170C225 215 75 215 50 170Z" fill="#2b2b3a"/>', band: '#fff', langeStaart: true },
  ijsvogel:  { lijf: '#ff8a2a', vleugel: '#0a8fcf', staart: '#0a8fcf', snavel: '#33333f', op: evKap('#0aa3d8') + evStip([[106, 62], [130, 54], [154, 52], [178, 56], [200, 68], [118, 76], [142, 70], [166, 72], [188, 80]], '#a9ecff', 4) + evWangen('#ff8a2a', 28, 17) + evGezicht('#fff', 38, 26, 164), langeSnavel: true },
  'groene-specht': { lijf: '#c9dc7a', vleugel: '#5d9a34', staart: '#4b7d2a', snavel: '#6b7280', op: evKap('#86b94a') + evPetje('#e0263a', 82) + '<ellipse cx="124" cy="110" rx="26" ry="24" fill="#2b2b3a"/><ellipse cx="176" cy="110" rx="26" ry="24" fill="#2b2b3a"/><path d="M106 146l22-6 4 16-20 6zM194 146l-22-6-4 16 20 6z" fill="#e0263a"/>', langeSnavel: true },
  kerkuil:   { lijf: '#e8b566', vleugel: '#cf9544', staart: '#cf9544', snavel: '#f4cfa0', op: evBuik('#fff8ec', 62, 74, 240) + '<path d="M150 74C128 48 88 62 88 104C88 140 126 160 150 170C174 160 212 140 212 104C212 62 172 48 150 74Z" fill="#fff" stroke="#b97a35" stroke-width="6"/>' + evStip([[126, 212], [150, 226], [174, 212], [138, 246], [164, 248], [118, 236], [182, 238]], '#b97a35', 3.5), donkerOog: true },
  staartmees: { lijf: '#fff', vleugel: '#33333f', staart: '#33333f', snavel: '#33333f', op: '<path d="M134 20C126 60 112 88 70 132L50 110V20ZM166 20C174 60 188 88 230 132L250 110V20Z" fill="#33333f"/>' + evBuik('#ffc9cf', 72, 50, 268), band: '#ffb0ba', langeStaart: true },
  spreeuw:   { lijf: '#3a3560', vleugel: '#4b3f3a', staart: '#33304f', snavel: '#ffcc00', op: evKap('#275a58') + evBuik('#51408a', 66, 60, 216) + evStip([[104, 70], [150, 62], [196, 70], [92, 150], [208, 150], [110, 180], [150, 184], [190, 180], [122, 212], [168, 214], [102, 236], [148, 242], [196, 240], [126, 266], [174, 268]], '#fff3c9', 4.500), band: '#d9a878' },
  gaai:      { lijf: '#dba58c', vleugel: '#33333f', staart: '#33333f', snavel: '#33333f', op: evStip([[116, 60], [134, 52], [152, 62], [170, 52], [186, 62]], '#6b4a3c', 4) + evGezicht('#fff', 26, 26, 158) + '<path d="M124 134C104 140 98 158 94 170M176 134C196 140 202 158 206 170" stroke="#33333f" stroke-width="13" fill="none"/>' + evBuik('#f3d3c2', 50, 46, 262), band: '#2f9bea' },
  'grote-bonte-specht': { lijf: '#fff6e8', vleugel: '#2b2b3a', staart: '#2b2b3a', snavel: '#5a5c6b', op: evPetje('#2b2b3a', 84) + '<path d="M50 150C90 150 108 146 128 136M250 150C210 150 192 146 172 136M84 148C84 176 96 190 112 194M216 148C216 176 204 190 188 194" stroke="#2b2b3a" stroke-width="13" fill="none"/><ellipse cx="150" cy="292" rx="66" ry="42" fill="#e0263a"/><path d="M118 40H182V60H118Z" fill="#e0263a"/>', band: '#fff', langeSnavel: true },
  goudhaan:  { lijf: '#b9c98a', vleugel: '#7d9b3c', staart: '#6a8433', snavel: '#33333f', op: evBuik('#eef0d2', 62, 70, 240) + '<path d="M116 20H184L176 92H124Z" fill="#2b2b3a"/><path d="M130 20H170L163 86H137Z" fill="#ffcc00"/><path d="M142 20H158L153 78H147Z" fill="#ff8a1c"/>' + '<circle cx="124" cy="108" r="26" fill="#f3f5dc"/><circle cx="176" cy="108" r="26" fill="#f3f5dc"/>', band: '#fff' },
  'wilde-eend': { hals: 22, lijf: '#c9ccd6', vleugel: '#8f8a86', staart: '#fff', snavel: '#ffd23f', op: '<path d="M50 20H250V166C215 184 85 184 50 166Z" fill="#1f8a55"/><path d="M50 172C85 190 215 190 250 172" stroke="#fff" stroke-width="13" fill="none"/><path d="M50 182C85 200 215 200 250 182V214C200 236 100 236 50 214Z" fill="#7a4a32"/>', band: '#3b6fe0', eendSnavel: true },
  fuut:      { lijf: '#fff', vleugel: '#7a5a45', staart: '#7a5a45', snavel: '#ff9db0', op: evPetje('#33333f', 78) + '<path d="M76 104C74 150 96 172 124 166 104 150 100 128 104 104ZM224 104C226 150 204 172 176 166 196 150 200 128 196 104Z" fill="#d9722e" stroke="#33333f" stroke-width="5"/>' + '<path d="M50 200C80 220 92 250 90 300H50ZM250 200C220 220 208 250 210 300H250Z" fill="#c78a5a"/>', kuif: '<path d="M112 50 88 14 134 38ZM188 50 212 14 166 38Z" fill="#33333f"/>', band: '#fff', oogrand: '#e0263a' },
  meerkoet:  { lijf: '#3a3a48', vleugel: '#2e2e3b', staart: '#2e2e3b', snavel: '#fff', op: evBuik('#4a4a5b') + '<path d="M150 132C132 118 132 66 150 62 168 66 168 118 150 132Z" fill="#fff"/>', oogrand: '#e0263a', poot: '#9fb08a' },
  'blauwe-reiger': { lijf: '#dfe6f0', vleugel: '#7f93b3', staart: '#6a7d9e', snavel: '#ffb52e', op: evKap('#fff') + '<path d="M50 112C96 104 116 80 128 30L50 20ZM250 112C204 104 184 80 172 30L250 20Z" fill="#33333f"/><path d="M132 176V262M150 184V276M168 176V262" stroke="#33333f" stroke-width="7" stroke-dasharray="13 11"/>', kuif: '<path d="M184 48C212 40 228 24 256 30 238 42 226 60 200 62ZM182 44C204 28 214 10 238 6 228 22 222 40 200 52Z" fill="#33333f"/>', langeSnavel: true },
  ooievaar:  { lijf: '#fff', vleugel: '#33333f', staart: '#fff', snavel: '#f0372e', op: '<path d="M110 176 122 204 134 182 150 212 166 182 178 204 190 176" stroke="#dde3ec" stroke-width="7" fill="none"/><ellipse cx="124" cy="108" rx="23" ry="21" fill="#33333f"/><ellipse cx="176" cy="108" rx="23" ry="21" fill="#33333f"/>', band: '#fff', langeSnavel: true, poot: '#f0372e' },
  lepelaar:  { lijf: '#fff', vleugel: '#f4f6fa', staart: '#f4f6fa', snavel: '#33333f', op: '<ellipse cx="150" cy="190" rx="62" ry="17" fill="#ffd98a"/>', kuif: '<path d="M140 46C120 34 116 10 96 4 100 26 104 44 124 56ZM160 46C180 34 184 10 204 4 200 26 196 44 176 56ZM138 44C142 24 142 6 150-10 158 6 158 24 162 44Z" fill="#ffe9b8"/>', lepel: true, poot: '#33333f' },
  kievit:    { lijf: '#fff', vleugel: '#1f7a63', staart: '#33333f', snavel: '#33333f', op: evPetje('#22423f', 86) + '<path d="M50 158C100 146 124 142 150 142S200 146 250 158V206C215 226 85 226 50 206Z" fill="#22323f"/><path d="M94 124C100 134 106 138 116 140M206 124C200 134 194 138 184 140" stroke="#22323f" stroke-width="8" fill="none"/><ellipse cx="150" cy="292" rx="46" ry="20" fill="#e59a5a"/>', kuif: '<path d="M138 46C140 14 162-18 206-26 186-8 176 14 172 46Z" fill="#22423f"/>', band: '#b06fd0', poot: '#d9727a' },
  scholekster: { lijf: '#fff', vleugel: '#2b2b3a', staart: '#2b2b3a', snavel: '#ff6a1c', op: '<path d="M50 20H250V188C205 214 95 214 50 188Z" fill="#2b2b3a"/>', band: '#fff', langeSnavel: true, oogrand: '#e0263a', poot: '#ff9db0' },
  zilvermeeuw: { lijf: '#fff', vleugel: '#b4c1d3', staart: '#fff', snavel: '#ffcc00', op: evBuik('#f1f5fa', 60, 60, 250), naSnavel: '<circle cx="150" cy="139" r="4" fill="#e0263a" stroke="none"/>', oogrand: '#ffb52e', band: '#fff', poot: '#ff9db0' },
  halsbandparkiet: { hals: 20, lijf: '#8fdc4a', vleugel: '#4fb03a', staart: '#3fa0c0', snavel: '#e0263a', op: evBuik('#b6ee78') + '<path d="M66 152C104 180 196 180 234 152" stroke="#33333f" stroke-width="12" fill="none"/><path d="M66 164C104 192 196 192 234 164" stroke="#ff8fb0" stroke-width="10" fill="none"/>', krom: true, langeStaart: true, oogrand: '#e0263a' },
  buizerd:   { lijf: '#8a5f3f', vleugel: '#6f4a30', staart: '#a57a55', snavel: '#ffcc00', op: '<path d="M62 196C104 176 196 176 238 196V236C196 214 104 214 62 236Z" fill="#fbeedb"/>' + evStip([[104, 252], [128, 262], [150, 250], [172, 262], [196, 252], [138, 278], [162, 278]], '#fbeedb', 5), krom: true, band: '#c79a70', poot: '#ffcc00' },
  slechtvalk: { lijf: '#fff', vleugel: '#5b6f8f', staart: '#5b6f8f', snavel: '#7f8ca3', op: evPetje('#3a4a66', 98) + '<path d="M96 90H122L116 158C104 160 96 146 96 130ZM204 90H178L184 158C196 160 204 146 204 130Z" fill="#3a4a66"/><path d="M84 206H216M74 226H226M74 246H226M86 266H214" stroke="#5b6f8f" stroke-width="7" stroke-dasharray="15 9"/>', krom: true, oogrand: '#ffcc00', poot: '#ffcc00' },
  bosuil:    { lijf: '#a5764e', vleugel: '#85592f', staart: '#85592f', snavel: '#ffdf8a', op: '<circle cx="118" cy="110" r="40" fill="#e9cfa8"/><circle cx="182" cy="110" r="40" fill="#e9cfa8"/><path d="M150 40 134 84 150 122 166 84Z" fill="#85592f"/>' + evBuik('#ecd6b4', 58, 64, 238) + '<path d="M118 200V222M150 194V218M182 200V222M134 232V256M166 232V256M112 244V262M188 244V262" stroke="#85592f" stroke-width="7"/>', donkerOog: true, krom: true, band: '#e9cfa8' },
  sneeuwuil: { lijf: '#fff', vleugel: '#f1f5fa', staart: '#f1f5fa', snavel: '#4a4a55', op: evStip([[110, 66], [132, 56], [168, 56], [190, 66], [104, 186], [130, 194], [170, 194], [196, 186], [116, 214], [150, 210], [184, 214], [100, 236], [132, 238], [168, 238], [200, 236], [118, 260], [150, 260], [182, 260]], '#7d8798', 4), krom: true, oogrand: '#ffcc00', band: '#aab4c4', poot: '#8b98ad' },
  hop:       { lijf: '#f0a878', vleugel: '#33333f', staart: '#33333f', snavel: '#5a5c6b', op: evBuik('#ffe3cf', 52, 40, 268), kuif: [-54, 54, -36, 36, -18, 18, 0].map(h => `<g transform="rotate(${h} 150 76)"><path d="M140 60C132 30 134-4 150-20 166-4 168 30 160 60Z" fill="#f0a878"/><path d="M137 8C139-6 144-14 150-20 156-14 161-6 163 8 154 13 146 13 137 8Z" fill="#33333f"/></g>`).join(''), band: '#fff', langeSnavel: true },
  bijeneter: { hals: 18, lijf: '#2fb8b0', vleugel: '#c2572e', staart: '#2f8f6a', snavel: '#33333f', op: evKap('#ffd23f') + evPetje('#b5522c', 82) + evStreep('#33333f', 22) + '<path d="M58 166C104 190 196 190 242 166" stroke="#33333f" stroke-width="10" fill="none"/>', band: '#ffd23f', langeSnavel: true, langeStaart: true, oogrand: '#e0263a' },
  // Zeldzame vogels
  zeearend:  { lijf: '#80583a', vleugel: '#5f4029', staart: '#fff', snavel: '#ffcc00', op: '<path d="M50 20H250V150L232 166 216 152 198 172 180 156 164 176 150 160 136 176 120 156 102 172 84 152 68 166 50 150Z" fill="#c9a478"/><path d="M112 204 122 218 132 204M168 204 178 218 188 204M138 230 150 244 162 230M100 238 110 252 120 238M180 238 190 252 200 238" stroke="#5f4029" stroke-width="7" fill="none"/>', groteSnavel: true, oogrand: '#ffcc00', poot: '#ffcc00' },
  kraanvogel:{ lijf: '#c3ccd9', vleugel: '#95a2b5', staart: '#5b6577', snavel: '#8d8a6d', op: '<path d="M50 20H250V170C205 192 95 192 50 170Z" fill="#33333f"/><path d="M50 92C92 92 100 112 104 140 106 160 92 176 50 184ZM250 92C208 92 200 112 196 140 194 160 208 176 250 184Z" fill="#fff"/><path d="M112 62C118 30 182 30 188 62 172 72 128 72 112 62Z" fill="#e0263a"/>', langeSnavel: true, oogrand: '#e0263a', band: '#5b6577', poot: '#4a4a55' },
  wielewaal: { lijf: '#ffd21f', vleugel: '#2b2b3a', staart: '#2b2b3a', snavel: '#d9566a', op: evBuik('#ffe36b') + '<path d="M106 112 150 122 194 112 172 138H128Z" fill="#2b2b3a"/>', band: '#ffd21f' },
  patrijs:   { lijf: '#b3b6bd', vleugel: '#96714e', staart: '#b5623f', snavel: '#8fa0a8', op: evPetje('#96714e', 82) + evGezicht('#ec8a3c', 66, 44, 124) + '<path d="M106 268C96 206 122 196 150 196S204 206 194 268L172 268C180 230 168 222 150 222S120 230 128 268Z" fill="#7a3f24"/>' + '<path d="M66 196 84 214M66 222 84 240M234 196 216 214M234 222 216 240" stroke="#7a3f24" stroke-width="8"/>', band: '#ecd9bd', poot: '#9aa5ad' },
  kluut:     { lijf: '#fff', vleugel: '#fff', staart: '#fff', snavel: '#33333f', op: evPetje('#2b2b3a', 92) + '<path d="M50 80H86C80 120 80 150 66 176H50ZM250 80H214C220 120 220 150 234 176H250Z" fill="#2b2b3a"/>', wipSnavel: true, band: '#2b2b3a', poot: '#8fb0cc' },
  oehoe:     { lijf: '#b9793f', vleugel: '#8a5527', staart: '#8a5527', snavel: '#4a4a55', op: '<circle cx="118" cy="112" r="38" fill="#e0ab6c"/><circle cx="182" cy="112" r="38" fill="#e0ab6c"/>' + evBuik('#e6b77c', 60, 60, 244) + evGezicht('#fff3e2', 28, 13, 172) + '<path d="M112 192V218M136 200V230M164 200V230M188 192V218M122 240V264M150 240V268M178 240V264" stroke="#54331a" stroke-width="9"/>', kuif: '<path d="M96 66C82 40 78 16 84-8 106 4 124 22 134 46ZM204 66C218 40 222 16 216-8 194 4 176 22 166 46Z" fill="#54331a"/>', oogwit: '#ff9417', krom: true, band: '#e0ab6c' },
  pestvogel: { lijf: '#d9a48c', vleugel: '#7d6a68', staart: '#5c5358', snavel: '#33333f', op: evBuik('#e8c4b2') + '<path d="M66 100C100 88 200 88 234 100V116C200 124 100 124 66 116Z" fill="#2b2b3a"/><path d="M126 138C130 170 170 170 174 138Z" fill="#2b2b3a"/>', kuif: '<path d="M126 48C132 18 158-10 206-22 194 0 190 24 184 54Z" fill="#d9a48c"/>', band: '#ffdf3d' },
  korhoen:   { lijf: '#2c3358', vleugel: '#3a2f2f', staart: '#23263f', snavel: '#33333f', op: evBuik('#3a4478') + '<path d="M98 88C100 66 124 62 142 82 128 78 112 80 98 88ZM202 88C200 66 176 62 158 82 172 78 188 80 202 88Z" fill="#f0263a"/><ellipse cx="150" cy="292" rx="44" ry="20" fill="#fff"/>', band: '#fff', langeStaart: true, poot: '#8d8a86' },
  'roze-spreeuw': { lijf: '#ffa9b8', vleugel: '#2b2b3a', staart: '#2b2b3a', snavel: '#ffb0a0', op: '<path d="M50 20H250V158C215 188 85 188 50 158Z" fill="#2b2b3a"/>' + evBuik('#ffc4cf', 50, 46, 250), kuif: '<path d="M116 52C108 26 88 12 66 8 78 28 84 46 100 62ZM136 44C132 18 116 0 94-10 104 14 108 32 118 50Z" fill="#2b2b3a"/>', band: '#6a5fb0' },
  scharrelaar: { lijf: '#4fc9e0', vleugel: '#2a55c9', staart: '#2a7fd0', snavel: '#33333f', op: evBuik('#7fe0ee') + '<path d="M78 104H222" stroke="#33333f" stroke-width="12"/><path d="M50 158C76 164 92 190 88 300H50ZM250 158C224 164 208 190 212 300H250Z" fill="#c9743c"/>', band: '#8ff0ff' },
  lammergier:{ lijf: '#eda75e', vleugel: '#4a4a58', staart: '#4a4a58', snavel: '#8b93a5', op: evKap('#fff0d9') + '<path d="M84 88C104 74 196 74 216 88L200 122C186 134 172 130 166 122H134C128 130 114 134 100 122Z" fill="#2b2b3a"/>', naSnavel: '<path d="M138 152 142 178 148 158 150 186 154 158 160 178 162 152C156 160 144 160 138 152Z" fill="#2b2b3a" stroke-width="3"/>', krom: true, oogrand: '#f0263a', band: '#8b93a5' },
  'rode-rotslijster': { lijf: '#f2793a', vleugel: '#5b4a44', staart: '#d9602a', snavel: '#33333f', op: '<path d="M50 20H250V156C215 184 85 184 50 156Z" fill="#5f8fd0"/>' + evBuik('#ff9a5c', 52, 48, 252), band: '#fff' },
  'ross-meeuw': { hals: 8, lijf: '#ffd0da', vleugel: '#b9c6d8', staart: '#fff', snavel: '#33333f', op: evBuik('#ffe3e9') + '<path d="M66 150C104 180 196 180 234 150" stroke="#2b2b3a" stroke-width="8" fill="none"/>', oogrand: '#e0263a', band: '#fff', poot: '#f0372e' },
  koningseider: { lijf: '#2b2b3a', vleugel: '#2b2b3a', staart: '#2b2b3a', snavel: '#f0372e', op: '<path d="M50 20H250V210C210 226 90 226 50 210Z" fill="#ffe0cc"/><path d="M50 20H250V108C230 96 214 84 200 80H100C86 84 70 96 50 108Z" fill="#9cc4ee"/><ellipse cx="94" cy="138" rx="24" ry="18" fill="#a9e0b0"/><ellipse cx="206" cy="138" rx="24" ry="18" fill="#a9e0b0"/><path d="M126 124C112 84 128 58 150 74 172 58 188 84 174 124Z" fill="#ff9a1c" stroke="#2b2b3a" stroke-width="6"/>', eendSnavel: true, band: '#fff', poot: '#ff9f1c' },
  'roze-pelikaan': { lijf: '#fff', vleugel: '#ffe3e6', staart: '#fff', snavel: '#ffc933', op: evBuik('#ffeef0') + '<ellipse cx="124" cy="110" rx="25" ry="23" fill="#ffc0b8"/><ellipse cx="176" cy="110" rx="25" ry="23" fill="#ffc0b8"/>', kuif: '<path d="M140 46C126 36 116 22 112 4 128 12 140 24 150 42ZM154 44C150 26 154 8 166-6 172 14 170 30 164 48Z" fill="#fff"/>', zak: true, band: '#33333f', poot: '#ff9db0' },
  haakbek:   { lijf: '#e04a72', vleugel: '#5f5a68', staart: '#5f5a68', snavel: '#4a4a55', op: evBuik('#c3bcc6', 46, 40, 266) + evStip([[112, 64], [136, 54], [164, 54], [188, 64], [104, 172], [134, 184], [166, 184], [196, 172], [118, 204], [150, 208], [182, 204]], '#f58aa5', 6), krom: true, band: '#fff' },
  rotskruiper: { lijf: '#a9b2bf', vleugel: '#e0203f', staart: '#33333f', snavel: '#33333f', op: evBuik('#7f8998') + '<path d="M126 116C96 146 100 196 150 218 200 196 204 146 174 116Z" fill="#2b2b3a"/>', langeSnavel: true, band: '#fff' },
  roodkeelnachtegaal: { hals: 22, lijf: '#b08d68', vleugel: '#8f6f4d', staart: '#8f6f4d', snavel: '#33333f', op: evBuik('#ecdcc4') + '<path d="M96 84 138 92M204 84 162 92" stroke="#fff" stroke-width="9"/><path d="M126 122C100 146 106 188 150 206 194 188 200 146 174 122Z" fill="#f0142f"/><path d="M118 128C96 144 94 162 98 172M182 128C204 144 206 162 202 172" stroke="#fff" stroke-width="9" fill="none"/>' },
  sterren:   { lijf: '#27307a', vleugel: '#4a3fb0', staart: '#4a3fb0', snavel: '#ffcc00', op: evBuik('#3b46a0') + '<path d="M170 176A24 24 0 1 0 184 218 19 19 0 0 1 170 176Z" fill="#fff6c9"/>' + [[108, 66], [190, 62], [110, 196], [206, 236], [128, 254], [172, 262]].map(([x, y]) => `<path d="M${x} ${y - 11}l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffe45c"/>`).join('') + evStip([[150, 58], [92, 150], [208, 152], [96, 226], [150, 236], [194, 194]], '#fff', 3), band: '#ffe45c' },
  snoep:     { lijf: '#ff9dc4', vleugel: '#7fd8ff', staart: '#7fd8ff', snavel: '#ffcc00', op: [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${-40 + i * 60} 300 ${60 + i * 60} 20H${86 + i * 60}L${-14 + i * 60} 300Z" fill="#fff"/>`).join('') + evGezicht('#ffd0e3', 58, 44, 118), band: '#fff' },
  goud:      { lijf: '#ffcf33', vleugel: '#f0a800', staart: '#f0a800', snavel: '#ff8a1c', op: evBuik('#ffe88a') + '<path d="M84 78C100 48 128 44 146 46M96 92C100 82 106 74 112 70" stroke="#fffbe0" stroke-width="9" fill="none" stroke-linecap="round"/>' + [[112, 208], [186, 224], [148, 262], [196, 176], [100, 170]].map(([x, y]) => `<path d="M${x} ${y - 13}l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#fff"/>`).join(''), band: '#fff3b0' },
  regenboog: { lijf: '#8a5cf0', vleugel: '#ff5fa8', staart: '#ff5fa8', snavel: '#ffcc00', op: ['#ff4d5e', '#ff9a3c', '#ffdf3d', '#5fd068', '#3fb2f7', '#8a5cf0'].map((k, i) => `<path d="M40 ${20 + i * 44}C110 ${48 + i * 44} 190 ${48 + i * 44} 260 ${20 + i * 44}V320H40Z" fill="${k}"/>`).join(''), band: '#fff' }
};

function evSnavel(p){
  const k = `fill="${p.snavel}"`;
  if (p.langeSnavel) return `<path d="M133 126C142 120 158 120 167 126L150 178Z" ${k}/>`;
  if (p.eendSnavel) return `<path d="M136 122C144 118 156 118 164 122 168 134 182 140 180 150 174 162 126 162 120 150 118 140 132 134 136 122Z" ${k}/><path d="M144 134v1M156 134v1" stroke-width="5"/>`;
  if (p.lepel) return `<path d="M138 122H162L159 158C178 164 176 190 150 190S122 164 141 158Z" ${k}/><path d="M136 176C142 182 158 182 164 176" stroke="#ffcc00" fill="none"/>`;
  if (p.groteSnavel) return `<path d="M126 124C138 110 162 110 174 124 176 146 162 152 151 174 138 154 124 146 126 124Z" ${k}/><path d="M142 124v1M158 124v1" stroke-width="5"/>`;
  if (p.wipSnavel) return `<path d="M136 122C144 118 156 118 164 124 176 150 196 156 218 146 200 172 160 168 136 122Z" ${k}/>`;
  if (p.zak) return `<path d="M136 122H164L176 178C180 222 120 222 124 178Z" ${k}/><path d="M142 124 146 200H154L158 124Z" fill="#8fb0d8" stroke-width="4"/>`;
  if (p.krom) return `<path d="M132 126C142 116 158 116 168 126 168 140 158 146 151 157 142 146 132 140 132 126Z" ${k}/>`;
  return `<path d="M133 126C142 118 158 118 167 126L150 148Z" ${k}/>`;
}

let evNr = 0;
// Je vogel bestaat uit drie delen: kop (met kuif, ogen en snavel), lijf (met poten) en veren (vleugels en staart).
// aan.pak is het lijf. Zonder aan.kop of aan.veren komen die van hetzelfde verenpak.
const EV_DELEN = { alles: 'Hele vogel', kop: 'Kop', lijf: 'Lijf', veren: 'Vleugels en staart' };
const evDelen = v => ({ kop: v.kop || v.pak, lijf: v.pak, veren: v.veren || v.pak });
function evWissel(v, deel, id){
  const d = deel === 'alles' ? { kop: id, lijf: id, veren: id } : Object.assign(evDelen(v), { [deel]: id });
  return { pak: d.lijf, kop: d.kop === d.lijf ? '' : d.kop, veren: d.veren === d.lijf ? '' : d.veren };
}
// Tot hier loopt de kop. Zakt de tekening van een kop verder door, dan heeft dat pak een `hals` (zoveel lager).
const evHals = (n = 0) => `M0 -60H300V${150 + n}H250C215 ${172 + n} 85 ${172 + n} 50 ${150 + n}H0Z`;

// De vogel zelf. aan = { pak, kop, veren, hoofd, ogen, nek, vleugel } met ids uit SPULLEN.
function eigenVogelSVG(aan = {}, extra = ''){
  const lijf = EV_PAKKEN[aan.pak] || EV_PAKKEN.koolmees, p = EV_PAKKEN[aan.kop] || lijf, veren = EV_PAKKEN[aan.veren] || lijf, clip = 'ev' + (++evNr);
  const deel = s => { const x = SPULLEN.find(i => i.soort === s && i.id === aan[s]); return x || {}; };
  const hoofd = deel('hoofd'), ogen = deel('ogen'), nek = deel('nek'), vleugel = deel('vleugel');
  const oog = x => p.donkerOog
    ? `<circle cx="${x}" cy="108" r="13" fill="${EV_INKT}"/><circle cx="${x + 4}" cy="103" r="4.500" fill="#fff"/>`
    : `<circle cx="${x}" cy="108" r="17" fill="${p.oogwit || '#fff'}" stroke="${p.oogrand || EV_INKT}" stroke-width="${p.oogrand ? 6 : 4}"/><circle cx="${x + (x < 150 ? 3 : -3)}" cy="109" r="10" fill="${EV_INKT}"/><circle cx="${x + (x < 150 ? 7 : 1)}" cy="104" r="3.800" fill="#fff"/>`;
  const staart = veren.langeStaart ? 'M92 238L6 292L22 318L124 280Z' : 'M88 236L28 268L42 298L120 276Z';
  return `<svg class="eigen-vogel ${extra}" viewBox="-20 -52 372 372" aria-hidden="true"><defs><clipPath id="${clip}"><path d="${EV_LIJF}"/></clipPath>${p === lijf ? '' : `<clipPath id="${clip}k"><path d="${evHals(p.hals)}"/></clipPath>`}</defs>
  <g stroke="${EV_INKT}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
    <g class="ev-staart"><path d="${staart}" fill="${veren.staart}"/></g>
    ${nek.achter || ''}
    <path d="M126 280V304M108 306H140M174 280V304M160 306H192" stroke="${lijf.poot || '#ff9f1c'}" stroke-width="9"/>
    <g class="ev-lijf">
      ${hoofd.teken ? '' : p.kuif || ''}
      <path d="${EV_LIJF}" fill="${lijf.lijf}"/>
      <g clip-path="url(#${clip})" stroke="none">${lijf.op}${p === lijf ? '' : `<g clip-path="url(#${clip}k)"><path d="${EV_LIJF}" fill="${p.lijf}"/>${p.op}</g>`}<path d="M250 120C236 250 190 292 90 292H250Z" fill="#1a1b2e" opacity=".1"/></g>
      <path d="${EV_LIJF}" fill="none"/>
      ${hoofd.teken || p.kuif ? '' : `<path d="M150 40C146 26 134 20 126 20M152 40C152 24 160 14 170 12" fill="none"/>`}
      <g class="ev-ogen" stroke="none">${oog(124)}${oog(176)}</g>
      ${evSnavel(p)}${p.naSnavel || ''}
      ${ogen.teken || ''}
      ${nek.teken || ''}
      <path class="ev-links" d="M72 164C44 184 36 226 46 256C74 250 96 222 94 184Z" fill="${veren.vleugel}"/>
      ${veren.band ? `<path d="M55 208C68 210 80 208 90 202" stroke="${veren.band}" stroke-width="8" fill="none"/>` : ''}
      ${hoofd.teken || ''}
      <g class="ev-zwaai"><path d="M212 172C240 160 262 138 276 108C296 140 288 198 230 214Z" fill="${veren.vleugel}"/>
        ${veren.band ? `<path d="M240 164C248 172 258 180 268 182" stroke="${veren.band}" stroke-width="8" fill="none"/>` : ''}
        ${vleugel.teken || ''}</g>
    </g>
  </g></svg>`;
}

// ---- Plekken: het landschap achter je vogel (vel van 400 bij 320, de vogel staat op y=290) ----
const evZon = (k = '#ffdf3d') => `<circle cx="338" cy="58" r="30" fill="${k}"/>`;
const evWolk = (x, y, s = 1, k = '#fff') => `<path transform="translate(${x} ${y}) scale(${s})" d="M14 34a14 14 0 0 1 3-27 20 20 0 0 1 36-3 15 15 0 0 1 22 10 10 10 0 0 1-1 20z" fill="${k}"/>`;
const evSpar = (x, y, s, k = '#2f7d58') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0V-18H5V0z" fill="#7a5236"/><path d="M0-100 26-56H14L36-14H-36L-14-56H-26z" fill="${k}"/></g>`;
const evBloem = (x, y, k) => `<g transform="translate(${x} ${y})"><path d="M0 0V18" stroke="#3b8a3a"/><circle r="7" fill="${k}"/><circle r="2" fill="#fff" stroke="none"/></g>`;
const EV_STERREN = [[30, 40], [80, 90], [120, 30], [190, 20], [250, 60], [300, 110], [370, 130], [40, 150], [372, 28], [160, 70], [18, 210], [386, 200]];
const EV_PLEKKEN = {
  tuin: `<rect width="400" height="320" fill="#8fd6ff" stroke="none"/>${evZon()}${evWolk(40, 34)}${evWolk(200, 20, .8)}
    <path d="M-10 210H410M-10 246H410" stroke-width="12" stroke="#fff"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${i * 44 - 8} 270V192l13-14 13 14V270z" fill="#fff"/>`).join('')}
    <g transform="translate(46 0)"><path d="M0 270V160" stroke-width="10" stroke="#7a5236"/><path d="M-28 162V118L0 92 28 118V162z" fill="#ff8a5c"/><path d="M-38 124 0 86 38 124" fill="none" stroke-width="9"/><circle cy="134" r="10" fill="${EV_INKT}"/></g>
    <path d="M-10 262C100 246 290 246 410 262V330H-10z" fill="#74c95e"/>${evBloem(26, 284, '#ff5f7e')}${evBloem(364, 276, '#ffcc00')}${evBloem(384, 294, '#ff5f7e')}`,
  water: `<rect width="400" height="320" fill="#a8e2ff" stroke="none"/>${evZon()}${evWolk(70, 30)}<path d="M-10 190C60 160 130 176 200 170 280 160 340 178 410 164V220H-10z" fill="#8fd67a"/>
    <path d="M-10 206H410V330H-10z" fill="#3a9fe0"/><path d="M20 232q10-8 20 0t20 0M300 226q10-8 20 0t20 0M340 262q10-8 20 0t20 0M10 272q10-8 20 0t20 0" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M22 300C20 240 26 200 34 170M44 300C44 250 40 220 38 196M366 300C366 250 372 214 380 180M350 300C350 260 346 236 342 214" fill="none" stroke="#4d7a35"/><path d="M33 176 36 150M38 202 36 180M379 186 384 160M342 220 339 198" stroke="#7a4a2a" stroke-width="13"/>
    <ellipse cx="200" cy="292" rx="132" ry="24" fill="#5fb35a"/><path d="M200 292 330 282" stroke="#3b8a3a" stroke-width="4"/>`,
  weide: `<rect width="400" height="320" fill="#9adcff" stroke="none"/>${evZon()}${evWolk(150, 22)}${evWolk(20, 60, .8)}<path d="M-10 216C80 190 200 210 410 190V330H-10z" fill="#a9dd6c"/>
    <g transform="translate(62 214)"><path d="M-30 0-20-78H20L30 0z" fill="#b5623f"/><path d="M-24-74C-20-102 20-102 24-74z" fill="#3c4a63"/><path d="M-9 0V-24H9V0z" fill="#fff"/><g transform="translate(0 -84) rotate(24)"><path d="M0-62V62M-62 0H62"/><path d="M0-14H16V-60H0zM0 14H-16V60H0zM14 0V16H60V0zM-14 0V-16H-60V0z" fill="#fff" stroke-width="4"/><circle r="6" fill="${EV_INKT}"/></g></g>
    <path d="M-10 262C120 244 280 252 410 244V330H-10z" fill="#7cc84f"/>${evBloem(24, 280, '#fff')}${evBloem(352, 268, '#ffcc00')}${evBloem(380, 288, '#fff')}${evBloem(58, 296, '#ffcc00')}`,
  bos: `<rect width="400" height="320" fill="#c9f0c0" stroke="none"/><path d="M-10 200C100 170 300 170 410 200V330H-10z" fill="#8bcf74"/>${evSpar(120, 226, .9, '#5aa56a')}${evSpar(290, 224, 1, '#5aa56a')}${evSpar(200, 206, .7, '#5aa56a')}
    ${evSpar(44, 264, 1.7)}${evSpar(366, 262, 1.6)}<path d="M-10 258C120 240 290 244 410 258V330H-10z" fill="#5fa84f"/>
    <g transform="translate(46 296)"><path d="M-8 0V-16H8V0z" fill="#fff"/><path d="M-24-14C-22-42 22-42 24-14z" fill="#e0263a"/><g fill="#fff" stroke="none"><circle cx="-9" cy="-23" r="4"/><circle cx="6" cy="-28" r="4"/><circle cx="13" cy="-19" r="3"/></g></g>`,
  strand: `<rect width="400" height="320" fill="#8ee0ff" stroke="none"/>${evZon()}${evWolk(120, 24, .9)}<path d="M-10 176H410V260H-10z" fill="#2f97dd"/><path d="M160 200q10-8 20 0t20 0M300 214q10-8 20 0t20 0" fill="none" stroke="#fff" stroke-width="4"/>
    <g transform="translate(56 240)"><path d="M-20 0-13-122H13L20 0z" fill="#fff"/><path d="M-15-84-13-112H13L15-84zM-18-28-16.500-56H16.500L18-28z" fill="#e0263a"/><path d="M-13-122V-144H13V-122z" fill="#ffcc00"/><path d="M-20-144 0-164 20-144z" fill="#e0263a"/></g>
    <path d="M-10 240C80 222 260 246 410 226V330H-10z" fill="#ffe0a0"/><path d="M356 292l5-13 13-2-9-9 3-13-12 6-12-6 3 13-9 9 13 2z" fill="#ff8a5c"/><path d="M22 300C14 280 42 270 50 286 56 300 34 306 22 300z" fill="#ffc7d8"/>`,
  bergen: `<rect width="400" height="320" fill="#b7dcff" stroke="none"/>${evZon()}${evWolk(170, 26, .8)}<path d="M150 250 290 78 430 250z" fill="#93a5c9"/><path d="M290 78 322 118 300 110 286 126 270 112 256 120z" fill="#fff"/><path d="M-60 260 88 50 236 260z" fill="#7385b0"/><path d="M88 50 130 110 106 100 90 122 70 100 46 110z" fill="#fff"/>
    <path d="M-10 250C100 232 300 236 410 250V330H-10z" fill="#e9f5ff"/>${evSpar(26, 272, .8)}${evSpar(376, 268, .9)}`,
  nacht: `<rect width="400" height="320" fill="#1c2766" stroke="none"/><g fill="#fff" stroke="none">${EV_STERREN.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${2 + i % 3}"/>`).join('')}</g><circle cx="330" cy="66" r="36" fill="#fff6c9"/><circle cx="318" cy="58" r="6" fill="#ecdc96" stroke="none"/><circle cx="342" cy="78" r="8" fill="#ecdc96" stroke="none"/>
    <path d="M-10 220C100 180 260 214 410 186V330H-10z" fill="#2f4386"/><path d="M10 330V120C6 90-14 84-20 70M10 170C40 150 62 150 80 128M80 128 74 108M80 128 100 120" fill="none" stroke="#0e1440" stroke-width="16"/><path d="M-10 262C120 244 290 246 410 258V330H-10z" fill="#1c2c5e"/>`,
  ruimte: `<rect width="400" height="320" fill="#2a1458" stroke="none"/><g fill="#ffe9a3" stroke="none">${EV_STERREN.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${2 + i % 3}"/>`).join('')}</g><g transform="translate(330 74)"><circle r="32" fill="#ff9a5c"/><path d="M-30-4C-10 6 14 4 31-6M-27 14C-8 22 12 20 28 12" fill="none" stroke="#d9702e"/><ellipse rx="54" ry="13" fill="none" stroke="#ffdf8a" stroke-width="7" transform="rotate(-18)"/></g><circle cx="52" cy="70" r="24" fill="#4fb3ee"/><path d="M36 60c10-10 20 2 14 10s-14 2-14-10zM58 82c4-8 12-6 14-2z" fill="#74c95e" stroke="none"/>
    <path d="M-10 262C100 236 300 236 410 262V330H-10z" fill="#c9c6dc"/><ellipse cx="50" cy="288" rx="24" ry="8" fill="#a5a1c2"/><ellipse cx="352" cy="282" rx="28" ry="9" fill="#a5a1c2"/>`,
  stad: `<rect width="400" height="320" fill="#a5dcff" stroke="none"/>${evZon()}${evWolk(150, 18, .9)}
    ${[[0, 96, 74, '#e8795a', 'M-4 96 37 60 78 96z'], [78, 74, 62, '#ffd27a', 'M74 74V60H88V46H102V32H116V46H130V60H144V74z'], [268, 84, 62, '#8fc7a4', 'M264 84V70H278V56H292V42H306V56H320V70H334V84z'], [334, 104, 74, '#d9738a', 'M330 104 371 66 412 104z']].map(([x, y, b, k, dak]) => `<path d="M${x} ${y}H${x + b}V262H${x}z" fill="${k}"/><path d="${dak}" fill="#7a4a3a"/>${[0, 1, 2].map(i => `<path d="M${x + 11} ${y + 14 + i * 44}h15v24h-15zM${x + b - 26} ${y + 14 + i * 44}h15v24h-15z" fill="#eaf7ff" stroke-width="4"/>`).join('')}`).join('')}
    <path d="M-10 244H410V330H-10z" fill="#b9bfcc"/><path d="M-10 262H410" stroke="#8d94a5"/><g transform="translate(166 0)" opacity=".9"><path d="M-10 244V150" stroke-width="7"/><path d="M-22 150H2L-2 124H-18z" fill="#fff3b0"/></g>`,
  sneeuw: `<rect width="400" height="320" fill="#bfe4fb" stroke="none"/>${evSpar(120, 226, .9, '#6fa3a0')}${evSpar(284, 222, 1, '#6fa3a0')}<path d="M-10 214C100 190 280 196 410 212V330H-10z" fill="#e3f3fd"/>
    ${evSpar(364, 262, 1.5)}<path d="M364 114 382 146 370 142 360 150 350 142 344 146z" fill="#fff"/>
    <g transform="translate(52 0)"><circle cy="240" r="38" fill="#fff"/><circle cy="184" r="27" fill="#fff"/><path d="M-20 164H20M-13 162V136H13V162z" fill="#33333f"/><path d="M0 184 24 190 0 194z" fill="#ff9a3c"/><path d="M-9 176v1M9 176v1M0 226v1M0 244v1" stroke-width="7"/><path d="M-24 204C-8 214 8 214 24 204" stroke="#e0263a" stroke-width="10" fill="none"/></g>
    <path d="M-10 262C120 246 280 250 410 260V330H-10z" fill="#fff"/><g fill="#fff" stroke="none">${EV_STERREN.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + i % 3}"/>`).join('')}</g>`,
  herfst: `<rect width="400" height="320" fill="#ffe3b0" stroke="none"/>${evZon('#ffb03d')}<path d="M-10 200C100 172 300 176 410 200V330H-10z" fill="#d9b25a"/>
    ${[[58, 250, 1.15, '#ec7a2b'], [130, 216, .7, '#ffc42e'], [284, 214, .7, '#d9542b'], [350, 250, 1.1, '#ffb02e']].map(([x, y, g, k]) => `<g transform="translate(${x} ${y}) scale(${g})"><path d="M-8 6V-50H8V6z" fill="#7a5236"/><path d="M0-48C-52-40-60-88-34-104-30-142 30-142 34-104 60-88 52-40 0-48z" fill="${k}"/></g>`).join('')}
    <path d="M-10 256C120 240 290 244 410 256V330H-10z" fill="#b98a3a"/>${[[24, 290, 20, '#ec7a2b'], [96, 300, -30, '#d9542b'], [320, 296, 40, '#ffc42e'], [378, 286, -20, '#ec7a2b'], [170, 120, 30, '#ec7a2b'], [226, 70, -40, '#ffc42e'], [110, 60, 60, '#d9542b']].map(([x, y, h, k]) => `<path transform="translate(${x} ${y}) rotate(${h})" d="M-12 0C-6-11 8-11 14 0 8 11-6 11-12 0zM-18 0H4" fill="${k}" stroke-width="3.500"/>`).join('')}`,
  onderwater: `<rect width="400" height="320" fill="#2f9fdc" stroke="none"/><path d="M60-10 10 330H90L120-10zM230-10 260 330H340L280-10z" fill="#fff" opacity=".13" stroke="none"/>
    ${[[62, 70, 1, '#ff9a3c'], [338, 128, -1, '#ffdf3d'], [54, 168, 1, '#ff7fb0'], [340, 50, -1, '#ff5f5f']].map(([x, y, k, c]) => `<g transform="translate(${x} ${y}) scale(${k} 1)"><path d="M-18 0-40-15V15z" fill="${c}"/><ellipse rx="26" ry="17" fill="${c}"/><circle cx="12" cy="-4" r="3" fill="${EV_INKT}" stroke="none"/><path d="M-2-14C-10-4-10 4-2 14" fill="none" stroke="#fff"/></g>`).join('')}
    <g fill="none" stroke="#fff" stroke-width="4"><circle cx="120" cy="40" r="8"/><circle cx="134" cy="92" r="5"/><circle cx="290" cy="90" r="6"/><circle cx="278" cy="24" r="9"/></g>
    <path d="M24 300C4 270 40 250 20 214M44 300C30 276 60 262 46 236M380 300C400 268 360 250 380 206M356 300C370 276 340 262 354 240" fill="none" stroke="#2f9e5a" stroke-width="13"/><path d="M-10 266C110 246 290 250 410 264V330H-10z" fill="#ffe0a0"/><path d="M322 296C320 276 350 270 354 288 356 302 326 306 322 296z" fill="#ff9db0"/>`,
  jungle: `<rect width="400" height="320" fill="#b9efc0" stroke="none"/><path d="M-10 180C100 150 300 150 410 180V330H-10z" fill="#5cc07a"/><path d="M180-10H226C214 60 218 120 232 196H172C188 120 190 60 180-10z" fill="#8fe3ff"/><path d="M200 10V60M206 90V150M194 120V170" stroke="#fff"/>
    <path d="M36 280C46 200 40 120 20 40H52C66 120 66 200 62 280zM344 280C334 200 340 120 366 50H396C378 130 372 200 376 280z" fill="#8a5a3c"/><path d="M36 50C-10 30-30 50-40 80 0 60 20 60 36 50 20 90 20 110 30 130 46 100 46 70 40 52 70 60 90 80 100 110 104 70 80 44 40 46 60 20 80 10 110 12 80-16 40 0 36 50zM380 60C340 40 310 60 300 90 330 76 356 76 376 66 356 96 352 120 360 140 380 116 388 90 384 66 400 70 420 90 430 110V40C410 20 390 30 380 60z" fill="#2f9e5a"/>
    <path d="M90-10C96 40 128 60 150 30M150 30C160 10 160 0 158-10" fill="none" stroke="#2f7d3a" stroke-width="7"/><path d="M-10 260C120 242 290 246 410 260V330H-10z" fill="#3a9f55"/>${evBloem(26, 286, '#ff5f7e')}${evBloem(370, 284, '#ffcc00')}<path d="M80 304C70 276 80 262 90 254 98 270 100 288 92 304M318 304C310 280 318 264 330 256 336 274 338 290 330 304" fill="#2f7d3a"/>`,
  kasteel: `<rect width="400" height="320" fill="#ffd3e6" stroke="none"/>${evZon()}${evWolk(150, 22, .9)}<path d="M-10 216C100 190 300 190 410 216V330H-10z" fill="#a9dd6c"/>
    <path d="M36 252V120H52V134H68V120H84V134H100V120H116V252zM284 252V120H300V134H316V120H332V134H348V120H364V252z" fill="#c3c9da"/><path d="M8 252V84H60V252zM340 252V84H392V252z" fill="#d9deea"/><path d="M0 84 34 26 68 84zM332 84 366 26 400 84z" fill="#6a5fd0"/><path d="M34 26V2L58 10 34 18M366 26V2L390 10 366 18" fill="#e0263a"/><path d="M26 130V112A8 8 0 0 1 42 112V130zM358 130V112A8 8 0 0 1 374 112V130z" fill="#33333f"/><path d="M116 252V172H284V252z" fill="#c3c9da"/><path d="M116 172V156H134V172H152V156H170V172H188V156H212V172H230V156H248V172H266V156H284V172z" fill="#c3c9da"/>
    <path d="M-10 256C120 240 290 244 410 256V330H-10z" fill="#7cc84f"/>${evBloem(28, 284, '#ff5f7e')}${evBloem(368, 280, '#fff')}`,
  regenboog: `<rect width="400" height="320" fill="#a8e2ff" stroke="none"/><g fill="none" stroke-width="17">${['#ff4d5e', '#ff9a3c', '#ffdf3d', '#5fd068', '#3fa8f7', '#8a5cf0'].map((k, i) => `<path d="M${14 + i * 16} 262C${14 + i * 16} ${-50 + i * 20} ${386 - i * 16} ${-50 + i * 20} ${386 - i * 16} 262" stroke="${k}"/>`).join('')}</g>
    <path d="M-10 236C100 216 300 216 410 236V330H-10z" fill="#8fdc6a"/><path d="M-6 250a24 24 0 0 1 22-36 32 32 0 0 1 60-6 26 26 0 0 1 36 20 18 18 0 0 1-6 26zM294 254a18 18 0 0 1-2-26 26 26 0 0 1 34-20 32 32 0 0 1 60 6 24 24 0 0 1 22 40z" fill="#fff"/><path d="M-10 272C120 256 290 260 410 272V330H-10z" fill="#74c95e"/>${evBloem(30, 290, '#ff5f7e')}${evBloem(366, 288, '#ffcc00')}`,
  boerderij: `<rect width="400" height="320" fill="#a8e2ff" stroke="none"/>${evZon()}${evWolk(190, 24, .9)}<path d="M-10 206C100 180 300 186 410 206V330H-10z" fill="#ffd968"/><path d="M20 226 50 200M70 222 96 196M300 214 330 198M350 222 380 202" stroke="#d9a52e" stroke-width="4"/>
    <path d="M14 256V146L66 98 118 146V256z" fill="#d9402f"/><path d="M4 152 66 92 128 152" fill="none" stroke="#fff" stroke-width="9"/><path d="M40 256V186H92V256z" fill="#fff"/><path d="M40 186 92 256M92 186 40 256"/><rect x="54" y="132" width="24" height="24" fill="#ffe9a8"/><path d="M318 256V132H374V256z" fill="#c3c9da"/><path d="M314 134C314 92 378 92 378 134z" fill="#8b95ad"/><path d="M318 170H374M318 208H374" stroke-width="4"/>
    <path d="M-10 254C120 240 290 244 410 254V330H-10z" fill="#74c95e"/><path d="M-10 284H76M324 284H410M10 268V304M54 268V304M344 268V304M388 268V304" stroke="#fff" stroke-width="10"/>`,
  nest: `<rect width="400" height="320" fill="#bdebff" stroke="none"/>${evZon()}${evWolk(150, 26, .9)}<path d="M-10 60C40 70 70 40 60-10M410 150C370 150 350 120 362 96" fill="none" stroke="#7a5236" stroke-width="12"/><g fill="#5fbf5a"><path d="M20 70C34 40 66 44 74 62 60 84 34 86 20 70zM60 24C76 0 104 6 110 22 96 40 74 42 60 24zM330 124C326 100 346 86 362 92 366 112 350 128 330 124z"/></g>
    <path d="M34 214C26 170 44 134 66 134S108 170 100 214z" fill="#fff"/><path d="M300 214C292 170 310 134 332 134S374 170 366 214z" fill="#ffe0b5"/><g fill="#a9713f" stroke="none" opacity=".55"><circle cx="58" cy="164" r="5"/><circle cx="78" cy="178" r="5"/><circle cx="54" cy="190" r="4"/><circle cx="324" cy="166" r="5"/><circle cx="344" cy="184" r="5"/></g>
    <path d="M-20 206C80 236 320 236 420 206V330H-20z" fill="#a9713f"/><path d="M-10 230C60 252 120 236 180 256M410 226C340 254 280 236 214 258M-10 268C60 262 110 292 170 280M410 270C350 262 300 294 236 284M20 300C80 290 120 310 160 306M380 304C330 292 280 312 250 306M20 214 4 190M378 214 396 192M120 228 108 206M282 228 296 208" stroke="#6e4522" stroke-width="6" fill="none"/>`,
  vulkaan: `<rect width="400" height="320" fill="#ff9a6a" stroke="none"/><path d="M0 0H400V70C300 100 100 100 0 70z" fill="#ff7a5a" stroke="none"/><path d="M250 74C230 40 262 30 262 8 290-14 326-8 330 16 366 16 366 56 336 62 326 84 270 90 250 74z" fill="#6b5a68"/><path d="M150 262 262 92 276 104 290 92 304 104 318 92 440 262z" fill="#6a4a4a"/><path d="M262 92 276 104 290 92 304 104 318 92 332 116C322 150 336 160 326 190 314 206 306 180 308 160 296 150 294 170 292 184 280 196 274 170 278 150 262 146 256 130 246 116z" fill="#ffcc00"/>
    <path d="M-60 262 50 150 160 262z" fill="#855a55"/><g fill="#ffcc00" stroke-width="4"><circle cx="226" cy="50" r="8"/><circle cx="372" cy="96" r="7"/><circle cx="208" cy="96" r="5"/></g><path d="M-10 256C120 242 290 246 410 256V330H-10z" fill="#4a3a44"/><path d="M-10 292C30 280 60 300 96 290M310 296C340 284 370 300 410 288" stroke="#ff8a1c" stroke-width="9" fill="none"/>`
};
function eigenPlekSVG(id){
  // In de 3D-look (js/decor-3d.js) worden de vlakken bol; anders blijft de tekening zoals hij is.
  const bol = typeof bolMaken === 'function' ? bolMaken : (h => h);
  return bol(`<svg class="ev-plek" viewBox="0 0 400 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g stroke="${EV_INKT}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${EV_PLEKKEN[id] || EV_PLEKKEN.tuin}</g></svg>`);
}

// ---- De spullen ----
// doel: [wat, hoeveel, welke]. Zie DOELEN hieronder. Zonder doel heb je het altijd al.
const EV_SOORTEN = { pak: 'Verenpak', hoofd: 'Hoofd', ogen: 'Ogen', nek: 'Nek', vleugel: 'Vleugel', plek: 'Plek' };
const EV_STER = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++){ const a = Math.PI * (i / 5 - .5), q = i % 2 ? r * .46 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); } return d + 'z'; };
const SPULLEN = [
  { soort: 'pak', id: 'koolmees', naam: 'Koolmees' },
  ...['roodborst', 'pimpelmees', 'zwarte-mees', 'merel', 'huismus', 'vink', 'ekster', 'putter', 'goudvink', 'staartmees', 'spreeuw', 'gaai', 'grote-bonte-specht', 'groene-specht', 'goudhaan',
    'ijsvogel', 'wilde-eend', 'fuut', 'meerkoet', 'blauwe-reiger', 'lepelaar', 'ooievaar', 'kievit', 'scholekster', 'zilvermeeuw', 'halsbandparkiet',
    'buizerd', 'slechtvalk', 'bosuil', 'kerkuil', 'sneeuwuil', 'hop', 'bijeneter',
    // zeldzaam: krijgen vanzelf een glimmend vakje met ruitjes
    'zeearend', 'kraanvogel', 'wielewaal', 'patrijs', 'kluut', 'oehoe', 'pestvogel', 'korhoen', 'roze-spreeuw', 'scharrelaar', 'lammergier', 'rode-rotslijster', 'ross-meeuw', 'koningseider', 'roze-pelikaan',
    'haakbek', 'rotskruiper', 'roodkeelnachtegaal'].map(id => ({ soort: 'pak', id, naam: ALLE_VOGELS.find(v => v.id === id).naam, niveau: ALLE_VOGELS.find(v => v.id === id).niveau, doel: ['vogel', 1, id] })),
  { soort: 'pak', id: 'snoep', naam: 'Snoepje', doel: ['dagen', 15] },
  { soort: 'pak', id: 'sterren', naam: 'Sterrenhemel', doel: ['uilen', 4] },
  { soort: 'pak', id: 'regenboog', naam: 'Regenboog', doel: ['zeldzaam', 10] },
  { soort: 'pak', id: 'goud', naam: 'Goud', doel: ['soorten', 100] },

  { soort: 'hoofd', id: 'pet', naam: 'Petje', doel: ['soorten', 1],
    teken: '<path d="M84 76C84 28 118 14 150 14S216 28 216 76C176 62 124 62 84 76Z" fill="#0a74da"/><path d="M150 14V64" fill="none" stroke-width="4"/><path d="M84 76C124 60 176 60 216 76C238 84 252 92 250 100C206 84 130 82 84 76Z" fill="#ffcc00"/><circle cx="150" cy="13" r="6" fill="#ffcc00"/>' },
  { soort: 'hoofd', id: 'feesthoed', naam: 'Feesthoedje', doel: ['soorten', 5],
    teken: `<path d="M104 60 150-34 196 60C168 72 132 72 104 60Z" fill="#ff5fa8"/><path d="M121 26C140 36 160 36 179 26M135-4C146 2 154 2 165-4" stroke="#fff" stroke-width="8" fill="none"/><circle cx="150" cy="-36" r="12" fill="#ffcc00"/>` },
  { soort: 'hoofd', id: 'strohoed', naam: 'Strohoed', doel: ['groep', 10, 'tuin'],
    teken: '<path d="M100 60C100 10 118-4 150-4S200 10 200 60Z" fill="#ffd873"/><path d="M100 60C100 50 101 42 102 34C134 44 166 44 198 34C199 42 200 50 200 60Z" fill="#e0263a"/><path d="M42 66C70 48 230 48 258 66C240 86 60 86 42 66Z" fill="#ffd873"/><path d="M72 68C110 76 190 76 228 68" stroke="#d9a63a" stroke-width="4" fill="none"/>' },
  { soort: 'hoofd', id: 'muts', naam: 'Wollen muts', doel: ['seizoen', 5, 'winter'],
    teken: '<path d="M84 66C82 14 116-2 150-2S218 14 216 66Z" fill="#e0263a"/><path d="M96 30C112 44 122 18 138 32S164 18 178 32 196 24 204 28" stroke="#fff" stroke-width="8" fill="none"/><path d="M78 60C78 50 84 48 90 48H210C216 48 222 50 222 60V72C222 80 216 82 210 82H90C84 82 78 80 78 72Z" fill="#fff"/><path d="M104 54V76M127 54V76M150 54V76M173 54V76M196 54V76" stroke="#c4deef" stroke-width="4"/><circle cx="150" cy="-10" r="17" fill="#fff"/>' },
  { soort: 'hoofd', id: 'bloemenkrans', naam: 'Bloemenkrans', doel: ['seizoen', 5, 'lente'],
    teken: '<path d="M82 76C110 48 190 48 218 76" stroke="#3b8a3a" stroke-width="11" fill="none"/>' + [[84, 74, '#ff5f7e'], [106, 57, '#fff'], [134, 49, '#ffcc00'], [166, 49, '#ff9df0'], [194, 57, '#fff'], [216, 74, '#ff5f7e']].map(([x, y, k]) => `<g transform="translate(${x} ${y})" stroke-width="3.500">${[0, 1, 2, 3, 4].map(i => `<circle cx="${(Math.sin(i * 1.257) * 9).toFixed(1)}" cy="${(-Math.cos(i * 1.257) * 9).toFixed(1)}" r="8" fill="${k}"/>`).join('')}<circle r="6" fill="#ff9f1c"/></g>`).join('') },
  { soort: 'hoofd', id: 'kapitein', naam: 'Kapiteinspet', doel: ['groep', 10, 'kust'],
    teken: '<path d="M92 58C66 30 84 0 150-2S234 30 208 58Z" fill="#fff"/><path d="M92 54H208V78C170 66 130 66 92 78Z" fill="#22417a"/><path d="M92 78C130 64 170 64 208 78C196 94 104 94 92 78Z" fill="#33333f"/><path d="M150 18V46M140 26H160M136 36C138 48 162 48 164 36" stroke="#ff9f1c" fill="none"/>' },
  { soort: 'hoofd', id: 'ridder', naam: 'Ridderhelm', doel: ['groep', 6, 'roof'],
    teken: '<path d="M152 2C146-34 176-50 210-38C196-30 196-14 182-6Z" fill="#e0263a"/><path d="M76 88C72 26 110 2 150 2S228 26 224 88L206 90C200 74 176 70 150 70S100 74 94 90Z" fill="#b9c4d6"/><path d="M150 4V68" stroke-width="5"/><path d="M96 50H132M168 50H204" stroke-width="7"/><g fill="#ffcc00" stroke-width="4"><circle cx="85" cy="76" r="6"/><circle cx="215" cy="76" r="6"/></g>' },
  { soort: 'hoofd', id: 'tovenaar', naam: 'Tovenaarshoed', doel: ['uilen', 3],
    teken: `<path d="M98 58C122 18 128-26 176-44C172-30 178-22 186-16C174-12 170-8 176 4C182 24 192 42 202 58Z" fill="#6a3fd0"/><path d="M50 68C76 48 224 48 250 68C230 86 70 86 50 68Z" fill="#6a3fd0"/><g fill="#ffcc00" stroke-width="3"><path d="${EV_STER(146, 28, 13)}"/><path d="${EV_STER(158, -8, 8)}"/></g>` },
  { soort: 'hoofd', id: 'kroon', naam: 'Kroon', doel: ['soorten', 50],
    teken: '<path d="M92 66 80 4 116 32 150-14 184 32 220 4 208 66C172 54 128 54 92 66Z" fill="#ffcc00"/><circle cx="80" cy="2" r="8" fill="#e0263a"/><circle cx="150" cy="-16" r="9" fill="#0a74da"/><circle cx="220" cy="2" r="8" fill="#e0263a"/><path d="M150 26l9 11-9 11-9-11z" fill="#ff5fa8" stroke-width="4"/>' },

  { soort: 'hoofd', id: 'eierschaal', naam: 'Eierschaal', doel: ['soorten', 3],
    teken: '<path d="M80 80C78 22 116-8 150-8S222 22 220 80L200 62 182 82 162 60 142 82 122 62 102 82Z" fill="#fffaf0"/><path d="M118 24q9-9 15 0t-6 13q-11-2-9-13zM172 14q9-4 11 5t-9 6z" fill="#8fcdf5" stroke="none"/>' },
  { soort: 'hoofd', id: 'piraat', naam: 'Piratenhoed', doel: ['groep', 5, 'kust'],
    teken: '<path d="M56 74C60 40 76 36 92 40 96 0 124-22 150-22S204 0 208 40C224 36 240 40 244 74 200 54 100 54 56 74Z" fill="#33333f"/><path d="M70 62C110 44 190 44 230 62" stroke="#ffcc00" fill="none"/><circle cx="150" cy="8" r="15" fill="#fff" stroke-width="4"/><path d="M143 18H157V28H143Z" fill="#fff" stroke-width="4"/><path d="M144 7v1M156 7v1" stroke-width="7"/><path d="M122 34 178 40M178 34 122 40" stroke="#fff" stroke-width="5"/>' },
  { soort: 'hoofd', id: 'cowboy', naam: 'Cowboyhoed', doel: ['groep', 8, 'weide'],
    teken: '<path d="M98 58C98 8 112-20 132-18 142-16 146-8 150-8S158-16 168-18C188-20 202 8 202 58Z" fill="#b5743f"/><path d="M99 54C99 46 100 38 101 32 134 42 166 42 199 32 200 38 201 46 201 54Z" fill="#5a3422"/><path d="M34 44C48 60 70 52 96 50 130 56 170 56 204 50 230 52 252 60 266 44 262 78 214 84 150 84S38 78 34 44Z" fill="#b5743f"/><path d="M150 36l4 6 7 1-5 5 1 7-7-3-7 3 1-7-5-5 7-1z" fill="#ffcc00" stroke-width="3"/>' },
  { soort: 'hoofd', id: 'koksmuts', naam: 'Koksmuts', doel: ['groep', 15, 'tuin'],
    teken: '<path d="M98 50C62 46 62-2 100-2 104-36 140-42 152-24 172-44 206-28 202 0 240 0 238 46 202 50Z" fill="#fff"/><path d="M96 42H204V74C168 64 132 64 96 74Z" fill="#fff"/><path d="M126 36V16M150 34V8M174 36V16" stroke="#c4deef"/>' },
  { soort: 'hoofd', id: 'koptelefoon', naam: 'Koptelefoon', doel: ['soorten', 20], kader: '40 0 220 150',
    teken: '<path d="M74 104C64 6 236 6 226 104" fill="none" stroke-width="20"/><path d="M74 104C64 6 236 6 226 104" fill="none" stroke="#0a74da" stroke-width="9"/><rect x="56" y="82" width="30" height="52" rx="14" fill="#ffcc00"/><rect x="214" y="82" width="30" height="52" rx="14" fill="#ffcc00"/>' },
  { soort: 'hoofd', id: 'brandweer', naam: 'Brandweerhelm', doel: ['plekken', 5],
    teken: '<path d="M90 64C88 14 116-6 150-6S212 14 210 64Z" fill="#e0263a"/><path d="M150-6C142-16 132-16 126-8 138-2 142 20 142 58H158C158 20 162-2 174-8 168-16 158-16 150-6Z" fill="#ffcc00"/><path d="M60 72C84 50 216 50 240 72 214 90 86 90 60 72Z" fill="#e0263a"/><path d="M130 24H170V46C170 58 150 66 150 66S130 58 130 46Z" fill="#fff"/><path d="M150 32C158 42 160 46 156 52H144C140 46 144 42 150 32Z" fill="#ff9a3c" stroke-width="3"/>' },
  { soort: 'hoofd', id: 'ruimtehelm', naam: 'Ruimtehelm', doel: ['soorten', 125], kader: '30 -44 240 220',
    teken: '<path d="M208 16V-14" stroke-width="7"/><circle cx="208" cy="-20" r="8" fill="#e0263a"/><circle cx="150" cy="86" r="94" fill="#bfeaff" fill-opacity=".16"/><path d="M82 66C88 40 104 22 126 14" stroke="#fff" stroke-width="11" fill="none"/><path d="M72 154C110 186 190 186 228 154L236 172C190 206 110 206 64 172Z" fill="#fff"/><path d="M108 185v1M150 191v1M192 185v1" stroke="#0a74da" stroke-width="10"/>' },

  { soort: 'ogen', id: 'bril', naam: 'Slimme bril', doel: ['soorten', 10],
    teken: '<circle cx="122" cy="108" r="25" fill="#fff" fill-opacity=".08"/><circle cx="178" cy="108" r="25" fill="#fff" fill-opacity=".08"/><path d="M147 104C149 101 151 101 153 104M97 104 80 98M203 104 220 98" fill="none"/>' },
  { soort: 'ogen', id: 'zonnebril', naam: 'Zonnebril', doel: ['groep', 5, 'kust'],
    teken: '<path d="M88 90H146V104C146 130 96 132 92 106ZM212 90H154V104C154 130 204 132 208 106Z" fill="#33333f"/><path d="M80 90H220" fill="none"/><path d="M104 100 116 114M170 100 182 114" stroke="#fff" stroke-width="5"/>' },
  { soort: 'ogen', id: 'ooglapje', naam: 'Ooglapje', doel: ['zeldzaam', 1],
    teken: '<path d="M80 92C110 82 150 66 208 60" fill="none"/><path d="M100 92C116 84 134 84 146 88C150 116 136 130 124 130S100 116 100 92Z" fill="#33333f"/>' },
  { soort: 'ogen', id: 'duikbril', naam: 'Duikbril', doel: ['groep', 10, 'water'],
    teken: '<path d="M78 98H96M204 98H222" stroke-width="13"/><path d="M96 88C96 80 102 78 108 78H192C198 78 204 80 204 88V112C204 128 194 132 184 132 172 132 164 120 150 120S128 132 116 132C106 132 96 128 96 112Z" fill="#7fe0ff" fill-opacity=".45" stroke="#ff9a3c" stroke-width="13"/><path d="M96 88C96 80 102 78 108 78H192C198 78 204 80 204 88V112C204 128 194 132 184 132 172 132 164 120 150 120S128 132 116 132C106 132 96 128 96 112Z" fill="none" stroke-width="4"/><path d="M228 120V44" stroke-width="17"/><path d="M228 120V44" stroke="#ffcc00" stroke-width="8"/>' },
  { soort: 'ogen', id: 'sterrenbril', naam: 'Sterrenbril', doel: ['soorten', 75],
    teken: `<path d="${EV_STER(121, 108, 35)}" fill="#ff5fa8" fill-opacity=".6"/><path d="${EV_STER(179, 108, 35)}" fill="#ff5fa8" fill-opacity=".6"/>` },

  { soort: 'ogen', id: 'hartjesbril', naam: 'Hartjesbril', doel: ['groep', 3, 'tuin'],
    teken: '<path d="M92 98 78 94M208 98 222 94M143 104H157" fill="none"/>' + [121, 179].map(x => `<path transform="translate(${x} 106)" d="M0 26C-20 12-30 0-26-14-20-28-4-26 0-12 4-26 20-28 26-14 30 0 20 12 0 26Z" fill="#ff3d6e" fill-opacity=".6"/>`).join('') },
  { soort: 'ogen', id: 'masker', naam: 'Heldenmasker', doel: ['groep', 4, 'roof'],
    teken: '<path d="M78 92C100 74 134 80 150 92 166 80 200 74 222 92 224 124 202 138 180 134 166 132 158 122 150 118 142 122 134 132 120 134 98 138 76 124 78 92ZM124 91A17 17 0 1 0 124.100 91ZM176 91A17 17 0 1 0 176.100 91Z" fill="#e0263a" fill-rule="evenodd"/>' },
  { soort: 'ogen', id: 'bioscoopbril', naam: '3D-bril', doel: ['dagen', 7],
    teken: '<path d="M80 86H220V108C220 126 204 132 188 132 170 132 162 122 150 114 138 122 130 132 112 132 96 132 80 126 80 108Z" fill="#fff"/><path d="M90 94H142V106C134 120 124 124 112 124 98 124 90 118 90 106Z" fill="#ff3d4f" fill-opacity=".8" stroke-width="4"/><path d="M210 94H158V106C166 120 176 124 188 124 202 124 210 118 210 106Z" fill="#2f8fff" fill-opacity=".8" stroke-width="4"/>' },
  { soort: 'ogen', id: 'skibril', naam: 'Skibril', doel: ['seizoen', 15, 'winter'],
    teken: '<path d="M84 94H70V114H84ZM216 94H230V114H216Z" fill="#ff9a3c"/><path d="M96 80H204C214 80 216 88 216 104S206 134 188 134C168 134 164 122 150 122S132 134 112 134C94 134 84 120 84 104S86 80 96 80Z" fill="#8f74ff" fill-opacity=".42"/><path d="M94 106 108 88M98 118 104 110M196 124 206 111" stroke="#fff" stroke-width="5"/>' },
  { soort: 'ogen', id: 'monocle', naam: 'Deftig oogglas', doel: ['soorten', 40],
    teken: '<circle cx="176" cy="108" r="26" fill="#fff" fill-opacity=".1" stroke-width="13"/><circle cx="176" cy="108" r="26" fill="none" stroke="#ffcc00" stroke-width="5"/><path d="M199 122C214 142 206 164 216 184" stroke="#1a1b2e" stroke-width="4" fill="none"/>' },

  { soort: 'nek', id: 'strik', naam: 'Strikje', doel: ['groep', 5, 'tuin'],
    teken: '<path d="M150 176C130 156 112 156 108 162V194C112 200 130 200 150 180C170 200 188 200 192 194V162C188 156 170 156 150 176Z" fill="#e0263a"/><circle cx="150" cy="178" r="10" fill="#ff8a94"/>' },
  { soort: 'nek', id: 'sjaal', naam: 'Warme sjaal', doel: ['groep', 5, 'bos'],
    teken: '<path d="M170 180 184 250 212 244 200 176Z" fill="#2f9e5a"/><path d="M181 232 209 226" stroke="#fff" stroke-width="8"/><path d="M78 154C110 176 190 176 222 154C230 162 232 172 230 182C190 206 110 206 70 182C68 172 70 162 78 154Z" fill="#2f9e5a"/><path d="M108 172 104 194M142 176V198M176 174 180 196" stroke="#fff" stroke-width="8"/>' },
  { soort: 'nek', id: 'bloemenketting', naam: 'Bloemenketting', doel: ['groep', 10, 'weide'],
    teken: '<path d="M76 160C96 224 204 224 224 160" stroke="#3b8a3a" fill="none"/>' + [[78, 166, '#ffcc00'], [92, 188, '#ff5f7e'], [118, 204, '#fff'], [150, 209, '#ffcc00'], [182, 204, '#ff5f7e'], [208, 188, '#fff'], [222, 166, '#ffcc00']].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="12" fill="${k}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="4" fill="#ff9f1c" stroke="none"/>`).join('') },
  { soort: 'nek', id: 'verrekijker', naam: 'Verrekijker', doel: ['soorten', 25],
    teken: '<path d="M78 158C100 184 118 196 128 204M222 158C200 184 182 196 172 204" stroke="#7a5236" stroke-width="7" fill="none"/><path d="M116 200H142L148 246H108ZM158 200H184L192 246H152Z" fill="#3c4a63"/><path d="M141 212H159V228H141Z" fill="#ffcc00"/><ellipse cx="128" cy="247" rx="20" ry="8" fill="#7fe0ff"/><ellipse cx="172" cy="247" rx="20" ry="8" fill="#7fe0ff"/>' },
  { soort: 'nek', id: 'cape', naam: 'Heldencape', doel: ['groep', 10, 'roof'],
    achter: '<path d="M84 152C50 200 26 256 14 300C60 286 80 304 110 292H190C220 304 246 286 288 302C274 256 250 200 216 152Z" fill="#e0263a"/>',
    teken: '<path d="M80 152C110 174 190 174 220 152L226 168C190 194 110 194 74 168Z" fill="#e0263a"/><circle cx="150" cy="180" r="13" fill="#ffcc00"/>' },
  { soort: 'nek', id: 'medaille', naam: 'Gouden medaille', doel: ['soorten', 100],
    teken: `<path d="M84 156 142 216 158 216 216 156 198 160 150 204 102 160Z" fill="#0a74da"/><circle cx="150" cy="234" r="26" fill="#ffcc00"/><path d="${EV_STER(150, 235, 15)}" fill="#fff" stroke-width="4"/>` },

  { soort: 'nek', id: 'bel', naam: 'Belletje', doel: ['groep', 3, 'weide'],
    teken: '<path d="M78 156C112 184 188 184 222 156L226 168C190 196 110 196 74 168Z" fill="#0a74da"/><path d="M130 216C130 180 170 180 170 216L178 224H122Z" fill="#ffcc00"/><circle cx="150" cy="230" r="8" fill="#ff9a3c"/>' },
  { soort: 'nek', id: 'stropdas', naam: 'Stropdas', doel: ['soorten', 15],
    teken: '<path d="M80 154C104 172 130 178 150 178S196 172 220 154L212 178 172 196 150 180 128 196 88 178Z" fill="#fff"/><path d="M138 176H162L158 194 172 250 150 272 128 250 142 194Z" fill="#6a3fd0"/><path d="M139 216 163 204M134 240 168 224" stroke="#ffcc00" stroke-width="7"/>', kader: '54 142 192 140' },
  { soort: 'nek', id: 'bandana', naam: 'Bandana', doel: ['plekken', 4],
    teken: '<path d="M76 154C110 176 190 176 224 154L230 170C214 184 180 220 150 238 120 220 86 184 70 170Z" fill="#ff8a1c"/><g fill="#fff" stroke="none"><circle cx="112" cy="186" r="6"/><circle cx="150" cy="184" r="6"/><circle cx="188" cy="186" r="6"/><circle cx="132" cy="206" r="6"/><circle cx="168" cy="206" r="6"/><circle cx="150" cy="222" r="5"/></g>' },
  { soort: 'nek', id: 'lampjes', naam: 'Lampjesslinger', doel: ['seizoen', 8, 'winter'],
    teken: '<path d="M74 164C100 214 200 214 226 164" stroke="#2f7d3a" stroke-width="7" fill="none"/>' + [[84, 184, 30, '#ff4d5e'], [108, 202, 16, '#ffdf3d'], [136, 212, 5, '#3fb2f7'], [164, 212, -5, '#5fd068'], [192, 202, -16, '#ff4d5e'], [216, 184, -30, '#ffdf3d']].map(([x, y, h, k]) => `<g transform="translate(${x} ${y}) rotate(${h})" stroke-width="4"><circle cy="12" r="19" fill="${k}" opacity=".3" stroke="none"/><path d="M-6 0H6L9 12C9 26-9 26-9 12Z" fill="${k}"/></g>`).join('') },
  { soort: 'nek', id: 'parels', naam: 'Parelketting', doel: ['groep', 8, 'kust'],
    teken: [[80, 166], [91, 181], [105, 193], [122, 202], [141, 207], [159, 207], [178, 202], [195, 193], [209, 181], [220, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fdf3ff" stroke-width="4"/>`).join('') + '<path d="M150 210C164 226 160 242 150 242S136 226 150 210Z" fill="#7fe0ff" stroke-width="4"/>' },
  { soort: 'nek', id: 'rugzak', naam: 'Rugzak', doel: ['dagen', 12], kader: '34 134 232 170',
    achter: '<path d="M52 170C52 140 90 130 150 130S248 140 248 170V262C248 282 230 288 210 288H90C70 288 52 282 52 262Z" fill="#2f9e5a"/>',
    teken: '<path d="M92 150C84 186 88 224 98 262M208 150C216 186 212 224 202 262" stroke-width="22" fill="none"/><path d="M92 150C84 186 88 224 98 262M208 150C216 186 212 224 202 262" stroke="#3fc474" stroke-width="11" fill="none"/><path d="M91 206H209" stroke-width="15"/><path d="M93 206H207" stroke="#3fc474" stroke-width="5"/><rect x="138" y="196" width="24" height="20" rx="4" fill="#ffcc00"/>' },

  { soort: 'vleugel', id: 'vlag', naam: 'Vlaggetje', doel: ['plekken', 3],
    teken: '<path d="M276 150V-20" stroke-width="8"/><path d="M280-18C300-30 314-8 338-18V40C314 50 300 28 280 40Z" fill="#fff"/><path d="M280-18C300-30 314-8 338-18V2C314 12 300-10 280 2Z" fill="#e0263a"/><path d="M280 21C300 9 314 31 338 21V40C314 50 300 28 280 40Z" fill="#0a74da"/>' },
  { soort: 'vleugel', id: 'ballon', naam: 'Ballon', doel: ['dagen', 5],
    teken: '<path d="M276 118C266 90 296 72 286 42" fill="none" stroke-width="4"/><path d="M286 40C250 20 250-42 288-42S328 20 286 40Z" fill="#ff5fa8"/><path d="M280 48 286 38 294 47Z" fill="#ff5fa8"/><path d="M272-10C272-20 278-28 286-28" stroke="#fff" fill="none"/>' },
  { soort: 'vleugel', id: 'ijsje', naam: 'IJsje', doel: ['seizoen', 5, 'zomer'], kader: '232 -14 100 152',
    teken: '<path d="M250 64H306L278 132Z" fill="#f0b562"/><path d="M264 66 288 108M292 66 268 108" stroke="#a8683a" stroke-width="4"/><path d="M246 64C238 38 262 32 262 32C262 4 298 4 298 32C298 32 320 40 310 64C296 74 260 74 246 64Z" fill="#ff9dc4"/><circle cx="282" cy="6" r="9" fill="#e0263a"/>' },
  { soort: 'vleugel', id: 'camera', naam: 'Fototoestel', doel: ['dagen', 10], kader: '240 46 96 94',
    teken: '<path d="M250 72H264L270 60H294L300 72H326V126H250Z" fill="#3c4a63"/><path d="M250 86H326" stroke-width="4"/><circle cx="286" cy="100" r="20" fill="#fff"/><circle cx="286" cy="100" r="11" fill="#0aa3d8" stroke-width="4"/><circle cx="315" cy="80" r="3" fill="#ffcc00"/>' },
  { soort: 'vleugel', id: 'hengel', naam: 'Hengel', doel: ['groep', 15, 'water'],
    teken: '<path d="M264 158 326-20" stroke="#1a1b2e" stroke-width="12"/><path d="M265 155 325-17" stroke="#d99a4e" stroke-width="5"/><path d="M326-20C338 30 336 60 334 84" fill="none" stroke-width="3"/><path d="M334 82C318 94 318 116 332 130L324 144H344L336 130C350 116 350 94 334 82Z" fill="#ff9a3c" stroke-width="5"/><circle cx="334" cy="100" r="3" fill="#1a1b2e" stroke="none"/>' },
  { soort: 'vleugel', id: 'lantaarn', naam: 'Lantaarn', doel: ['uilen', 2], kader: '226 12 120 118',
    teken: '<circle cx="286" cy="76" r="56" fill="#ffe45c" opacity=".4" stroke="none"/><path d="M272 40C272 14 300 14 300 40" fill="none"/><path d="M260 48H312L304 106H268Z" fill="#fff3b0"/><path d="M256 48 268 34H304L316 48ZM262 106H310V118H262Z" fill="#3c4a63"/><path d="M286 98C270 88 282 74 286 62C290 74 302 88 286 98Z" fill="#ff9a3c" stroke-width="4"/>' },
  { soort: 'vleugel', id: 'toverstaf', naam: 'Toverstaf', doel: ['zeldzaam', 3],
    teken: `<path d="M262 154 292 44" stroke-width="12"/><path d="M263 151 291 47" stroke="#8a5cf0" stroke-width="5"/><path d="${EV_STER(296, 24, 36)}" fill="#ffcc00"/><g stroke="none" fill="#ff5fa8"><circle cx="336" cy="62" r="5"/><circle cx="246" cy="0" r="5"/><circle cx="330" cy="-20" r="4"/></g>` },

  { soort: 'vleugel', id: 'voerbol', naam: 'Vetbol', doel: ['seizoen', 3, 'winter'], kader: '224 -36 112 150',
    teken: '<path d="M280 24V-6M280-6C268-22 292-30 294-16" fill="none"/><circle cx="280" cy="66" r="42" fill="#f3d9a0"/><path d="M250 38C270 60 290 82 308 96M240 62C256 80 270 94 284 106M272 26C290 44 306 60 320 76M310 38C290 60 270 82 252 96M320 62C304 80 290 94 276 106M288 26C270 44 254 60 240 76" stroke="#4fb03a" stroke-width="4" fill="none"/><path d="M262 60v1M284 52v1M296 72v1M274 84v1" stroke="#7a4a2a" stroke-width="8"/>' },
  { soort: 'vleugel', id: 'tulp', naam: 'Tulp', doel: ['seizoen', 3, 'lente'],
    teken: '<path d="M274 150C276 110 280 80 282 50" stroke-width="15" fill="none"/><path d="M274 150C276 110 280 80 282 50" stroke="#4fb03a" stroke-width="6" fill="none"/><path d="M278 104C296 96 312 76 314 52 294 60 282 78 278 104Z" fill="#4fb03a"/><path d="M254-6C262-2 266 2 270 8 274-6 280-16 284-20 290-14 294-4 298 8 302 2 308-2 316-6 320 30 308 54 284 54S250 30 254-6Z" fill="#ff4d6e"/><path d="M270 10C268 28 274 40 282 48" fill="none" stroke-width="4"/>' },
  { soort: 'vleugel', id: 'microfoon', naam: 'Microfoon', doel: ['groep', 8, 'tuin'],
    teken: '<path d="M262 150 286 66 306 72 276 154Z" fill="#33333f"/><circle cx="303" cy="42" r="30" fill="#b9c4d6"/><path d="M280 30 326 54M288 18 332 42M276 46 312 68M318 18 290 66M330 34 306 70M300 14 278 54" stroke-width="3"/><path d="M282 62 312 72" stroke="#ffcc00" stroke-width="9"/>' },
  { soort: 'vleugel', id: 'loep', naam: 'Vergrootglas', doel: ['soorten', 12],
    teken: '<path d="M264 152 284 90" stroke-width="20"/><path d="M265 149 282 97" stroke="#d9542b" stroke-width="9"/><circle cx="298" cy="50" r="40" fill="#dff6ff" fill-opacity=".7" stroke-width="16"/><circle cx="298" cy="50" r="40" fill="none" stroke="#ffcc00" stroke-width="6"/><path d="M276 44C280 32 288 26 298 24" stroke="#fff" stroke-width="7" fill="none"/>' },
  { soort: 'vleugel', id: 'paraplu', naam: 'Paraplu', doel: ['seizoen', 5, 'herfst'],
    teken: '<path d="M276 20V150C276 168 256 168 256 154" fill="none" stroke-width="9"/><path d="M216 26C216-20 246-40 276-40S336-20 336 26C326 14 306 14 296 26 290 14 262 14 256 26 246 14 226 14 216 26Z" fill="#ffcc00"/><path d="M256 26C256 0 264-24 276-40 288-24 296 0 296 26 290 14 262 14 256 26Z" fill="#e0263a"/>' },
  { soort: 'vleugel', id: 'vogelgids', naam: 'Vogelboek', doel: ['soorten', 30], kader: '232 24 104 118',
    teken: '<path d="M246 40H316C322 40 324 44 324 48V124C324 130 320 132 316 132H246Z" fill="#0a74da"/><path d="M246 40H258V132H246Z" fill="#075aa9"/><path d="M250 132C242 122 250 116 258 116H322" stroke="#fff" fill="none"/><circle cx="290" cy="78" r="21" fill="#ffcc00" stroke-width="4"/><path d="M278 80C282 92 298 92 300 80L306 74 298 72C294 64 284 68 286 78Z" fill="#e0263a" stroke-width="3"/>' },
  { soort: 'vleugel', id: 'schatkaart', naam: 'Schatkaart', doel: ['plekken', 8], kader: '232 24 104 118',
    teken: '<path d="M240 36C254 24 262 46 278 36S304 24 326 38L322 116C306 106 296 124 280 114S256 124 244 112Z" fill="#f6dca0"/><path d="M254 98C262 80 274 96 282 80S290 62 298 62" stroke="#7a4a2a" stroke-dasharray="7 9" fill="none"/><path d="M298 50 312 66M312 50 298 66" stroke="#e0263a" stroke-width="7"/><path d="M256 60 264 48 272 60Z" fill="#4fb03a" stroke-width="4"/>' },

  // Een vol rijtje eitjes op Mijn vogels: elk rijtje heeft zijn eigen cadeau (wens Jakob, 25 dec 2026).
  { soort: 'hoofd', id: 'nestje', naam: 'Nestje', doel: ['rijtje', 5, 1],
    teken: '<ellipse cx="118" cy="14" rx="19" ry="25" transform="rotate(-10 118 14)" fill="#bfe8ff"/><ellipse cx="182" cy="14" rx="19" ry="25" transform="rotate(10 182 14)" fill="#ffd9a8"/><ellipse cx="150" cy="8" rx="20" ry="27" fill="#fff"/><g fill="#1a1b2e" stroke="none" opacity=".35"><circle cx="143" cy="0" r="3"/><circle cx="156" cy="8" r="3"/><circle cx="114" cy="6" r="3"/><circle cx="186" cy="6" r="3"/></g><path d="M66 26C96 38 204 38 234 26 234 62 204 76 150 76S66 62 66 26Z" fill="#a9713f"/><path d="M78 42C104 54 130 50 150 58M222 42C196 54 176 48 158 60M96 62C120 60 140 72 162 68M60 34 44 24M238 36 256 28M88 34 104 44M200 36 184 46" stroke="#6e4522" stroke-width="5" fill="none"/>' },
  { soort: 'vleugel', id: 'paasei', naam: 'Versierd ei', doel: ['rijtje', 5, 2], kader: '224 -4 112 144',
    teken: '<path d="M280 6C304 6 324 48 324 80S304 130 280 130 236 112 236 80 256 6 280 6Z" fill="#ffcc00"/><path d="M243 48 256 60 268 46 280 60 292 46 304 60 317 48C322 58 324 70 324 80L238 80C236 70 238 58 243 48Z" fill="#ff5fa8" stroke-width="4"/><path d="M237 92H323" stroke="#0a74da" stroke-width="9"/><g fill="#fff" stroke-width="3"><circle cx="258" cy="110" r="6"/><circle cx="280" cy="114" r="6"/><circle cx="302" cy="110" r="6"/></g><path d="M266 32C268 26 272 22 276 20" stroke="#fff" fill="none"/>' },
  { soort: 'ogen', id: 'eitjesbril', naam: 'Eitjesbril', doel: ['rijtje', 5, 3],
    teken: '<path d="M96 104 78 98M204 104 222 98M145 104H155" fill="none"/>' + [120, 180].map(x => `<path transform="translate(0 -5)" d="M${x} 70C${x + 18} 70 ${x + 27} 98 ${x + 27} 112S${x + 15} 138 ${x} 138 ${x - 27} 126 ${x - 27} 112 ${x - 18} 70 ${x} 70Z" fill="#ffe45c" fill-opacity=".3" stroke-width="13"/><path transform="translate(0 -5)" d="M${x} 70C${x + 18} 70 ${x + 27} 98 ${x + 27} 112S${x + 15} 138 ${x} 138 ${x - 27} 126 ${x - 27} 112 ${x - 18} 70 ${x} 70Z" fill="none" stroke="#ff8a1c" stroke-width="5"/>`).join('') },
  { soort: 'vleugel', id: 'lolly', naam: 'Lolly', doel: ['rijtje', 5, 4],
    teken: '<path d="M270 152 288 60" stroke-width="13"/><path d="M271 149 288 60" stroke="#fff" stroke-width="5"/><circle cx="292" cy="22" r="42" fill="#ff7fb0"/><path d="M292 22C292 12 306 14 306 26 306 42 282 42 278 24 276 2 304-4 316 12 328 34 310 56 288 52" fill="none" stroke="#fff" stroke-width="7"/>' },
  { soort: 'hoofd', id: 'propellerpet', naam: 'Propellerpet', doel: ['rijtje', 5, 5],
    teken: '<path d="M150-16V-34" stroke-width="8"/><path d="M150-34C130-54 96-50 88-38 104-24 132-24 150-34ZM150-34C170-14 204-18 212-30 196-44 168-44 150-34Z" fill="#ffcc00"/><circle cx="150" cy="-34" r="7" fill="#e0263a"/><path d="M88 62C84 6 116-16 150-16S216 6 212 62Z" fill="#0a74da"/><path d="M122 62C120 20 134-10 150-16 166-10 180 20 178 62Z" fill="#e0263a"/><path d="M76 62C110 52 190 52 224 62 226 74 218 78 210 76 174 68 126 68 90 76 82 78 74 74 76 62Z" fill="#ffcc00"/>' },
  { soort: 'nek', id: 'fluitje', naam: 'Fluitje', doel: ['rijtje', 5, 6], kader: '62 146 176 110',
    teken: '<path d="M76 158C94 194 128 204 146 210M224 158C206 194 172 204 154 210" stroke="#e0263a" stroke-width="7" fill="none"/><path d="M118 210H184V228H164C164 248 150 254 138 252 122 250 114 238 114 226 114 218 114 214 118 210Z" fill="#ffcc00"/><circle cx="138" cy="231" r="9" fill="#fff" stroke-width="4"/><path d="M164 210V220" stroke-width="7"/>' },
  { soort: 'vleugel', id: 'windmolentje', naam: 'Windmolentje', doel: ['rijtje', 5, 8],
    teken: '<path d="M272 152 286 20" stroke-width="12"/><path d="M273 149 286 24" stroke="#fff" stroke-width="4"/><g stroke-width="5"><path d="M286 14C286-14 300-34 322-32 322-10 308 8 286 14Z" fill="#e0263a"/><path d="M286 14C314 14 334 28 332 50 310 50 292 36 286 14Z" fill="#ffcc00"/><path d="M286 14C286 42 272 62 250 60 250 38 264 20 286 14Z" fill="#0a74da"/><path d="M286 14C258 14 238 0 240-22 262-22 280-8 286 14Z" fill="#3fc474"/></g><circle cx="286" cy="14" r="8" fill="#fff" stroke-width="4"/>' },
  { soort: 'nek', id: 'clownskraag', naam: 'Clownskraag', doel: ['rijtje', 5, 9],
    teken: [[78, 168, '#ffcc00'], [222, 168, '#ffcc00'], [98, 184, '#e0263a'], [202, 184, '#e0263a'], [123, 193, '#0a74da'], [177, 193, '#0a74da'], [150, 197, '#3fc474']].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="19" fill="${k}"/>`).join('') + '<path d="M78 152C110 174 190 174 222 152L226 166C190 190 110 190 74 166Z" fill="#fff"/>' },
  { soort: 'nek', id: 'zwemband', naam: 'Zwemband', doel: ['rijtje', 5, 10], kader: '34 186 232 100',
    teken: '<path d="M56 214C84 196 216 196 244 214 262 226 262 252 240 262 200 280 100 280 60 262 38 252 38 226 56 214Z" fill="#fff"/><path d="M84 203 78 268 112 274 114 200ZM216 203 222 268 188 274 186 200ZM136 199H164V276H136Z" fill="#ff5f5f" stroke-width="5"/><path d="M58 226C62 220 68 218 74 216" stroke="#bfe3ff" fill="none"/>' },
  { soort: 'hoofd', id: 'konijnenoren', naam: 'Konijnenoren', doel: ['rijtje', 5, 11],
    teken: '<path d="M118 46C92 20 84-40 108-48 134-48 142 10 138 44ZM182 46C208 20 216-40 192-48 166-48 158 10 162 44Z" fill="#fff"/><path d="M121 32C106 10 100-26 110-32 122-30 128 8 127 32ZM179 32C194 10 200-26 190-32 178-30 172 8 173 32Z" fill="#ffb3cf" stroke="none"/><path d="M80 72C92 26 208 26 220 72" fill="none" stroke-width="16"/><path d="M80 72C92 26 208 26 220 72" fill="none" stroke="#ff5fa8" stroke-width="6"/>' },
  { soort: 'ogen', id: 'pixelbril', naam: 'Pixelbril', doel: ['rijtje', 5, 12],
    teken: '<path d="M76 88H224V100H214V112H204V124H166V112H156V100H144V112H134V124H96V112H86V100H76Z" fill="#33333f"/><path d="M100 98H110V108H120V118H110V108H100ZM170 98H180V108H190V118H180V108H170Z" fill="#fff" stroke="none"/>' },
  { soort: 'vleugel', id: 'trompet', naam: 'Trompet', doel: ['rijtje', 5, 13], kader: '222 -14 118 164',
    teken: '<path d="M262 146 280 72" stroke-width="20"/><path d="M262 144 281 66" stroke="#ffcc00" stroke-width="9"/><path d="M270 74C284 60 284 30 270 8 292-10 322-2 332 16 312 26 298 48 292 80Z" fill="#ffcc00"/><path d="M270 8C284-10 326-4 332 16 312 24 284 22 270 8Z" fill="#ff9a3c"/><path d="M272 104 300 111M268 120 296 127" stroke-width="15"/><path d="M274 104 300 111M270 120 296 127" stroke="#fff3b0" stroke-width="5"/>' },
  { soort: 'ogen', id: 'bloemenbril', naam: 'Bloemenbril', doel: ['rijtje', 5, 14],
    teken: '<path d="M96 104 78 98M204 104 222 98" fill="none"/>' + [[121, '#ff7fb0'], [179, '#7fc8ff']].map(([x, k]) => [0, 60, 120, 180, 240, 300].map(h => `<circle cx="${(x + 23 * Math.cos(h * Math.PI / 180)).toFixed(1)}" cy="${(108 + 23 * Math.sin(h * Math.PI / 180)).toFixed(1)}" r="10" fill="${k}" stroke-width="4"/>`).join('') + `<circle cx="${x}" cy="108" r="19" fill="#fff"/><circle cx="${x + (x < 150 ? 3 : -3)}" cy="109" r="10" fill="${EV_INKT}" stroke="none"/><circle cx="${x + (x < 150 ? 7 : 1)}" cy="104" r="3.8" fill="#fff" stroke="none"/>`).join('') },
  { soort: 'nek', id: 'eitjesketting', naam: 'Eitjesketting', doel: ['rijtje', 5, 16],
    teken: '<path d="M76 160C96 214 204 214 224 160" stroke="#7a5236" fill="none"/>' + [[82, 178, 28, '#bfe8ff'], [104, 198, 16, '#ffcc00'], [134, 208, 5, '#ffb3cf'], [166, 208, -5, '#b9efc0'], [196, 198, -16, '#ffcc00'], [218, 178, -28, '#bfe8ff']].map(([x, y, h, k]) => `<g transform="translate(${x} ${y}) rotate(${h})"><path d="M0-15C8-15 13-2 13 5S7 17 0 17-13 12-13 5-8-15 0-15Z" fill="${k}" stroke-width="4"/><path d="M-5-3C-4-6-3-8-1-9" stroke="#fff" stroke-width="4" fill="none"/></g>`).join('') },
  { soort: 'hoofd', id: 'grote-strik', naam: 'Grote strik', doel: ['rijtje', 5, 17],
    teken: '<path d="M150 22C126-14 84-24 76-8 68 12 70 44 82 56 98 62 130 48 150 28ZM150 22C174-14 216-24 224-8 232 12 230 44 218 56 202 62 170 48 150 28Z" fill="#e0263a"/><g fill="#fff" stroke="none"><circle cx="94" cy="6" r="6"/><circle cx="92" cy="34" r="6"/><circle cx="116" cy="20" r="6"/><circle cx="206" cy="6" r="6"/><circle cx="208" cy="34" r="6"/><circle cx="184" cy="20" r="6"/></g><rect x="134" y="4" width="32" height="42" rx="13" fill="#ff6a78"/>' },
  { soort: 'hoofd', id: 'hanenkam', naam: 'Hanenkam', doel: ['rijtje', 5, 18],
    teken: '<path d="M96 60C84 44 78 26 82 8L102 26C100 6 106-14 116-26L130 2C134-20 142-38 150-46 158-38 166-20 170 2L184-26C194-14 200 6 198 26L218 8C222 26 216 44 204 60 190 46 170 40 150 40S110 46 96 60Z" fill="#3fc474"/><path d="M118 36C116 20 118 8 120 0M150 30V-18M182 36C184 20 182 8 180 0" stroke="#b9ffcf" fill="none"/>' },
  { soort: 'vleugel', id: 'ganzenveer', naam: 'Ganzenveer', doel: ['rijtje', 5, 19],
    teken: '<path d="M268 152C274 120 282 90 292 60" fill="none" stroke-width="9"/><path d="M280 104C248 60 270-10 322-34 340 20 326 80 280 104Z" fill="#fff"/><path d="M282 96C288 50 302 10 318-22M286 72 266 56M292 46 274 28M288 70 314 56M298 34 322 22" stroke="#7fb4dc" stroke-width="4" fill="none"/>' },

  { soort: 'plek', id: 'tuin', naam: 'Tuin' },
  { soort: 'plek', id: 'water', naam: 'Plas', doel: ['groep', 5, 'water'] },
  { soort: 'plek', id: 'weide', naam: 'Weiland', doel: ['groep', 5, 'weide'] },
  { soort: 'plek', id: 'strand', naam: 'Strand', doel: ['groep', 3, 'kust'] },
  { soort: 'plek', id: 'bergen', naam: 'Bergen', doel: ['groep', 3, 'roof'] },
  { soort: 'plek', id: 'bos', naam: 'Bos', doel: ['groep', 10, 'bos'] },
  { soort: 'plek', id: 'nacht', naam: 'Nacht', doel: ['uilen', 1] },
  { soort: 'plek', id: 'ruimte', naam: 'Ruimte', doel: ['soorten', 150] },
  { soort: 'plek', id: 'herfst', naam: 'Herfstbos', doel: ['seizoen', 5, 'herfst'] },
  { soort: 'plek', id: 'stad', naam: 'Stad', doel: ['groep', 8, 'tuin'] },
  { soort: 'plek', id: 'sneeuw', naam: 'Sneeuw', doel: ['seizoen', 12, 'winter'] },
  { soort: 'plek', id: 'jungle', naam: 'Jungle', doel: ['groep', 15, 'bos'] },
  { soort: 'plek', id: 'onderwater', naam: 'Onder water', doel: ['groep', 20, 'water'] },
  { soort: 'plek', id: 'vulkaan', naam: 'Vulkaan', doel: ['zeldzaam', 5] },
  { soort: 'plek', id: 'kasteel', naam: 'Kasteel', doel: ['soorten', 90] },
  { soort: 'plek', id: 'regenboog', naam: 'Regenboog', doel: ['rijtje', 5, 7] },
  { soort: 'plek', id: 'boerderij', naam: 'Boerderij', doel: ['rijtje', 5, 15] },
  { soort: 'plek', id: 'nest', naam: 'Reuzennest', doel: ['rijtje', 5, 20] }
];
// Super en mega zeldzame vogels zie je bijna nooit. Die pakken verdien je daarom ook met een gewoon doel
// (wens Jakob, 25 dec 2026). Wie de vogel echt ziet, krijgt het pak natuurlijk ook.
const EV_MAKKELIJKER = {
  'roze-pelikaan': ['groep', 8, 'water'], koningseider: ['groep', 12, 'water'], korhoen: ['groep', 8, 'weide'], 'ross-meeuw': ['groep', 6, 'kust'],
  lammergier: ['groep', 5, 'roof'], scharrelaar: ['groep', 12, 'bos'], 'roze-spreeuw': ['groep', 12, 'tuin'], sneeuwuil: ['seizoen', 10, 'winter'], 'rode-rotslijster': ['soorten', 30],
  roodkeelnachtegaal: ['groep', 16, 'tuin'], haakbek: ['seizoen', 20, 'winter'], rotskruiper: ['soorten', 60]
};
SPULLEN.forEach(s => { if (s.soort === 'pak' && EV_MAKKELIJKER[s.id]){ s.doel = EV_MAKKELIJKER[s.id]; s.ofVogel = s.id; } });
const evSleutel = s => s.soort + ':' + s.id;

// ---- Verdienen ----
const EV_GROEP = { tuin: 'tuinvogels', bos: 'bosvogels', water: 'watervogels', weide: 'weidevogels', kust: 'kustvogels', roof: 'roofvogels of uilen' };
const evSeizoen = datum => ['winter', 'lente', 'zomer', 'herfst'][Math.floor(Number(datum.slice(5, 7)) % 12 / 3)];
const evIsUil = v => { const f = familieVan(v); return !!f && (f.latijn === 'Strigidae' || f.latijn === 'Tytonidae'); };

// De eitjes op Mijn vogels liggen in vaste rijtjes van 5, op elk scherm dezelfde vogels.
const EV_RIJ = 5;
// Lekker door elkaar gehusseld (wens Jakob, 25 dec 2026), met bijna overal vier of meer woonplekken in een rijtje. Rijtje 2, 5 en 7 zijn makkelijk: daar zitten bekende vogels in.
// Eén regel is één rijtje. Niet meer veranderen: dan raakt iemand een verdiend cadeau kwijt.
const EI_VOLGORDE = `
  waterhoen winterkoning kievit steenuil krakeend
  pimpelmees grauwe-gans spreeuw grote-zilverreiger kokmeeuw
  roek sijs kramsvogel putter bergeend
  graspieper slobeend fazant zwarte-kraai grote-lijster
  merel knobbelzwaan koolmees blauwe-reiger grote-bonte-specht
  scholekster gele-kwikstaart slechtvalk blauwborst vuurgoudhaan
  vink aalscholver kauw meerkoet groenling
  staartmees stormmeeuw ooievaar kuifeend koekoek
  boomklever huismus grutto zwarte-mees fuut
  glanskop stadsduif nijlgans ransuil fitis
  canadese-gans appelvink zilvermeeuw zanglijster veldleeuwerik
  tjiftjaf kleine-karekiet kerkuil zwarte-roodstaart buizerd
  kleine-mantelmeeuw keep tureluur goudvink smient
  tafeleend grauwe-vliegenvanger ekster lepelaar huiszwaluw
  visdief kleine-zilverreiger groene-specht gierzwaluw gekraagde-roodstaart
  turkse-tortel zwartkop rietgors sperwer dodaars
  gaai houtduif wulp bosuil goudhaan
  boerenzwaluw boomkruiper roodborst bruine-kiekendief bonte-strandloper
  wintertaling witte-kwikstaart torenvalk heggenmus ijsvogel
  koperwiek wilde-eend ringmus roodborsttapuit brandgans`.trim().split(/\s+/).map(id => VOGELS.find(v => v.id === id));
const eiRijtje = nr => EI_VOLGORDE.slice((nr - 1) * EV_RIJ, nr * EV_RIJ);

function eigenTelling(lijst){
  const gezien = new Set(lijst.map(w => w.vogel)), soorten = ALLE_VOGELS.filter(v => gezien.has(v.id));
  return {
    soorten: () => soorten.length,
    vogel: id => gezien.has(id) ? 1 : 0,
    groep: g => soorten.filter(v => v.groep === g).length,
    zeldzaam: () => soorten.filter(v => v.niveau || ['kolgans', 'waterral', 'matkop', 'kluut'].includes(v.id)).length, // die vier stonden tot 30 dec 2026 bij zeldzaam: zo raakt niemand iets kwijt
    uilen: () => soorten.filter(evIsUil).length,
    seizoen: s => new Set(lijst.filter(w => evSeizoen(w.datum) === s).map(w => w.vogel)).size,
    plekken: () => new Set(lijst.map(w => w.plek.trim().toLowerCase()).filter(Boolean)).size,
    dagen: () => new Set(lijst.map(w => w.datum)).size,
    rijtje: nr => eiRijtje(nr).filter(v => gezien.has(v.id)).length
  };
}
const evEen = id => { const n = ALLE_VOGELS.find(v => v.id === id).naam; return 'een ' + (n.startsWith('Ross') ? n : n.toLowerCase()); };
function eigenDoelTekst(s){ return evDoelTekst(s.doel) + (s.ofVogel ? `, of ${evEen(s.ofVogel)}` : ''); }
function evDoelTekst([wat, n, welke]){
  if (wat === 'vogel') return `Zoek ${evEen(welke)}`;
  if (wat === 'groep') return `Zoek ${n} verschillende ${EV_GROEP[welke]}`;
  if (wat === 'zeldzaam') return n === 1 ? 'Zoek een zeldzame vogel' : `Zoek ${n} verschillende zeldzame vogels`;
  if (wat === 'uilen') return n === 1 ? 'Zoek een uil' : `Zoek ${n} verschillende uilen`;
  if (wat === 'seizoen') return `Zoek ${n} verschillende vogels in de ${welke}`;
  if (wat === 'plekken') return `Kijk op ${n} verschillende plekken`;
  if (wat === 'rijtje') return `Maak rijtje ${welke} van je eitjes vol`;
  if (wat === 'dagen') return `Kijk op ${n} verschillende dagen`;
  return n === 1 ? 'Zoek je eerste vogel' : `Zoek ${n} verschillende vogels`;
}
// Alle spullen met hoe ver je bent: { ...spul, stand, nodig, verdiend }.
function eigenSpullen(lijst = leesWaarnemingen()){
  const t = eigenTelling(lijst);
  return SPULLEN.map(s => {
    if (!s.doel) return Object.assign({ stand: 0, nodig: 0, verdiend: true }, s);
    const stand = t[s.doel[0]](s.doel[2]), nodig = s.doel[1];
    return Object.assign({ stand: Math.min(stand, nodig), nodig, verdiend: stand >= nodig || !!(s.ofVogel && t.vogel(s.ofVogel)) }, s);
  });
}
// Wat verdien je met deze nieuwe lijst, dat je met de oude nog niet had?
function eigenErbij(oud, nieuw){
  const had = new Set(eigenSpullen(oud).filter(s => s.verdiend).map(evSleutel));
  return eigenSpullen(nieuw).filter(s => s.verdiend && !had.has(evSleutel(s)));
}

// ---- Klein plaatje van één ding ----
const EV_KADER = { hoofd: '32 -56 236 160', ogen: '66 58 176 100', nek: '54 142 192 128', vleugel: '216 -50 136 212' };
function eigenPlaatje(s){
  if (s.soort === 'pak') return eigenVogelSVG({ pak: s.id });
  if (s.soort === 'plek') return eigenPlekSVG(s.id);
  const kader = s.kader || (s.id === 'cape' ? '0 136 300 176' : EV_KADER[s.soort]);
  return `<svg viewBox="${kader}" aria-hidden="true"><g stroke="${EV_INKT}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${s.achter || ''}${s.teken}</g></svg>`;
}
// Regel voor in het feestje na het opslaan van een vogel.
function eigenVerdiendHTML(erbij){
  if (!erbij.length) return '';
  return `<div class="ev-verdiend"><b>Verdiend voor je eigen vogel!</b><div class="ev-rij">${erbij.slice(0, 4).map(s => `<span><i>${eigenPlaatje(s)}</i>${esc(s.naam)}</span>`).join('')}</div>${erbij.length > 4 ? `<p>en nog ${erbij.length - 4} dingen</p>` : ''}<a href="eigen-vogel.html">Naar mijn eigen vogel</a></div>`;
}
