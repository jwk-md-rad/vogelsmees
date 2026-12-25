// De 3D-look voor alle achtergronden (25 dec 2026). Laad dit bestand VOOR decor.js.
// Alles van de 3D-look staat in dit ene bestand. De oude, platte tekeningen staan onveranderd in decor.js.
// TERUGZETTEN: verander hieronder '3d' in 'plat' (en hoog overal het ?v=-nummer op). Meer hoeft niet.
// Even vergelijken: zet ?achtergrond=plat of ?achtergrond=3d achter het adres. Dat blijft zo tot je het tabblad sluit.
const ACHTERGROND = '3d';

const D3 = (function () {
  let keuze = ACHTERGROND;
  try {
    const m = /[?&]achtergrond=(plat|3d)\b/.exec(location.search);
    if (m) sessionStorage.setItem('vogelspot-achtergrond', m[1]);
    keuze = sessionStorage.getItem('vogelspot-achtergrond') || keuze;
  } catch {}
  if (keuze !== '3d') return null;
  document.documentElement.classList.add('d3');

  const INK = '#1a1b2e';
  // ---- Kleurverlopen: een bol (licht linksboven), een buis (rond van links naar rechts) en een vlak (licht boven) ----
  const kluis = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  kluis.setAttribute('width', 0); kluis.setAttribute('height', 0); kluis.setAttribute('aria-hidden', 'true'); kluis.style.position = 'absolute';
  document.body.appendChild(kluis);
  const klaar = {}; let wereldDefs = '';
  function mix(kleur, met, deel){
    if (kleur[0] !== '#') return `color-mix(in srgb,var(--${kleur}) ${Math.round(100 - deel * 100)}%,${met})`;
    const h = kleur.length === 4 ? kleur.replace(/[0-9a-f]/gi, '$&$&') : kleur;
    return 'rgb(' + [1, 3, 5].map(i => Math.round(parseInt(h.substr(i, 2), 16) * (1 - deel) + parseInt(met.substr(i, 2), 16) * deel)).join(',') + ')';
  }
  function verloop(vorm, kleur){
    const id = `d3-${vorm}-${kleur.replace('#', '').toLowerCase()}`;
    if (!klaar[id]){
      klaar[id] = true;
      const zelf = kleur[0] === '#' ? kleur : `var(--${kleur})`, wit = /^#(fff|ffffff)$/i.test(kleur) || kleur === 'wolk';
      const donker = d => wit ? (kleur === 'wolk' ? (d > .3 ? 'var(--wolk-dal)' : mix(kleur, '#8fb4e0', .12)) : mix('#ffffff', '#6f93c4', d * .9)) : mix(kleur, kleur[0] === '#' ? '#0b1440' : 'var(--diep,#0b1440)', d);
      const stop = (p, k) => `<stop offset="${p}" style="stop-color:${k}"/>`;
      const tekst = vorm === 'bol' ? `<radialGradient id="${id}" cx=".35" cy=".26" r=".86">${stop(0, mix(kleur, '#ffffff', .62))}${stop(.3, mix(kleur, '#ffffff', .2))}${stop(.58, zelf)}${stop(1, donker(.44))}</radialGradient>`
        : vorm === 'buis' ? `<linearGradient id="${id}">${stop(0, donker(.2))}${stop(.26, mix(kleur, '#ffffff', .5))}${stop(.5, zelf)}${stop(1, donker(.46))}</linearGradient>`
        : `<linearGradient id="${id}" x2="0" y2="1">${stop(0, mix(kleur, '#ffffff', .42))}${stop(.4, zelf)}${stop(1, donker(.3))}</linearGradient>`;
      if (kleur[0] === '#') kluis.insertAdjacentHTML('beforeend', tekst); else wereldDefs += tekst;
    }
    return `url(#${id})`;
  }
  const bol = k => verloop('bol', k), buis = k => verloop('buis', k), vlak = k => verloop('vlak', k);
  kluis.insertAdjacentHTML('beforeend', '<radialGradient id="d3-grond"><stop offset="0" stop-color="#0b1440" stop-opacity=".5"/><stop offset=".55" stop-color="#0b1440" stop-opacity=".26"/><stop offset="1" stop-color="#0b1440" stop-opacity="0"/></radialGradient>');
  // Alle gewone kleurvlakken in een tekening bol maken.
  const bollig = html => html.replace(/fill="(#[0-9a-f]{3}(?:[0-9a-f]{3})?)"/gi, (heel, k) => k.toLowerCase() === INK ? heel : `fill="${bol(k)}"`);

  // ---- Bouwstenen ----
  const zet = (x, y, s, binnen, kl = '') => `<g transform="translate(${x} ${y}) scale(${s})"${kl ? ` class="${kl}"` : ''}>${binnen}</g>`;
  const grond = (rx, ry = rx * .24, x = rx * .22) => `<ellipse class="grond" cx="${x}" cy="2" rx="${rx}" ry="${ry}"/>`;
  const L = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  // Een tros bollen met één inktrand eromheen.
  const tros = (bollen, kleur, rand = 6) => `<g fill="${INK}" stroke="${INK}" stroke-width="${rand}">${bollen.map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}"/>`).join('')}</g><g stroke="none" fill="${bol(kleur)}">${bollen.map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}"/>`).join('')}</g>`;
  const muts = (bollen) => `<g class="alleen-winter" fill="${bol('#ffffff')}">${bollen.map(b => `<ellipse cx="${b[0]}" cy="${b[1] - b[2] * .5}" rx="${b[2] * .86}" ry="${b[2] * .52}"/>`).join('')}</g>`;

  const WOLK = tros([[34, 56, 22], [136, 58, 19], [60, 62, 18], [110, 62, 18], [64, 38, 27], [104, 42, 26], [86, 56, 25]], 'wolk', 7);

  const KRUIN = [[-27, -50, 18], [27, -50, 19], [0, -46, 20], [-27, -76, 19], [27, -75, 20], [0, -95, 22], [1, -69, 26]];
  const boom = (x, y, s) => zet(x, y, s, `${grond(48)}<path d="M-8 2-5-36H5L8 2Q0 6-8 2z" fill="${buis('#8a5a3c')}" ${L}/>${tros(KRUIN, 'kruin')}${muts([KRUIN[5], KRUIN[3], KRUIN[4]])}
    <g class="alleen-herfst" fill="${bol('#ffc42e')}">${[[-16, -56], [12, -78], [18, -46], [-8, -96]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6"/>`).join('')}</g><g class="alleen-lente" fill="${bol('#ffffff')}">${[[-18, -58], [8, -84], [20, -52], [-4, -42], [-28, -80], [30, -80]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5"/>`).join('')}</g>`);

  const LAAG = [[-72, -14, 42], [-102, -48, 33], [-130, -82, 23]];
  const spar = (x, y, s) => zet(x, y, s, `${grond(46)}<path d="M-7 2V-16H7V2Q0 6-7 2z" fill="${buis('#8a5a3c')}" ${L}/>${LAAG.map(([t, o, b]) => `<path d="M0 ${t}Q${b * .42} ${o - 18} ${b} ${o}Q0 ${o + b * .46} ${-b} ${o}Q${-b * .42} ${o - 18} 0 ${t}z" fill="${buis('naald')}" ${L}/>
    <path class="alleen-winter" d="M0 ${t}Q${b * .42} ${o - 18} ${b} ${o}Q${b * .8} ${o + 5} ${b * .62} ${o - 5}T${b * .22} ${o - 3}T${-b * .2} ${o - 4}T${-b * .6} ${o - 4}T${-b} ${o}Q${-b * .42} ${o - 18} 0 ${t}z" fill="${buis('#ffffff')}"/>`).join('')}`);

  const ROOK = '<g class="rook"><circle cx="30" cy="-94" r="6"/><circle cx="30" cy="-94" r="6"/><circle cx="30" cy="-94" r="6"/></g>';
  const huis = (x, y, s, dak = '#e0463a') => zet(x, y, s, `${grond(64, 13, 14)}${ROOK}
    <path d="M10 0 52-9V-44L10-38z" fill="${vlak('#d9c3a0')}" ${L}/><path d="M-44 0V-38L-17-68 10-38V0z" fill="${vlak('#fff6e6')}" ${L}/>
    <path d="M24-70V-90L36-92V-64z" fill="${buis('#a9613f')}" ${L}/><path d="M24-90 36-92 40-90 28-88z" fill="#d08a63" ${L}/>
    <path d="M-17-78 27-84 60-44 17-34z" fill="${vlak(dak)}" ${L}/><path d="M-17-78 17-34 9-31-17-65-43-31-51-35z" fill="${vlak(dak)}" ${L}/><path d="M-6-70 36-76M4-58 46-63M12-46 54-51" stroke="${INK}" stroke-width="2" opacity=".28"/>
    <path class="alleen-winter" d="M-17-80 27-86 52-57C46-50 42-60 34-52 28-44 22-56 14-46 6-50 2-56-2-60-10-70-17-66-24-62-34-50-40-44-46-38L-52-37z" fill="${vlak('#ffffff')}" ${L}/>
    <path class="raam" d="M-36-32H-22V-16H-36zM22-31 40-34V-17L22-14z" ${L}/><path d="M-13 0V-21a9 9 0 0 1 17 0V0z" fill="${buis('#0a74da')}" ${L}/><circle cx="0" cy="-11" r="2" fill="#ffcc00"/><path d="M-29-32V-16M31-32V-16" stroke="${INK}" stroke-width="2"/>`);

  const WIEK3 = `<path d="M4 3V-85" stroke="#0b1440" stroke-width="6" opacity=".45"/><path d="M6-17H25V-83H6z" fill="#8a6f52" ${L}/><path d="M0 0V-88" stroke="${INK}" stroke-width="8"/><path d="M0-2V-87" stroke="#b57a4c" stroke-width="3.500"/><path d="M2-20H21V-86H2z" fill="${vlak('#fffaf0')}" stroke="${INK}" stroke-width="2.500"/><path d="M11.500-20V-86M2-36H21M2-53H21M2-70H21" stroke="#8a6f52" stroke-width="2"/>`;
  const molen = (x, y, s) => zet(x, y, s, `${grond(62, 13, 14)}<path d="M-37-3Q0 13 37-3L21-118Q0-112-21-118z" fill="${buis('#c4703f')}" ${L}/>
    <path d="M-34-22Q0-8 34-22M-24-98Q0-90 24-98" fill="none" stroke="#6d3418" stroke-width="3" opacity=".5"/><path d="M-22-28h9M8-26h10M-14-74h8M6-92h9M-10-106h8" stroke="#7e3f20" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <path d="M-12 5V-18a12 12 0 0 1 24 0V5Q0 8-12 5z" fill="${buis('#0a74da')}" ${L}/><path class="raam" d="M-8-64V-76a8 8 0 0 1 16 0V-64z" ${L}/>
    <path d="M-50-48V-41Q0-20 50-41V-48z" fill="${buis('#e0a800')}" ${L}/><ellipse cy="-48" rx="50" ry="11" fill="${vlak('#ffcc00')}" ${L}/><path d="M-28.500-49Q0-41 28.500-49L27-60Q0-53-27-60z" fill="${buis('#c4703f')}"/>
    <path d="M-49-48V-60M-34-41V-54M-12-38V-51M12-38V-51M34-41V-54M49-48V-60M-49-60Q0-41 49-60" fill="none" stroke="${INK}" stroke-width="3"/>
    <path d="M-27-114C-28-156 28-156 31-114Q2-104-27-114z" fill="${bol('#3a63b0')}" ${L}/><path class="alleen-winter" fill="${bol('#ffffff')}" d="M-26-124C-22-154 24-154 29-126 20-130 14-119 3-126-8-119-16-131-26-124z"/>
    <g transform="translate(-2 -128)"><g class="wieken">${[0, 90, 180, 270].map(h => `<g transform="rotate(${h})">${WIEK3}</g>`).join('')}<circle r="9" fill="${bol('#e0263a')}" ${L}/></g></g>`, 'tik molen');

  const BAND = (o, b, wo, wb) => `<path d="M${-wo} ${o}Q0 ${o + wo * .34} ${wo} ${o}L${wb} ${b}Q0 ${b + wb * .34} ${-wb} ${b}z" fill="${buis('#e8283c')}" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/>`;
  const toren = (x, y, s) => zet(x, y, s, `<path class="straal" d="M0-168-300-215V-110z"/><path class="straal" d="M0-168 300-215V-110z"/>${grond(52, 12, 14)}<path d="M-28-2Q0 10 28-2L15-146H-15z" fill="${buis('#ffffff')}" ${L}/>${BAND(-34, -66, 24.5, 22)}${BAND(-100, -132, 19, 16.4)}
    <path class="raam" d="M-6-76V-88a6 6 0 0 1 12 0V-76z" ${L}/><path d="M-9 5V-16a9 9 0 0 1 18 0V5Q0 7-9 5z" fill="${buis('#0a74da')}" ${L}/>
    <path d="M-25-152V-145Q0-134 25-145V-152z" fill="${buis('#32518f')}" ${L}/><ellipse cy="-152" rx="25" ry="7" fill="${vlak('#4a72bd')}" ${L}/><path class="lamp" d="M-13-152V-179H13V-152Q0-147-13-152z" ${L}/><path d="M-5-150V-179M5-150V-179" stroke="${INK}" stroke-width="2" opacity=".5"/>
    <path d="M-19-178Q0-168 19-178L0-204z" fill="${buis('#e8283c')}" ${L}/><circle cy="-206" r="5" fill="${bol('#ffcc00')}" ${L}/>`, 'tik toren');

  const riet = (x, h, kant, y = 330) => `<g class="riet" style="animation-delay:${-(x % 7) * .4}s"><path d="M${x} ${y}C${x + kant * 4} ${y - h * .4} ${x + kant * 14} ${y - h * .6} ${x + kant * 24} ${y - h * .62}M${x} ${y}C${x} ${y - h * .6} ${x + kant * 2} ${y - h * .8} ${x + kant * 6} ${y - h}"/><path class="riet-licht" d="M${x - 1.5} ${y}C${x - 1.5} ${y - h * .6} ${x + kant * 2 - 1.5} ${y - h * .8} ${x + kant * 6 - 1.5} ${y - h}"/><path class="pluim-rand" d="M${x + kant * 4} ${y - h + 22}L${x + kant * 7} ${y - h - 8}"/><path class="pluim" d="M${x + kant * 4} ${y - h + 22}L${x + kant * 7} ${y - h - 8}"/><path class="pluim-licht" d="M${x + kant * 4 - 2.5} ${y - h + 18}L${x + kant * 7 - 2.5} ${y - h - 6}"/></g>`;

  // Bolle heuvels: grote ellipsen met licht van linksboven.
  const heuvels = (kleur, lijst) => `<g fill="${bol(kleur)}">${lijst.map(h => `<ellipse cx="${h[0]}" cy="${h[1]}" rx="${h[2]}" ry="${h[3]}"/>`).join('')}</g>`;
  // Rijen bloembollen op het veld, in de lente.
  const rijen = (kleur, van, tot, onderVan, onderTot) => `<g class="alleen-lente" fill="${bol(kleur)}">${[0, 1, 2, 3].map(r => { const t = [.12, .34, .6, .88][r], n = 9; return Array.from({ length: n }, (_, i) => { const u = (i + .5) / n, a = van + (tot - van) * u, b = onderVan + (onderTot - onderVan) * u; return `<circle cx="${(a + (b - a) * t).toFixed(0)}" cy="${(196 + t * 40).toFixed(0)}" r="${(2.4 + t * 5).toFixed(1)}"/>`; }).join(''); }).join('')}</g>`;
  const golf = (y, breed, hoog) => { let d = `M-60 ${y}`; for (let x = -60; x < 1270; x += breed) d += `q${breed / 4} ${-hoog} ${breed / 2} 0t${breed / 2} 0`; return d; };
  const water = (ya, yb, ha, hb) => `<path class="golf-a" d="${golf(ya, 66, ha)}V360H-60z"/><path class="golf-b" d="${golf(yb, 92, hb)}V360H-60z"/>`;
  const bank = d => `<path class="oever" d="${d}V362H-10V300z" ${L}/><path class="oever-dik" d="${d}"/><path class="oever-rand" d="${d}"/>`;
  const plat = {}; // de platte werelden, ingevuld door decor.js

  const werelden = {
    polder: {
      ver: () => `${heuvels('ver-1', [[60, 210, 230, 62], [430, 214, 260, 54], [820, 212, 280, 66], [1160, 208, 220, 58]])}${plat.polder.ver().replace(/<path class="heuvel-1"[^>]*>/, '')}`,
      midden: () => `<path class="heuvel-2" d="M-10 204C140 172 260 194 390 188 520 182 610 202 760 190 900 178 1040 192 1210 180V360H-10z"/>
        <path class="veld-a" d="M250 194C340 190 430 188 520 184L470 250H120z"/><path class="veld-b" d="M520 184 610 192 640 250H470z"/><path class="veld-c" d="M610 192C680 196 740 192 800 187L900 250H640z"/>
        <path class="voren" d="M300 192 210 250M360 190 300 250M430 188 385 250M560 188 552 250M660 194 725 250M725 192 810 250"/><path class="voren-licht" d="M296 192 204 250M356 190 294 250M426 188 379 250M556 188 546 250M656 194 719 250M721 192 804 250"/>
        ${rijen('#ff5673', 268, 510, 140, 466)}${rijen('#ffc814', 526, 604, 480, 632)}${rijen('#a974ff', 620, 790, 650, 880)}
        ${spar(40, 208, .62)}${spar(92, 210, .8)}${boom(1010, 198, .8)}${boom(1074, 202, 1)}${boom(1150, 196, .72)}${huis(900, 210, 1)}${boom(330, 205, .62)}${boom(380, 208, .8)}${molen(748, 218, 1)}`,
      water: () => `<path class="plas" d="M-60 238H1270V360H-60z"/><path class="spiegel" d="M700 240h100l-14 12h22l-20 14h-70l-18-14h22z"/><path class="glans" d="M150 256h70M250 268h44M470 262h90M600 276h40M860 258h64M960 272h90M350 282h60"/>${water(262, 290, 8, 8)}`,
    },
    bos: {
      ver: () => `${heuvels('ver-1', [[180, 216, 300, 96], [560, 214, 260, 74], [900, 216, 300, 104], [1190, 214, 200, 86]])}<g class="spar-ver">${Array.from({ length: 27 }, (_, i) => { const x = i * 46 + 12, h = 52 + (i * 37 % 40); return `<path d="M${x} ${188 - h}Q${x + 8} 172 ${x + 21} 186Q${x} 198 ${x - 21} 186Q${x - 8} 172 ${x} ${188 - h}z" fill="${buis('dorp')}"/>`; }).join('')}</g>`,
      midden: () => plat.bos.midden(),
      water: () => `<path class="plas" d="M-60 246H1270V360H-60z"/><path class="glans" d="M150 262h70M250 274h44M470 266h90M600 280h40M860 262h64M960 276h90"/>${water(270, 296, 6, 6)}`,
    },
    kust: {
      midden: () => `${heuvels('zand', [[1130, 262, 200, 92]])}${plat.kust.midden()}`,
      water: () => `${water(236, 266, 9, 10)}<path class="schuim" d="${golf(292, 110, 10)}V360H-60z"/>`,
    },
  };

  // ---- Opmaak die alleen bij de 3D-look hoort ----
  const DROP = c => `radial-gradient(circle at 40% 36%,#fff 0 1.2px,${c} 3.6px,transparent 4.2px) 0 0/26px 26px`;
  const LUCHT = `${DROP('rgba(150,200,238,.75)')},linear-gradient(#eaf7ff,#c6e6fd 1100px,#9ed3fa)`;
  const stijl = `
  .d3 .winter{--diep:#4a80c4}.d3 .winter.nacht{--diep:#0b1440}
  .d3 .decor .schaduw,.d3 .decor .licht{display:none}
  .grond{fill:url(#d3-grond)}
  .d3 .heuvel-2{fill:${vlak('ver-2')};stroke:color-mix(in srgb,var(--ver-2) 55%,#fff);stroke-width:4}
  .d3 .heuvel-1{fill:${vlak('ver-1')}}.d3 .dorp{fill:${vlak('dorp')}}
  .d3 .veld-a{fill:${vlak('veld-a')}}.d3 .veld-b{fill:${vlak('veld-b')}}.d3 .veld-c{fill:${vlak('veld-c')}}
  .d3 .voren{stroke-width:6;stroke:rgba(11,20,64,.2)}.voren-licht{fill:none;stroke:rgba(255,255,255,.5);stroke-width:3.5;stroke-linecap:round}
  .d3 .plas{fill:${vlak('plas')}}
  .d3 .golf-a{fill:${vlak('golf-a')};stroke:rgba(255,255,255,.6);stroke-width:4}.d3 .golf-b{fill:${vlak('golf-b')};stroke:rgba(255,255,255,.42);stroke-width:4}.d3 .schuim{fill:${vlak('#ffffff')}}
  .d3 .oever,.d3 .pol{fill:${vlak('oever')}}
  .oever-dik{fill:none;stroke:var(--rand);stroke-width:15;transform:translateY(9px)}.d3 .oever-rand{stroke:rgba(255,255,255,.72);stroke-width:4.5;transform:translateY(6px)}
  .d3 .strand,.d3 .duin-ver{fill:${vlak('zand')}}.d3 .strand-licht{stroke-width:9}
  .d3 .stam{fill:${buis('#8a5a3c')}}.d3 .raam{fill:${bol('raam')}}.d3 .lamp{fill:${buis('#fff3b0')}}.d3 .schuit{fill:${vlak('dorp')}}
  .riet .riet-licht{stroke:rgba(255,255,255,.4);stroke-width:1.6}.riet .pluim-licht{stroke:#f0b98c;stroke-width:3;opacity:.85}.d3 .riet .pluim{stroke:#93532b;stroke-width:11}
  .d3 .rook circle{fill:${bol('#ffffff')}}
  .d3 .springvis{fill:${bol('#ffb35c')}}
  .d3 .decor{background:radial-gradient(120% 70% at 86% 10%,rgba(255,255,255,.4),transparent 60%),linear-gradient(var(--lucht-1),var(--lucht-2) 66%)}
  .d3 .decor::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 10px 26px rgba(11,20,64,.3),inset 0 -8px 18px rgba(11,20,64,.16),inset 0 3px 0 rgba(255,255,255,.35)}
  .d3 .hemellicht{background:radial-gradient(circle at 34% 28%,#fffde0 0 6%,#fff18a 20%,#ffd62e 52%,#ffa51a 84%,#e87f00);box-shadow:inset -8px -10px 18px rgba(190,80,0,.45),0 0 0 14px rgba(255,240,150,.42),0 0 0 32px rgba(255,240,150,.2),0 12px 40px 10px rgba(255,214,60,.5)}
  .d3 .schemer .hemellicht{background:radial-gradient(circle at 34% 28%,#fff0c4 0 6%,#ffc77a 22%,#ff8f3d 54%,#ee5a2a 86%,#b93a24);box-shadow:inset -8px -10px 18px rgba(120,20,40,.42),0 0 0 14px rgba(255,190,130,.4),0 0 0 32px rgba(255,170,130,.2),0 12px 44px 12px rgba(255,130,70,.5)}
  .d3 .maan-gezicht{background:radial-gradient(circle at 28% 34%,#b9ab74 0 6%,#e0d49c 10%,transparent 11%),radial-gradient(circle at 60% 60%,#b9ab74 0 9%,#e3d8a4 14%,transparent 15%),radial-gradient(circle at 66% 24%,#b9ab74 0 4%,#e3d8a4 7%,transparent 8%),radial-gradient(circle at 34% 72%,#b9ab74 0 4%,#e3d8a4 7%,transparent 8%),radial-gradient(circle at 34% 28%,#fffef0,#fff3c0 45%,#d8c68a 82%,#a8935c);box-shadow:inset -10px -10px 20px rgba(40,36,90,.45)}
  .d3 .winter .neerslag i{background:radial-gradient(circle at 34% 28%,#fff 30%,#b9d6f2)}
  .d3 footer{background:linear-gradient(#1577dc,#0a5cb4 38%,#052e66)}
  .d3 .voet-water{fill:#1577dc}.d3 .voet-water.achter{fill:#6cc6fa}
  .d3 .school.geel{fill:${bol('#ffcc00')}}.d3 .school.rood{fill:${bol('#ff8a5c')}}.d3 .wier{fill:${buis('#2fae7a')}}
  .d3 .bel{border-width:1.5px;background:radial-gradient(circle at 32% 28%,#fff 0 12%,rgba(255,255,255,.28) 24%,rgba(255,255,255,.06) 60%,rgba(255,255,255,.4))}
  .d3 .balk{background:radial-gradient(circle at 40% 36%,rgba(255,255,255,.4) 0 1px,rgba(255,255,255,.14) 3px,transparent 3.6px) 0 0/14px 14px,linear-gradient(rgba(255,255,255,.26),transparent 42%,rgba(4,36,90,.28)),linear-gradient(100deg,#0a74da 35%,#1a9bf0)}
  .d3 .balk::after{background:linear-gradient(rgba(4,36,90,.28),rgba(4,36,90,.36)),linear-gradient(100deg,#0a74da 35%,#1a9bf0)}
  .d3 .balk::before{background:linear-gradient(#ffcc00,#e09a00)}
  .d3 .opzet{background:linear-gradient(to right,#fff,#eef5fc 214px,#dbe8f5 220px,var(--inkt) 220px 224px,rgba(11,20,64,.16) 224px,transparent 236px) no-repeat,${LUCHT}}
  @media(max-width:760px){.d3 .opzet{background:${LUCHT}}}`;

  return {
    bollig, bank, werelden, plat, WOLK, boom, spar, huis, molen, toren, riet,
    // Zet de verlopen die meekleuren met seizoen en dagdeel in het landschap zelf.
    klaar(decor){ decor.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" aria-hidden="true"><defs>${wereldDefs}</defs></svg>`); },
    stijl(){ const s = document.createElement('style'); s.textContent = stijl; document.head.appendChild(s); },
  };
})();
if (D3) D3.stijl();
