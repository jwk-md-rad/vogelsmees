// Het levende landschap achter het welkomstblok, plus de bovenbalk en de onderrand.
// Het landschap verandert mee met het echte seizoen en het moment van de dag:
// sneeuw in de winter, bloesem in de lente, vallende blaadjes in de herfst, sterren als het donker is.
// Safari 16: alles in functies, nooit functies in een los blok { }.

const icoon = (naam, extra = '') => `<svg class="ico ${extra}" aria-hidden="true"><use href="img/iconen.svg?v=46#${naam}"/></svg>`;

const SEIZOEN_VAN_MAAND = ['winter', 'winter', 'lente', 'lente', 'lente', 'zomer', 'zomer', 'zomer', 'herfst', 'herfst', 'herfst', 'winter'];
// Ongeveer hoe laat de zon in Nederland opkomt en ondergaat (kloktijd), per maand.
const ZON_OP = [8.6, 7.8, 6.8, 6.6, 5.7, 5.3, 5.6, 6.3, 7.2, 8, 7.9, 8.6];
const ZON_ONDER = [16.9, 17.8, 18.7, 20.6, 21.4, 22, 21.8, 21, 19.8, 18.7, 16.8, 16.5];

function dagdeel(d = new Date()){
  const uur = d.getHours() + d.getMinutes() / 60, m = d.getMonth();
  if (uur < ZON_OP[m] - .6 || uur > ZON_ONDER[m] + .6) return 'nacht';
  if (uur < ZON_OP[m] + .8 || uur > ZON_ONDER[m] - .8) return 'schemer';
  return 'dag';
}

// ---- Tekeningen ----
// Alles is getekend in één stijl: dikke inktlijn, een lichte kant (class licht) en een schaduwkant (class schaduw).
// Dit zijn de platte tekeningen. Staat de 3D-look aan (zie js/decor-3d.js), dan neemt die sommige tekeningen over: D3 is dan niet leeg.
const IN3D = typeof D3 !== 'undefined' && D3 ? D3 : {};
const bolMaken = IN3D.bollig || (html => html);
const INKT = '#1a1b2e';

// Klein bol vogeltje, kijkt naar rechts. Zit op de draad, op blokken, op het hek en op het ijs.
const VOGELTJES = {
  roodborst: { rug: '#9a7350', buik: '#fff3e2', borst: '#ff7a33', wang: '#ff7a33', snavel: '#4a3a34' },
  pimpelmees: { rug: '#6fae55', buik: '#ffdc3d', borst: '#ffdc3d', wang: '#ffffff', kap: '#2f8fe8', vleugel: '#2f8fe8', snavel: '#3b3f55', streep: true },
  huismus: { rug: '#b07c4c', buik: '#efe3d2', borst: '#efe3d2', wang: '#f7efe4', kap: '#8d9299', vleugel: '#8a5a33', snavel: '#4a4038' },
  goudvink: { rug: '#8fa3b8', buik: '#ff6f61', borst: '#ff6f61', wang: '#ff6f61', kap: '#1f2136', vleugel: '#34384f', snavel: '#1f2136' },
  putter: { rug: '#c79a62', buik: '#fff6e8', borst: '#e3b77f', wang: '#ffffff', kap: '#e0263a', vleugel: '#2a2c42', veer: '#ffcc00', snavel: '#f3d9b8' },
  ijsvogel: { rug: '#14a3dc', buik: '#ff9440', borst: '#ff9440', wang: '#ffffff', kap: '#0a74da', vleugel: '#0a74da', snavel: '#2a2c42', lang: true },
  merel: { rug: '#2c2e44', buik: '#3c3f59', borst: '#3c3f59', wang: '#2c2e44', vleugel: '#1f2136', snavel: '#ffb300' },
  koolmees: { rug: '#7da544', buik: '#ffd23d', borst: '#ffd23d', wang: '#ffffff', kap: '#1f2136', vleugel: '#5b7f9e', snavel: '#3b3f55' },
};
function vogeltje(soort, extra = ''){
  const k = VOGELTJES[soort], v = k.vleugel || k.rug;
  return bolMaken(`<svg class="vogeltje" viewBox="-2 -2 74 62" aria-hidden="true"><g stroke="${INKT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path class="pootjes" d="M29 48V57M38 48V57" fill="none" stroke="#e08a2c" stroke-width="3.500"/>
    <path d="M18 32 1 42 6 51 24 44z" fill="${v}"/>
    <path d="M13 31C13 16 24 5 37 5 48 5 55 13 55 23 55 39 45 50 32 50 20 50 13 42 13 31z" fill="${k.rug}"/>
    <path d="M54 25C54 39 45 48.500 32 48.500 28 48.500 25 47.500 22.500 46 33 43 37 35 38 26 42 20 52 20 54 25z" fill="${k.buik}" stroke="none"/>
    <path d="M54 25C53 34 47 39 38 37 36 32 37 28 38 24 43 19 52 19 54 25z" fill="${k.borst}" stroke="none"/>
    ${k.kap ? `<path d="M25 9C29 6 33 5 37 5 47 5 54 12 55 20 46 14 34 15 25 9z" fill="${k.kap}" stroke="none"/>` : ''}
    <ellipse cx="47" cy="25" rx="6.500" ry="5.500" fill="${k.wang}" stroke="none"/>${k.streep ? `<path d="M36 19H54" stroke-width="3"/>` : ''}
    <path d="M13 31C13 16 24 5 37 5 48 5 55 13 55 23 55 39 45 50 32 50 20 50 13 42 13 31z" fill="none"/>
    <path d="M54 18 ${k.lang ? 71 : 65} 23 54 28z" fill="${k.snavel}" stroke-width="2.500"/>
    <circle cx="45.500" cy="18" r="4" fill="${INKT}" stroke="none"/><circle class="glim" cx="47" cy="16.500" r="1.500" fill="#fff" stroke="none"/>
    <path class="vlerkje" d="M14 29C20 20 35 22 37 31 34 42 21 42 14 29z" fill="${v}"/>${k.veer ? `<path class="vlerkje" d="M20 33C25 37 30 36 34 31" fill="none" stroke="${k.veer}" stroke-width="4"/>` : ''}
    ${extra}</g></svg>`);
}

