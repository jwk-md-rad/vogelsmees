// Vogels en cartoon-tekeningen. Later uitbreiden naar veel meer soorten.
const VOGELS = [
  {id:'koolmees', naam:'Koolmees', waar:'Tuin, park, bos', weetje:'Heeft een zwarte "stropdas" op zijn gele buik.', kleur:{rug:'#7d9b3c',buik:'#ffd23f',kop:'#1b1b1b',wang:'#ffffff',snavel:'#333'}},
  {id:'pimpelmees', naam:'Pimpelmees', waar:'Tuin, park', weetje:'Kleiner dan de koolmees en heeft een blauw petje.', kleur:{rug:'#8aa84a',buik:'#ffe04a',kop:'#2b7bd6',wang:'#ffffff',snavel:'#333'}},
  {id:'roodborst', naam:'Roodborst', waar:'Tuin, bos', weetje:'Zingt ook in de winter, met een oranje borst.', kleur:{rug:'#8a6a4a',buik:'#ff7b2e',kop:'#8a6a4a',wang:'#ff7b2e',snavel:'#333'}},
  {id:'merel', naam:'Merel', waar:'Overal', weetje:'Het mannetje is zwart met een oranje snavel, het vrouwtje is bruin.', kleur:{rug:'#262626',buik:'#333333',kop:'#262626',wang:'#262626',snavel:'#ffa500'}},
  {id:'huismus', naam:'Huismus', waar:'Stad, tuin, boerderij', weetje:'Leeft graag in groepjes en tjilpt de hele dag.', kleur:{rug:'#9a6b3f',buik:'#d8d0c2',kop:'#7d7d7d',wang:'#ece6da',snavel:'#333'}},
  {id:'vink', naam:'Vink', waar:'Bos, park, tuin', weetje:'Het mannetje heeft een roze-oranje borst en een blauwgrijze kop.', kleur:{rug:'#8a5a3c',buik:'#e0866a',kop:'#6c8bb0',wang:'#e0866a',snavel:'#777'}},
  {id:'ekster', naam:'Ekster', waar:'Weiland, park, stad', weetje:'Zwart-wit met een hele lange staart.', kleur:{rug:'#1d1d1d',buik:'#ffffff',kop:'#1d1d1d',wang:'#1d1d1d',snavel:'#222'}},
  {id:'ijsvogel', naam:'IJsvogel', waar:'Sloot, beek, rivier', weetje:'Duikt in het water om visjes te vangen.', kleur:{rug:'#0aa3d8',buik:'#ff8a2a',kop:'#0a7fb0',wang:'#ff8a2a',snavel:'#222'}}
];

function vogelSVG(v, label){
  const k = v.kleur || {rug:'#5b7f9e',buik:'#ffffff',kop:'#3c4a63',wang:'#d6eafc',snavel:'#ff9f1c'};
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${label ?? v.naam}"><path d="M24 58 4 66l6 10 20-8z" fill="${k.rug}"/><ellipse cx="50" cy="60" rx="30" ry="23" fill="${k.rug}"/><ellipse cx="57" cy="66" rx="20" ry="16" fill="${k.buik}"/><ellipse cx="42" cy="58" rx="16" ry="10" fill="#000" opacity=".18"/><circle cx="70" cy="38" r="17" fill="${k.kop}"/><circle cx="73" cy="43" r="8" fill="${k.wang}"/><circle cx="76" cy="33" r="5.5" fill="#fff"/><circle cx="77.5" cy="33" r="3" fill="#111"/><path d="M85 35l13 4-13 5z" fill="${k.snavel}"/><path d="M46 81v9M56 81v9" stroke="#e0913a" stroke-width="3" stroke-linecap="round"/></svg>`;
}

// Waarnemingen staan (voor nu) in de browser zelf.
const OPSLAG = 'vogelspot-waarnemingen';
function leesWaarnemingen(){ try { return JSON.parse(localStorage.getItem(OPSLAG)) || []; } catch { return []; } }
function bewaarWaarnemingen(lijst){ try { localStorage.setItem(OPSLAG, JSON.stringify(lijst)); } catch {} }
function gezieneSoorten(){ return new Set(leesWaarnemingen().map(w => w.vogel)); }