const WOLK = IN3D.WOLK || '<path d="M30 78a24 24 0 0 1 2-47 36 36 0 0 1 66-9 27 27 0 0 1 43 15 21 21 0 0 1-3 41z"/><path class="wolk-dal" d="M20 73c30-9 52 6 72-6 18 9 38 2 57-3a20 20 0 0 1-11 14H30a22 22 0 0 1-10-5z"/>';
const GANS = '<g class="gans"><path class="vlerk" d="M-15-5C-9-7-4-5 0 0 4-5 9-7 15-5" /></g>';

const plek = (x, y, s, binnen, kl = '') => `<g transform="translate(${x} ${y}) scale(${s})"${kl ? ` class="${kl}"` : ''}>${binnen}</g>`;
const boom = IN3D.boom || ((x, y, s) => plek(x, y, s, `<path class="stam lijn" d="M-6 0-4-34H4L6 0z"/><path class="kruin lijn" d="M-28-34a19 19 0 0 1-6-35 25 25 0 0 1 24-31 27 27 0 0 1 38 14 21 21 0 0 1 6 40 19 19 0 0 1-24 14 22 22 0 0 1-38-2z"/>
  <path class="schaduw" d="M34-60a21 21 0 0 1 0 14 19 19 0 0 1-24 14 22 22 0 0 1-38-2c22 4 48 0 62-26z"/><path class="licht" d="M-24-72a16 16 0 0 1 14-19c-2 8-6 14-14 19z"/>
  <path class="alleen-winter" fill="#fff" d="M-33-69a25 25 0 0 1 23-31 27 27 0 0 1 38 14 21 21 0 0 1 10 12c-8-6-13 5-22-1-10 9-19-4-27 3-8-5-15 4-22 3z"/>
  <g class="alleen-herfst" fill="#ffc42e"><circle cx="-14" cy="-56" r="4"/><circle cx="12" cy="-74" r="4"/><circle cx="16" cy="-46" r="4"/></g><g class="alleen-lente" fill="#fff"><circle cx="-16" cy="-58" r="4"/><circle cx="8" cy="-78" r="4"/><circle cx="18" cy="-52" r="4"/><circle cx="-2" cy="-44" r="3"/></g>`));
const spar = IN3D.spar || ((x, y, s) => plek(x, y, s, `<path class="stam lijn" d="M-5 0V-16H5V0z"/><path class="naald lijn" d="M0-128 20-94H11L30-62H18L40-14H-40L-18-62H-30L-11-94H-20z"/><path class="schaduw" d="M0-128 20-94H11L30-62H18L40-14H8C14-50 8-90 0-128z"/>
  <path class="alleen-winter" fill="#fff" d="M0-128 20-94C13-98 10-88 3-94-4-86-10-97-20-94zM-26-68-30-62H-18C-10-58-6-68 2-62 10-56 16-66 30-62L24-72C12-70 4-76-4-70-12-74-18-66-26-68zM-34-26-40-14C-28-20-24-10-14-16-4-8 4-20 14-14 24-8 28-20 40-14L34-26C22-22 14-30 2-26-10-22-20-30-34-26z"/>`));
const huis = IN3D.huis || ((x, y, s, dak = '#e0463a') => plek(x, y, s, `<path class="lijn" d="M16-62V-82H28V-52z" fill="#a9613f"/><g class="rook"><circle cx="22" cy="-90" r="6"/><circle cx="22" cy="-90" r="6"/><circle cx="22" cy="-90" r="6"/></g>
  <path class="lijn" d="M-38 0V-34L0-66 38-34V0z" fill="#fff6e6"/><path class="schaduw" d="M10 0V-58L38-34V0z"/><path class="lijn" d="M-48-28-38-42 0-74 38-42 48-28 40-26 0-59-40-26z" fill="${dak}"/><path class="alleen-winter" fill="#fff" d="M-46-30-38-42 0-74 38-42 46-30C36-36 30-34 24-43 14-42 8-58 0-60-8-57-16-44-26-43-32-35-38-36-46-30z"/>
  <path class="raam lijn" d="M-27-28H-9V-12H-27zM12-28H30V-12H12z"/><path class="lijn" d="M-6 0V-22H8V0z" fill="#0a74da"/><path d="M-18-28V-12M21-28V-12" stroke="${INKT}" stroke-width="2"/>`));
const WIEK = `<path d="M0 0V-88" stroke="${INKT}" stroke-width="5"/><path d="M2-20H20V-86H2z" fill="#fffaf0" stroke="${INKT}" stroke-width="2.500"/><path d="M11-20V-86M2-36H20M2-53H20M2-70H20" stroke="${INKT}" stroke-width="1.500"/>`;
const molen = IN3D.molen || ((x, y, s) => plek(x, y, s, `<path class="lijn" d="M-34 0-20-118H20L34 0z" fill="#b5673f"/><path class="schaduw" d="M4-118H20L34 0H10z"/><path d="M-24-20h9M-19-34h9M-21-74h8M-14-92h9M-12-106h8" stroke="#8a4a2b" stroke-width="3" stroke-linecap="round"/>
  <path class="lijn" d="M-10 0V-20a10 10 0 0 1 20 0V0z" fill="#0a74da"/><path class="raam lijn" d="M-7-78H7V-62H-7z"/><path d="M-44-46 M-40-40-36-54M-22-40-22-54M22-40 22-54M40-40 36-54M0-40V-54" stroke="${INKT}" stroke-width="3"/><path class="lijn" d="M-46-46H46V-38H-46z" fill="#ffcc00"/><path d="M-40-54H40" stroke="${INKT}" stroke-width="3"/>
  <path class="lijn" d="M-26-114C-26-150 24-152 30-114z" fill="#32518f"/><path class="alleen-winter" fill="#fff" d="M-25-122C-20-150 20-150 27-124 18-130 12-120 2-126-8-120-16-130-25-122z"/><g transform="translate(-2 -126)"><g class="wieken">${[0, 90, 180, 270].map(h => `<g transform="rotate(${h})">${WIEK}</g>`).join('')}<circle r="7" fill="#e0263a" stroke="${INKT}" stroke-width="3"/></g></g>`, 'tik molen'));
const toren = IN3D.toren || ((x, y, s) => plek(x, y, s, `<path class="straal" d="M0-168-300-215V-110z"/><path class="straal" d="M0-168 300-215V-110z"/><path class="lijn" d="M-26 0-15-146H15L26 0z" fill="#fff"/><path class="lijn" d="M-23.500-34-21-68H21L23.500-34zM-18.500-102-16-136H16L18.500-102z" fill="#e0263a"/><path class="schaduw" d="M4-146H15L26 0H8z"/>
  <path class="raam lijn" d="M-5-90a5 5 0 0 1 10 0V-78H-5z"/><path class="lijn" d="M-8 0V-20a8 8 0 0 1 16 0V0z" fill="#0a74da"/><path class="lamp lijn" d="M-12-154V-180H12V-154z"/><path class="lijn" d="M-22-154H22V-145H-22z" fill="#32518f"/><path class="lijn" d="M-17-179 0-200 17-179z" fill="#e0263a"/><circle class="lijn" cy="-203" r="4" fill="#ffcc00"/>`, 'tik toren'));
const reiger = (x, y, s) => plek(x, y, s, `<path d="M-4 2V-34M8 2V-34" stroke="#c98a3a" stroke-width="4" stroke-linecap="round"/><path class="lijn" d="M-38-30C-26-60 12-66 26-46 20-28-8-24-38-30z" fill="#8fa6bf"/><g class="reiger-nek"><path d="M20-46C34-62 6-76 18-98" fill="none" stroke="${INKT}" stroke-width="16" stroke-linecap="round"/><path d="M20-46C34-62 6-76 18-98" fill="none" stroke="#eef3f8" stroke-width="10" stroke-linecap="round"/><path class="lijn" d="M24-108 58-97 24-93z" fill="#ffb300"/><path class="lijn" d="M10-104C14-114 30-112 32-101 28-92 12-92 10-104z" fill="#eef3f8"/><path d="M26-108C16-114 8-106-8-94" fill="none" stroke="${INKT}" stroke-width="4.500" stroke-linecap="round"/><circle cx="25" cy="-102" r="2" fill="${INKT}"/></g><path class="lijn" d="M-40-28C-24-52 0-54 12-44 4-30-14-26-40-28z" fill="#5f7a9b"/>`);
const riet = IN3D.riet || ((x, h, kant, y = 330) => `<g class="riet" style="animation-delay:${-(x % 7) * .4}s"><path d="M${x} ${y}C${x} ${y - h * .6} ${x + kant * 2} ${y - h * .8} ${x + kant * 6} ${y - h}M${x} ${y}C${x + kant * 4} ${y - h * .4} ${x + kant * 14} ${y - h * .6} ${x + kant * 22} ${y - h * .62}"/><path class="pluim-rand" d="M${x + kant * 4} ${y - h + 22}L${x + kant * 7} ${y - h - 8}"/><path class="pluim" d="M${x + kant * 4} ${y - h + 22}L${x + kant * 7} ${y - h - 8}"/></g>`);
const pol = (x, y, s = 1) => `<path class="pol" transform="translate(${x} ${y}) scale(${s})" d="M-14 2C-14-8-18-14-24-18-14-16-9-12-7-6-7-16-6-24 0-32 3-22 4-14 4-6 7-13 12-18 21-20 15-13 13-6 13 2z"/>`;
const tulp = (x, y, k) => `<g class="wuif" transform="translate(${x} ${y})"><path d="M0 0V-26M0-6C-8-8-11-14-11-20-5-18-1-14 0-6" fill="#4fae4a" stroke="${INKT}" stroke-width="2.500" stroke-linejoin="round"/><path d="M-9-42-4-37 0-44 4-37 9-42C11-30 7-24 0-24S-11-30-9-42z" fill="${k}" stroke="${INKT}" stroke-width="2.500" stroke-linejoin="round"/></g>`;
const bloem = (x, y, k) => `<g transform="translate(${x} ${y})"><path d="M0 0V-20" stroke="#3f8f43" stroke-width="4"/><g stroke="${INKT}" stroke-width="2">${[0, 72, 144, 216, 288].map(h => `<circle r="5.500" transform="translate(0 -24) rotate(${h}) translate(0 -7)" fill="${k}"/>`).join('')}<circle cy="-24" r="4.500" fill="#ffcc00"/></g></g>`;
const paddo = (x, y, s) => plek(x, y, s, `<path class="lijn" d="M-7 0C-5-10-5-16-6-24H6C5-16 5-10 7 0z" fill="#fff6e6"/><path class="lijn" d="M-24-20C-22-46 22-46 24-20z" fill="#e0263a"/><g fill="#fff"><circle cx="-10" cy="-28" r="4"/><circle cx="4" cy="-34" r="4.500"/><circle cx="14" cy="-26" r="3"/></g>`);
const hek = (x, y) => plek(x, y, 1, `<path class="lijn" d="M-80-28H80V-20H-80zM-80-10H80V-3H-80z" fill="#c98d5a"/>${[-66, 0, 66].map(p => `<path class="lijn" d="M${p - 7} 8V-38L${p}-46 ${p + 7}-38V8z" fill="#a86f42"/><path class="alleen-winter" fill="#fff" d="M${p - 8}-36 ${p}-48 ${p + 8}-36C${p + 4}-33 ${p - 3}-40 ${p - 8}-36z"/>`).join('')}`);
const sneeuwpop = (x, y) => plek(x, y, 1, `<circle class="lijn" cy="-24" r="28" fill="#fff"/><circle class="lijn" cy="-64" r="20" fill="#fff"/><path class="schaduw" d="M12-48A28 28 0 0 1 14 0 28 28 0 0 1-10 2C14-6 18-28 12-48z"/><path class="lijn" d="M-20-76H20V-83H-20zM-13-82V-104H13V-82z" fill="#0a74da"/><path class="lijn" d="M-18-52C-6-44 8-44 18-52L20-45C8-36-8-36-20-45z" fill="#e0263a"/><path class="lijn" d="M10-46 20-24 10-22 3-42z" fill="#e0263a"/><path class="lijn" d="M2-66 24-61 2-58z" fill="#ff9f1c"/><circle cx="-4" cy="-70" r="2.500" fill="${INKT}"/><circle cx="8" cy="-70" r="2.500" fill="${INKT}"/>`, 'alleen-winter');
const EEND = `<path d="M0 0C4 16 42 18 54-4 44 0 36-4 31-10 27-14 28-18 27-22A11 11 0 0 0 5-22C5-14 0-10 0 0z" fill="#9b7650" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M6-20A11 11 0 0 1 27-24C28-16 26-12 25-10 18-7 10-10 6-20z" fill="#1f9a5d"/><path d="M8-8C14-5 20-5 26-9" stroke="#fff" stroke-width="3" fill="none"/><path d="M6-28-8-23 5-18z" fill="#ffcc00" stroke="${INKT}" stroke-width="2.500" stroke-linejoin="round"/><circle cx="13" cy="-26" r="2.500" fill="${INKT}"/><path d="M20 2C28 8 40 6 44-2 36-6 26-6 20 2z" fill="#7a5938"/>`;
const PUL = `<path d="M0-4C4 12 40 14 50-6 42-2 34-6 30-10 26-14 26-18 25-22A11 11 0 0 0 4-22C5-16 0-12 0-4z" fill="#ffd95a" stroke="${INKT}" stroke-width="5" stroke-linejoin="round"/><path d="M5-27-8-21 5-16z" fill="#ff9f1c" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/><circle cx="13" cy="-24" r="3.500" fill="${INKT}"/>`;
const SCHIP = `<path d="M8-14V-104" stroke="${INKT}" stroke-width="5"/><path class="lijn" d="M13-100C44-84 58-52 60-22H13z" fill="#fff4d6"/><path class="schaduw" d="M40-78C52-60 58-40 60-22H36C42-40 42-60 40-78z"/><path class="lijn" d="M3-94V-24H-36C-22-44-6-70 3-94z" fill="#ff8f3d"/><path class="lijn" d="M8-104 30-111 8-118z" fill="#e0263a"/><path class="lijn" d="M-52-20C-30-12 40-12 76-22 72 0 58 8 40 8H-26C-42 8-50-4-52-20z" fill="#8a4a2b"/><path d="M-49-10C-26-4 40-4 72-12" stroke="#ffcc00" stroke-width="4" fill="none"/>`;
const ZEEHOND = `<path class="lijn" d="M-56 4C-58-14-44-18-30-18-16-34-4-44 10-44 26-44 32-30 26-20 40-14 56-6 70-16 74-6 70 6 56 8z" transform="scale(-1 1)" fill="#8b98ab"/><path d="M-22-34C-28-26-26-18-16-14" stroke="#c9d2de" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-14" cy="-33" r="3" fill="${INKT}"/><circle cx="-26" cy="-28" r="3.500" fill="${INKT}"/>`;
const HERT = `<path d="M-22 0V-36M-12 0V-34M16 0V-34M25 0V-36" stroke="${INKT}" stroke-width="8" stroke-linecap="round"/><path d="M-22-2V-36M-12-2V-34M16-2V-34M25-2V-36" stroke="#a8683c" stroke-width="4" stroke-linecap="round"/><path class="lijn" d="M-30-50C-10-62 10-54 18-58 22-72 24-80 32-86 44-88 52-80 56-74 50-68 44-68 42-66 40-50 34-34 24-30 6-24-14-28-26-32-34-36-34-46-30-50z" fill="#b87545"/><path d="M-20-48h.1M-8-52h.1M2-46h.1M-12-40h.1" stroke="#fff1d6" stroke-width="5" stroke-linecap="round"/><path d="M34-86C28-98 30-110 38-118M32-100 22-108M40-88C44-98 52-102 54-114M47-101 58-104" stroke="${INKT}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="42" cy="-78" r="2.500" fill="${INKT}"/>`;
const BALLON = `<path d="M-16 40-8 62M16 40 8 62" stroke="${INKT}" stroke-width="2.500"/><path class="lijn" d="M-11 60H11L8 78H-8z" fill="#a86f42"/><path class="lijn" d="M0-52C30-52 48-30 48-6 48 18 24 34 16 44H-16C-24 34-48 18-48-6-48-30-30-52 0-52z" fill="#ffcc00"/><path d="M0-52C-14-40-20-22-20-6S-12 30-8 44H8C12 30 20 10 20-6S14-40 0-52z" fill="#e0263a" stroke="${INKT}" stroke-width="2.500"/><path class="licht" d="M-38-14C-36-28-28-38-18-43-24-34-28-24-28-10z"/>`;
const VIS = '<path d="M0 0C10-12 28-12 38-2L50-12V12L38 2C28 12 10 12 0 0z"/>';