function esc(t){ return String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

// Zonder accenten en hoofdletters, zodat "cettis" ook Cetti's zanger vindt.
function schoon(t){ return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’\-]/g, '').toLowerCase(); }

// Logo (gekozen door Mees, 17 dec 2026)
const LOGO_SVG = `<svg class="logo-svg" viewBox="2 -16 652 346" role="img" aria-label="Vogelspot"><g transform="rotate(-5 320 160)"><rect x="262" y="32" width="370" height="200" rx="44" fill="#1a1b2e"/><path d="M300 196 L222 176 L350 214 Z" fill="#bfe3ff" stroke="#1a1b2e" stroke-width="8" stroke-linejoin="round"/><rect x="250" y="20" width="370" height="200" rx="44" fill="#bfe3ff" stroke="#1a1b2e" stroke-width="8"/><path d="M296 214 L232 178 L344 214 Z" fill="#bfe3ff"/><g transform="translate(8 92) scale(1.1)"><g fill="#fff" stroke="#fff" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"><path d="M52 128 L14 150 L24 166 L62 146 Z"/><ellipse cx="100" cy="125" rx="58" ry="48"/><circle cx="128" cy="78" r="40"/><path d="M164 74 L186 82 L164 90 Z"/><path d="M92 170 L92 186 M108 170 L108 186"/><path d="M96 108 C80 92 66 70 74 48 C92 54 108 80 110 104 Z"/></g><g stroke="#1a1b2e" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path d="M92 168 L92 188 M108 168 L108 188" stroke="#ff9f1c" stroke-width="7"/><path d="M52 128 L14 150 L24 166 L62 146 Z" fill="#5b7f9e"/><ellipse cx="100" cy="125" rx="58" ry="48" fill="#7d9b3c"/><ellipse cx="122" cy="138" rx="33" ry="31" fill="#ffd23f" stroke="none"/><path d="M126 106 C121 126 120 146 122 166" stroke-width="13" fill="none"/><path d="M96 108 C80 92 66 70 74 48 C92 54 108 80 110 104 Z" fill="#5b7f9e"/><path d="M80 62 C88 72 94 82 98 94" stroke="#fff" stroke-width="5" fill="none"/><path d="M58 40 l-12 -8 M54 54 l-14 0" stroke-width="5"/><circle cx="128" cy="78" r="40" fill="#1a1b2e"/><ellipse cx="134" cy="90" rx="21" ry="15" fill="#fff" stroke="none"/><path d="M132 68 q9 -9 18 0" stroke="#fff" stroke-width="5" fill="none"/><path d="M165 72 L188 81 L165 90 Z" fill="#ff9f1c"/></g></g><text x="435" y="110" font-family="'Titan One', sans-serif" font-size="78.0" stroke-linejoin="round" text-anchor="middle" stroke="#1a1b2e" stroke-width="5.571428571428571" transform="translate(5.571428571428571 5.571428571428571)"><tspan fill="#1a1b2e">VOGEL</tspan></text><text x="435" y="110" font-family="'Titan One', sans-serif" font-size="78.0" stroke-linejoin="round" text-anchor="middle" stroke="#1a1b2e" stroke-width="5.571428571428571" paint-order="stroke" ><tspan fill="#0a74da">VOGEL</tspan></text><text x="435" y="196" font-family="'Titan One', sans-serif" font-size="84.0" stroke-linejoin="round" text-anchor="middle" stroke="#1a1b2e" stroke-width="6" transform="translate(6 6)"><tspan fill="#1a1b2e">SPOT</tspan></text><text x="435" y="196" font-family="'Titan One', sans-serif" font-size="84.0" stroke-linejoin="round" text-anchor="middle" stroke="#1a1b2e" stroke-width="6" paint-order="stroke" ><tspan fill="#ffcc00">SPOT</tspan></text><g transform="translate(200.8 99.80000000000001) rotate(12)" stroke="#1a1b2e" stroke-width="3"><path d="M10 0 v26" stroke-width="4"/><path d="M10 0 q10 4 12 14" fill="none" stroke-width="4"/><ellipse cx="4" cy="27" rx="8" ry="6" fill="#0a74da" transform="rotate(-20 4 27)"/></g><g transform="translate(232.8 125.80000000000001) rotate(-8)" stroke="#1a1b2e" stroke-width="3"><path d="M10 0 v26" stroke-width="4"/><path d="M10 0 q10 4 12 14" fill="none" stroke-width="4"/><ellipse cx="4" cy="27" rx="8" ry="6" fill="#0a74da" transform="rotate(-20 4 27)"/></g></g></svg>`;
document.querySelectorAll('a.logo').forEach(el => { el.removeAttribute('data-vogel'); el.innerHTML = LOGO_SVG; });