const glijder = (soort, sjaal) => vogeltje(soort, `<path d="M36 37C42 41 50 39 55 32L57 37C52 44 42 46 35 42z" fill="${sjaal}" stroke-width="2.500"/><path class="sjaal" d="M37 39 22 34 20 42 35 45z" fill="${sjaal}" stroke-width="2.500"/><path d="M20 57H46C49 57 50 55 50 53" fill="none" stroke-width="3.500"/>`);

const bank = IN3D.bank || (d => `<path class="oever lijn-dun" d="${d}V362H-10V300z"/><path class="oever-rand" d="${d}"/>`);

// Drie werelden: de polder, het bos en de kust. Elke pagina kiest er één met data-wereld="..." op het welkomstblok.
const WERELDEN = {
  polder: {
    ver: () => `<path class="heuvel-1" d="M-10 186C120 150 240 166 350 170 480 176 580 140 700 156 820 170 920 140 1030 150 1120 158 1160 164 1210 160V360H-10z"/>
      <path class="dorp" d="M96 178v-26l14-12 14 12v26zM128 178v-34l16-14 16 14v34zM166 178V122l12-44 12 44v14h46v42zM240 178v-24l13-12 13 12v24zM300 176a16 26 0 0 1 32 0zM330 176a16 34 0 0 1 32 0zM362 176a15 28 0 0 1 30 0zM960 162v-28l15-13 15 13v28zM994 162v-20l12-11 12 11v20zM1030 162a15 30 0 0 1 30 0zM1062 162a16 36 0 0 1 32 0z"/><path class="raampjes" d="M106 158h8v8h-8zM140 152h8v9h-8zM174 128h8v10h-8zM206 150h8v10h-8zM222 150h8v10h-8zM249 160h8v7h-8zM971 142h8v9h-8zM1002 148h7v7h-7z"/>`,
    midden: () => `<path class="heuvel-2" d="M-10 204C140 172 260 194 390 188 520 182 610 202 760 190 900 178 1040 192 1210 180V360H-10z"/>
      <path class="veld-a" d="M250 194C340 190 430 188 520 184L470 250H120z"/><path class="veld-b" d="M520 184 610 192 640 250H470z"/><path class="veld-c" d="M610 192C680 196 740 192 800 187L900 250H640z"/>
      <path class="voren" d="M300 192 210 250M360 190 300 250M430 188 385 250M560 188 552 250M660 194 725 250M725 192 810 250"/>
      ${spar(40, 206, .62)}${spar(84, 206, .8)}${boom(1010, 196, .8)}${boom(1074, 198, 1)}${boom(1148, 194, .72)}${huis(900, 206, 1)}${boom(330, 204, .62)}${boom(376, 206, .8)}${molen(748, 214, 1)}`,
    water: () => `<path class="plas" d="M-60 238H1270V360H-60z"/><path class="spiegel" d="M700 240h100l-14 12h22l-20 14h-70l-18-14h22z"/><path class="glans" d="M150 256h70M250 268h44M470 262h90M600 276h40M860 258h64M960 272h90M350 282h60"/><path class="golf-a" d="${golfje(-60, 1270, 262, 66, 8)}V360H-60z"/><path class="golf-b" d="${golfje(-60, 1270, 290, 92, 8)}V360H-60z"/>`,
    voor: () => `${hek(470, 330)}${bank('M-10 322C90 296 180 312 290 320 430 332 560 304 700 314 850 322 980 298 1210 314')}`,
    planten: [[24, 118, 1], [46, 146, 1], [72, 104, -1], [104, 128, 1], [676, 92, 1], [702, 116, -1], [724, 84, 1], [1120, 120, 1], [1150, 98, -1], [1180, 134, 1]],
    los: () => `${reiger(196, 306, .92)}${sneeuwpop(610, 328)}`,
    schip: SCHIP,
  },
  bos: {
    ver: () => `<path class="heuvel-1" d="M-10 170C140 120 280 150 420 140 580 130 700 90 860 120 1000 144 1100 110 1210 124V360H-10z"/><path class="dorp" d="${Array.from({ length: 27 }, (_, i) => { const x = i * 46 - 8, h = 52 + (i * 37 % 40); return `M${x} 186l20-${h} 20 ${h}z`; }).join('')}M-10 180H1210V230H-10z"/>`,
    midden: () => `<path class="heuvel-2" d="M-10 206C160 176 300 200 440 190 600 180 760 206 900 190 1040 178 1120 190 1210 184V360H-10z"/>
      ${[[20, 1.15], [92, .9], [150, 1.3], [226, .86], [292, 1.05], [366, .78], [424, .95]].map(([x, s]) => spar(x, 218, s)).join('')}${spar(560, 214, .74)}${boom(626, 220, 1.1)}${spar(884, 218, 1.35)}${spar(960, 214, 1)}${boom(1036, 218, 1.25)}${spar(1112, 216, 1.4)}${spar(1180, 214, 1)}${plek(760, 236, .92, HERT, 'tik hert')}`,
    water: () => `<path class="plas" d="M-60 246H1270V360H-60z"/><path class="glans" d="M150 262h70M250 274h44M470 266h90M600 280h40M860 262h64M960 276h90"/><path class="golf-a" d="${golfje(-60, 1270, 270, 66, 6)}V360H-60z"/><path class="golf-b" d="${golfje(-60, 1270, 296, 92, 6)}V360H-60z"/>`,
    voor: () => `<path class="stam lijn" d="M-16 340C2 200-6 90-24-20H52C36 90 36 210 66 344z"/><path class="schaduw" d="M30-20H52C36 90 36 210 66 344H40C22 220 24 90 30-20z"/><path d="M6 60c4 16-2 26 0 44M14 150c4 20-4 34 0 56M2 240c6 14 0 26 4 40" stroke="${INKT}" stroke-width="3" opacity=".35" fill="none" stroke-linecap="round"/><circle class="lijn" cx="16" cy="128" r="13" fill="#3a2620"/>
      ${bank('M-10 326C90 300 200 316 300 324 440 334 560 306 700 318 850 326 980 300 1210 316')}${paddo(118, 322, 1.1)}${paddo(148, 326, .74)}${paddo(640, 322, .9)}`,
    planten: [[1130, 100, 1], [1158, 126, -1], [1184, 96, 1], [690, 80, 1], [712, 98, -1]],
    los: () => sneeuwpop(520, 332),
    schip: '',
  },
  kust: {
    ver: () => `<path class="plas" d="M-10 178H1210V360H-10z"/><path class="glans" d="M60 192h60M210 200h50M420 190h80M560 204h44M900 192h70M1040 202h80"/><g class="turbines">${[[150, 1], [214, .8], [268, .64]].map(([x, s]) => plek(x, 180, s, '<path d="M-2 0 -1-84H1L2 0z" fill="#fff"/><g transform="translate(0 -84)"><g class="wieken snel"><path d="M0 0-3-40 3-40zM0 0 36 17 33 23zM0 0-36 17-33 23z" fill="#fff"/></g></g>')).join('')}</g><path class="schuit" d="M520 178h70l-8 12h-54zM548 176v-12h22v12z"/>`,
    midden: () => `<path class="duin-ver lijn-dun" d="M560 250C620 206 680 218 740 196 800 178 860 214 930 200 1010 182 1080 150 1220 176V300H560z"/><path class="licht" d="M600 236C650 210 690 222 745 200 720 224 680 236 600 236z"/>${pol(700, 214, .8)}${pol(840, 206, .8)}${pol(900, 206, .9)}${toren(770, 204, 1.02)}${huis(906, 214, .8, '#0a74da')}${pol(1040, 188, 1)}${pol(1100, 176, .9)}`,
    water: () => `<path class="golf-a" d="${golfje(-60, 1270, 236, 66, 9)}V360H-60z"/><path class="golf-b" d="${golfje(-60, 1270, 266, 92, 10)}V360H-60z"/><path class="schuim" d="${golfje(-60, 1270, 292, 110, 10)}V360H-60z"/>`,
    voor: () => `<path class="strand lijn-dun" d="M-10 314C90 296 200 304 300 316 440 332 560 304 700 316 850 326 980 296 1210 308V362H-10z"/><path class="strand-licht" d="M-10 320C90 302 200 310 300 322 440 338 560 310 700 322 850 332 980 302 1210 314"/>
      ${pol(34, 322, 1.5)}${pol(78, 318, 1.1)}${pol(1130, 316, 1.4)}${pol(1180, 318, 1.6)}<g transform="translate(330 336)"><path class="lijn" d="M0 0C-18-4-18-22 0-28 18-22 18-4 0 0z" fill="#ffb3a1"/><path d="M0-2V-26M0-2-9-22M0-2 9-22" stroke="${INKT}" stroke-width="2"/></g><path class="lijn" transform="translate(560 334)" d="M0-20 5-7 19-7 8 2 12 15 0 7-12 15-8 2-19-7-5-7z" fill="#ff9440"/>
      <g class="krab tik" transform="translate(440 338)"><path d="M-14-6-26-14M-15-2-28-2M14-6 26-14M15-2 28-2" stroke="${INKT}" stroke-width="3.500" stroke-linecap="round"/><path class="lijn" d="M-20-22a8 8 0 1 1 8-8l-6 1zM20-22a8 8 0 1 0-8-8l6 1z" fill="#ff6a4d"/><ellipse class="lijn" cy="-8" rx="18" ry="12" fill="#ff6a4d"/><circle cx="-6" cy="-14" r="4" fill="#fff" stroke="${INKT}" stroke-width="2"/><circle cx="6" cy="-14" r="4" fill="#fff" stroke="${INKT}" stroke-width="2"/><circle cx="-5" cy="-14" r="1.800"/><circle cx="7" cy="-14" r="1.800"/></g>`,
    planten: [],
    los: () => plek(210, 312, .95, ZEEHOND, 'tik zeehond'),
    schip: SCHIP,
  },
};

if (IN3D.plat) Object.keys(WERELDEN).forEach(n => { IN3D.plat[n] = Object.assign({}, WERELDEN[n]); Object.assign(WERELDEN[n], IN3D.werelden[n]); });

function decorTekening(wereld){
  const w = WERELDEN[wereld];
  const v = [[0, 0], [26, 13], [52, 26], [78, 39], [28, -12], [56, -24], [84, -36]];
  const laag = (naam, binnen) => `<svg class="laag ${naam}" viewBox="0 0 1200 360">${binnen}</svg>`;
  return `
  <div class="sterren"></div><div class="noorderlicht"></div>
  <div class="hemel"><div class="zonnestralen"></div></div>
  <svg class="wolk w1" viewBox="0 0 166 82">${WOLK}</svg><svg class="wolk w2" viewBox="0 0 166 82">${WOLK}</svg><svg class="wolk w3" viewBox="0 0 166 82">${WOLK}</svg>
  <svg class="ganzen" viewBox="-25 -50 130 100">${v.map(([x, y], i) => `<g transform="translate(${x} ${y})"><g style="animation-delay:${-i * .13}s" class="klap">${GANS}</g></g>`).join('')}</svg>
  <svg class="ballon tik" viewBox="-54 -58 108 142">${BALLON}</svg>
  ${laag('ver', w.ver())}${laag('midden', w.midden())}
  ${laag('water', `${w.schip ? `<g class="schip-vaart"><g class="deint">${w.schip}</g></g>` : ''}${w.water()}
    <g class="eend-vaart tik"><g class="eend">${EEND}</g>${[[80, 0], [118, 1], [154, 2]].map(([x, i]) => `<g transform="translate(${x} 4) scale(.52)"><g class="eend" style="animation-delay:${-.5 * i}s">${PUL}</g></g>`).join('')}</g>
    <g class="springvis"><g class="vis-boog">${VIS}</g></g>`)}
  ${laag('voor', `${w.planten.map(r => riet(...r)).join('')}${w.los()}${w.voor()}${pol(260, 326)}${pol(560, 320, .8)}${pol(800, 322, 1.1)}${pol(930, 316, .8)}${wereld === 'kust' ? '' : `
    <g class="alleen-lente">${[[340, '#ff5c7a'], [362, '#ffcc00'], [386, '#ff8f3d'], [586, '#ff5c7a'], [606, '#c17bff'], [628, '#ffcc00']].map(([x, k], i) => tulp(x, 334 - i % 2 * 5, k)).join('')}</g>
    <g class="alleen-zomer">${[[340, '#ff6b5e'], [366, '#fff'], [592, '#fff'], [616, '#ff6b5e'], [640, '#8fb8ff']].map(([x, k], i) => bloem(x, 334 - i % 2 * 6, k)).join('')}</g>
    <g class="alleen-herfst">${paddo(350, 334, 1)}${paddo(378, 338, .66)}${paddo(604, 326, .86)}</g>`}`)}
  ${wereld === 'kust' ? '' : `<div class="glijder g1">${glijder('goudvink', '#ffcc00')}</div><div class="glijder g2">${glijder('pimpelmees', '#e0263a')}</div>`}
  <div class="neerslag"></div>`;
}
function golfje(van, tot, y, breed, hoog){
  let d = `M${van} ${y}`;
  for (let x = van; x < tot; x += breed) d += `q${breed / 4} ${-hoog} ${breed / 2} 0t${breed / 2} 0`;
  return d;
}