// Praatvogel invullen
// De praatvogel is dezelfde zwaaiende koolmees als in het logo.
const MEES_SVG = `<svg viewBox="-16 -14 222 218" aria-hidden="true"><g fill="#fff" stroke="#fff" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"><path d="M52 128 L14 150 L24 166 L62 146 Z"/><ellipse cx="100" cy="125" rx="58" ry="48"/><circle cx="128" cy="78" r="40"/><path d="M164 74 L186 82 L164 90 Z"/><path d="M92 170 L92 186 M108 170 L108 186"/><g class="vleugel"><path d="M96 108 C80 92 66 70 74 48 C92 54 108 80 110 104 Z"/></g></g><g stroke="#1a1b2e" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path d="M92 168 L92 188 M108 168 L108 188" stroke="#ff9f1c" stroke-width="7"/><path d="M52 128 L14 150 L24 166 L62 146 Z" fill="#5b7f9e"/><ellipse cx="100" cy="125" rx="58" ry="48" fill="#7d9b3c"/><ellipse cx="122" cy="138" rx="33" ry="31" fill="#ffd23f" stroke="none"/><path d="M126 106 C121 126 120 146 122 166" stroke-width="13" fill="none"/><g class="vleugel"><path d="M96 108 C80 92 66 70 74 48 C92 54 108 80 110 104 Z" fill="#5b7f9e"/><path d="M80 62 C88 72 94 82 98 94" stroke="#fff" stroke-width="5" fill="none"/></g><path d="M58 40 l-12 -8 M54 54 l-14 0" stroke-width="5"/><circle cx="128" cy="78" r="40" fill="#1a1b2e"/><ellipse cx="134" cy="90" rx="21" ry="15" fill="#fff" stroke="none"/><path d="M132 68 q9 -9 18 0" stroke="#fff" stroke-width="5" fill="none"/><path d="M165 72 L188 81 L165 90 Z" fill="#ff9f1c"/></g></svg>`;
document.querySelectorAll('.mees[data-vogel="koolmees"]').forEach(el => el.insertAdjacentHTML('afterbegin', MEES_SVG));
document.querySelectorAll('[data-vogel]:not(.mees)').forEach(el => {
  const v = VOGELS.find(x => x.id === el.dataset.vogel);
  if (v) el.insertAdjacentHTML('afterbegin', vogelSVG(v, ''));
});

// Luisterknop naast de "Ik zag hem!"-knop (alleen als js/geluiden.js geladen is).
// Plus de knop "Leuk weetje!" erboven (alleen als js/weetjes.js geladen is)
// en daarboven de familie ("dit is een soort van de mezen", js/families.js).
function metGeluid(v, knop){
  const g = typeof geluidKnop === 'function' ? geluidKnop(v) : '';
  const w = typeof weetjeKnop === 'function' ? weetjeKnop(v) : '';
  const f = typeof familieRegel === 'function' ? familieRegel(v) : '';
  return f + w + (g ? `<div class="knoppen">${knop}${g}</div>` : knop);
}

// Foto als die er is, anders de getekende vogel.
function plaatje(v){
  if (v.foto) return `<figure class="plaatje foto"><img src="${v.foto.src}" data-soort="${v.id}" alt="${esc(v.naam)}" loading="lazy" decoding="async"></figure>`;
  return `<div class="plaatje">${vogelSVG(v)}</div>`;
}