// Vlokken, bloesem of blaadjes. Vaste "willekeurige" plekken, zodat het er elke keer goed uitziet.
function neerslagHTML(seizoen){
  if (seizoen === 'zomer') return '<i class="vlinder" style="left:32%;top:44%"></i><i class="vlinder v2" style="left:61%;top:30%"></i>';
  const n = seizoen === 'winter' ? 38 : 15;
  let uit = '';
  for (let i = 0; i < n; i++){
    const a = (i * 61.8) % 100, b = (i * 37.3) % 10;
    uit += `<i style="left:${a.toFixed(1)}%;--s:${(.55 + (i % 5) * .17).toFixed(2)};--w:${(i % 2 ? 1 : -1) * (14 + (i % 4) * 12)}px;animation-duration:${(9 + b * .8).toFixed(1)}s;animation-delay:-${(b * 1.7 + i * .6).toFixed(1)}s"></i>`;
  }
  return uit;
}

function zetSeizoen(blok, maand, deel){
  const s = SEIZOEN_VAN_MAAND[maand];
  blok.classList.remove('winter', 'lente', 'zomer', 'herfst', 'dag', 'schemer', 'nacht');
  blok.classList.add(s, deel);
  const n = blok.querySelector('.neerslag');
  if (n && n.dataset.s !== s){ n.dataset.s = s; n.innerHTML = neerslagHTML(s); }
  blok.dispatchEvent(new Event('dagdeel'));
}

(function () {
  const rustig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nu = new Date();

  document.querySelectorAll('.welkom').forEach(blok => {
    const d = document.createElement('div');
    d.className = 'decor'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = bolMaken(decorTekening(WERELDEN[blok.dataset.wereld] ? blok.dataset.wereld : 'polder'));
    if (IN3D.klaar) IN3D.klaar(d);
    blok.insertBefore(d, blok.firstChild);
    // Zeldzame vogels: altijd een geheimzinnige nacht, met noorderlicht.
    zetSeizoen(blok, nu.getMonth(), blok.dataset.dagdeel || dagdeel(nu));
    // De zon en de maan zijn een knop: tik erop en het wordt avond, nacht en weer dag.
    const DELEN = ['dag', 'schemer', 'nacht'], ZEG = ['Tik op de zon, dan wordt het avond', 'Tik op de zon, dan wordt het nacht', 'Tik op de maan, dan wordt het dag'];
    const zon = document.createElement('button');
    zon.type = 'button'; zon.className = 'hemellicht';
    const nuDeel = () => Math.max(0, DELEN.findIndex(x => blok.classList.contains(x)));
    const zeg = () => { zon.setAttribute('aria-label', ZEG[nuDeel()]); zon.title = ZEG[nuDeel()]; };
    zon.innerHTML = '<span class="maan-gezicht"></span>';
    zon.addEventListener('click', () => {
      const n = (nuDeel() + 1) % 3;
      blok.classList.remove(...DELEN); blok.classList.add(DELEN[n]); zeg();
      zon.classList.remove('plof'); void zon.offsetWidth; zon.classList.add('plof');
    });
    blok.addEventListener('dagdeel', zeg);
    zeg(); blok.insertBefore(zon, d.nextSibling);
    // Verstopte grapjes in de tekening.
    d.addEventListener('click', e => {
      const t = e.target.closest('.tik'); if (!t) return;
      t.classList.remove('raak'); void t.getBoundingClientRect(); t.classList.add('raak');
      setTimeout(() => t.classList.remove('raak'), 2600);
    });
    // Uit beeld? Dan staat alles stil, dat scheelt batterij.
    if (window.IntersectionObserver) new IntersectionObserver(l => blok.classList.toggle('stil', !l[l.length - 1].isIntersecting)).observe(blok);
    // De lagen schuiven een beetje mee met de muis.
    if (!rustig && window.matchMedia && matchMedia('(hover: hover)').matches){
      let wacht = false;
      blok.addEventListener('pointermove', e => {
        if (wacht) return; wacht = true;
        requestAnimationFrame(() => { wacht = false; const r = blok.getBoundingClientRect(); blok.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3)); blok.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
      });
    }
  });

  // ---- De praatvogel: tik erop, dan springt hij en zegt hij iets anders ----
  const PRAATJES = ['Tik nog eens, dan zing ik voor je!', null, 'Kijk eens omhoog, daar zit vast iemand!', 'Loop zachtjes, dan zie je meer vogels.',
    'Hoor je iets? Zoek dan waar het vandaan komt!', 'Psst… vroeg in de ochtend zie je de meeste vogels.', 'Een verrekijker is mijn favoriete uitvinding.'];
  document.querySelectorAll('.mees[data-vogel="koolmees"]').forEach(mees => {
    const wolkje = mees.querySelector('.wolkje');
    if (dagdeel(nu) === 'nacht' && document.getElementById('zoekform') && document.getElementById('nu-te-zien')) wolkje.textContent = 'Psst, het is donker. De uilen zijn wakker!';
    wolkje.setAttribute('aria-live', 'polite');
    mees.setAttribute('role', 'button'); mees.tabIndex = 0; mees.setAttribute('aria-label', 'Praat met de koolmees');
    let n = 0;
    function praat(){
      const tekst = PRAATJES[n++ % PRAATJES.length];
      mees.classList.remove('hup'); void mees.offsetWidth; mees.classList.add('hup');
      if (tekst){ wolkje.textContent = tekst; return; }
      wolkje.textContent = 'Tie-tuu, tie-tuu, tie-tuu!';
      for (let i = 0; i < 5; i++){
        const noot = document.createElement('span');
        noot.className = 'noot'; noot.textContent = i % 2 ? '♪' : '♫'; noot.style.cssText = `left:${58 + i * 8}%;animation-delay:${i * .22}s`;
        mees.appendChild(noot); setTimeout(() => noot.remove(), 3200);
      }
      if (typeof speelGeluid === 'function') speelGeluid('koolmees', 9000);
    }
    mees.addEventListener('click', praat);
    mees.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); praat(); } });
  });

  // ---- Onderrand: de zee, met een fuut die naar vissen duikt ----
  const voet = document.querySelector('footer');
  if (voet){
    const school = (n, kl) => `<svg class="school ${kl}" viewBox="0 0 240 90" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<g transform="translate(${(i * 71) % 180} ${20 + (i * 43) % 56}) scale(${.6 + (i % 3) * .16})">${VIS}<circle cx="10" cy="-2" r="2.500" class="visoog"/></g>`).join('')}</svg>`;
    const wier = (x, h) => `<path class="wier" style="animation-delay:-${x % 5}s" d="M${x} 90C${x - 14} ${90 - h * .3} ${x + 14} ${90 - h * .6} ${x} ${90 - h}C${x + 22} ${90 - h * .5} ${x + 2} ${90 - h * .3} ${x + 12} 90z"/>`;
    voet.insertAdjacentHTML('afterbegin', bolMaken(`<div class="voet-golf" aria-hidden="true">
      <svg class="voet-water achter" viewBox="0 0 1440 34" preserveAspectRatio="none"><path d="${golfje(-120, 1560, 14, 160, 16)}V34H-120z"/></svg>
      <div class="voet-fuut"><svg viewBox="-4 -48 80 62"><path d="M2-2C6 14 56 16 72-6 60-4 52-10 40-10 32-10 28-14 26-20L25-32A9 9 0 0 0 9-34C10-26 12-24 12-18 10-12 2-10 2-2z" fill="#8a5a3c" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M12-18C10-12 4-9 4-3 16 4 30-4 26-20z" fill="#fff"/><path d="M9-34-3-29 10-26z" fill="#ff8a8a" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/><path d="M12-38 22-46 25-34z" fill="${INKT}"/><path d="M14-24C20-20 26-22 27-30L22-28z" fill="#d9722e"/><circle cx="16" cy="-32" r="2.200" fill="#e0263a"/></svg></div>
      <svg class="voet-water" viewBox="0 0 1440 34" preserveAspectRatio="none"><path d="${golfje(-120, 1560, 16, 120, 14)}V34H-120z"/></svg></div>
      <div class="zee" aria-hidden="true"><div class="zeelicht"></div>${school(9, 'geel')}${school(6, 'rood')}${Array.from({ length: 9 }, (_, i) => `<i class="bel" style="left:${(i * 37 + 9) % 96}%;--m:${8 + i % 4 * 5}px;animation-delay:-${i * 1.3}s;animation-duration:${7 + i % 3 * 2}s"></i>`).join('')}
      <svg class="zeebodem" viewBox="0 0 1200 90" preserveAspectRatio="xMidYMax slice">${[[60, 70], [84, 50], [300, 58], [322, 78], [345, 44], [860, 74], [884, 52], [1120, 66], [1144, 82]].map(r => wier(...r)).join('')}<path d="M0 74C160 52 300 78 480 70 680 62 820 82 980 70 1080 62 1140 66 1200 72V90H0z" fill="#ffdf8a" stroke="${INKT}" stroke-width="4"/>
      <path d="M180-18 184-8 195-8 186-1 190 10 180 3 170 10 174-1 165-8 176-8z" transform="translate(0 78)" fill="#ff9440" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M0 0C-18-4-18-22 0-28 18-22 18-4 0 0zM0-2V-26M0-2-9-22M0-2 9-22" transform="translate(620 82)" fill="#ffb3a1" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/></svg></div>`));
  }

  if (voet && window.IntersectionObserver) new IntersectionObserver(l => voet.classList.toggle('stil', !l[l.length - 1].isIntersecting), { rootMargin: '120px' }).observe(voet);

  // ---- Bovenbalk: hoeveel soorten heb jij al? ----
  const balk = document.querySelector('.balk');
  function stand(){
    let a = balk.querySelector('.stand');
    const n = gezieneSoorten().size, r = rang(n);
    if (!a){ a = document.createElement('a'); a.className = 'stand'; a.href = 'mijn-vogels.html'; balk.appendChild(a); }
    a.innerHTML = `${icoon('mijn')}<span><b>${n} ${n === 1 ? 'soort' : 'soorten'}</b><small>${r.naam}</small></span>`;
    a.setAttribute('aria-label', `Jij zag ${n} ${n === 1 ? 'soort' : 'soorten'}. Je bent ${r.naam}. Naar Mijn vogels.`);
  }
  if (balk && typeof rang === 'function'){ stand(); document.addEventListener('vogels-veranderd', stand); document.addEventListener('vogel-opgeslagen', stand); }
})();
