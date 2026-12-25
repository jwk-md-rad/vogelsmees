// Het levende landschap achter het welkomstblok, plus de bovenbalk en de onderrand.
// Het landschap verandert mee met het echte seizoen en het moment van de dag:
// sneeuw in de winter, bloesem in de lente, vallende blaadjes in de herfst, sterren als het donker is.
// Safari 16: alles in functies, nooit functies in een los blok { }.

const icoon = (naam, extra = '') => `<svg class="ico ${extra}" aria-hidden="true"><use href="img/iconen.svg?v=31#${naam}"/></svg>`;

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
const WOLK = '<path d="M26 54a20 20 0 0 1 4-39 28 28 0 0 1 51-4 22 22 0 0 1 33 14 15 15 0 0 1-2 29z"/>';
const GANS = '<g class="gans"><path class="vlerk" d="M-15-5C-9-7-4-5 0 0 4-5 9-7 15-5" /></g>';

function decorTekening(){
  const v = [[0, 0], [26, 13], [52, 26], [78, 39], [28, -12], [56, -24], [84, -36]];
  const riet = (x, h, kant) => `<g class="riet" style="animation-delay:${-(x % 7) * .4}s"><path d="M${x} 240C${x} ${240 - h * .6} ${x + kant * 2} ${240 - h * .8} ${x + kant * 5} ${240 - h}"/><path class="pluim" d="M${x + kant * 4} ${240 - h + 18}L${x + kant * 6} ${240 - h - 8}"/></g>`;
  const boom = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="stam" d="M-4 0V-22H4V0z"/><circle class="kruin" cx="0" cy="-42" r="26"/><path class="kruin-sneeuw" d="M-24-50a26 26 0 0 1 48 0c-7-6-13 4-22-1-9 6-17-4-26 1z"/></g>`;
  const spar = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="stam" d="M-4 0V-14H4V0z"/><path class="naald" d="M0-86 22-46H12L30-12H-30L-12-46H-22z"/><path class="kruin-sneeuw" d="M0-86 14-60C7-64 3-55-3-60-7-54-10-62-14-60z"/></g>`;
  return `
  <div class="sterren"></div><div class="hemellicht"></div>
  <svg class="wolk w1" viewBox="0 0 130 60">${WOLK}</svg><svg class="wolk w2" viewBox="0 0 130 60">${WOLK}</svg><svg class="wolk w3" viewBox="0 0 130 60">${WOLK}</svg>
  <svg class="ganzen" viewBox="-25 -50 130 100">${v.map(([x, y], i) => `<g transform="translate(${x} ${y})"><g style="animation-delay:${-i * .13}s" class="klap">${GANS}</g></g>`).join('')}</svg>
  <svg class="laag ver" viewBox="0 0 1200 240"><path class="heuvel-1" d="M0 120C120 70 230 96 330 104 460 112 560 60 690 84 800 104 900 60 1010 74 1100 84 1160 100 1200 92V240H0z"/>
    <g class="toren"><path class="straal" d="M772 32 540-26V46z"/><path d="M758 92 764 36H780L786 92z" fill="#fff"/><path d="M762 56 763.500 44H780.500L782 56zM759 82 760.500 69H783.500L785 82z" fill="#e0263a"/><path d="M762 36V24H782V36z" fill="#ffcc00"/><path d="M759 25 772 13 785 25z" fill="#e0263a"/></g>
    <path class="heuvel-2" d="M0 142C140 108 260 134 390 126 520 118 610 142 760 128 900 112 1040 130 1200 116V240H0z"/>
    ${spar(150, 132, .62)}${spar(190, 134, .8)}${spar(234, 134, .56)}${boom(610, 138, .62)}${boom(650, 138, .8)}${boom(1010, 128, .9)}${spar(1056, 128, .9)}${boom(1100, 126, .7)}
    <g transform="translate(440 128)" class="molen"><path d="M-20 0-13-52H13L20 0z" fill="#9b5a3c"/><path d="M-16-48C-14-64 14-64 16-48z" fill="#3c4a63"/><path d="M-6 0V-16H6V0z" fill="#fff"/><path d="M-5-26H5V-36H-5z" fill="#ffe680"/><g transform="translate(0 -56)"><g class="wieken"><path d="M0 0V-46M0 0V46M0 0H-46M0 0H46" stroke="#1a1b2e" stroke-width="3.500"/><path d="M1-10H12V-46H1zM-1 10H-12V46H-1zM10 1V12H46V1zM-10-1V-12H-46V-1z" fill="#fff" stroke="#1a1b2e" stroke-width="2"/></g><circle r="4.500" fill="#1a1b2e"/></g></g>
  </svg>
  <svg class="laag water" viewBox="0 0 1200 240"><path class="plas" d="M-60 158H1260V240H-60z"/>
    <path class="golf-a" d="${golfje(-60, 1260, 158, 60, 7)}V240H-60z"/><path class="golf-b" d="${golfje(-60, 1260, 184, 88, 7)}V240H-60z"/>
    <g class="eend-vaart"><g class="eend"><path d="M0 0C4 14 40 16 50-2 42 2 34-2 30-6 26-10 26-14 25-18A10 10 0 0 0 5-18C5-12 0-8 0 0z" fill="#8b6b4a" stroke="#1a1b2e" stroke-width="3" stroke-linejoin="round" transform="translate(0 -4)"/><path d="M6-16A10 10 0 0 1 25-22C27-14 24-12 24-10 18-7 10-8 6-16z" fill="#1f8a55" transform="translate(0 -4)"/><path d="M7-25-5-22 6-18z" fill="#ffcc00" stroke="#1a1b2e" stroke-width="2.500" stroke-linejoin="round"/><circle cx="12" cy="-26" r="2" fill="#fff"/></g>
      <g class="eend" style="animation-delay:-.7s" transform="translate(74 4) scale(.5)"><path d="M0-4C4 10 40 12 50-6 42-2 34-6 30-10 26-14 26-18 25-22A10 10 0 0 0 5-22C5-16 0-12 0-4z" fill="#ffd95a" stroke="#1a1b2e" stroke-width="5" stroke-linejoin="round"/><path d="M6-26-6-22 6-18z" fill="#ff9f1c"/><circle cx="13" cy="-24" r="2.500"/></g>
      <g class="eend" style="animation-delay:-1.300s" transform="translate(112 6) scale(.5)"><path d="M0-4C4 10 40 12 50-6 42-2 34-6 30-10 26-14 26-18 25-22A10 10 0 0 0 5-22C5-16 0-12 0-4z" fill="#ffd95a" stroke="#1a1b2e" stroke-width="5" stroke-linejoin="round"/><path d="M6-26-6-22 6-18z" fill="#ff9f1c"/><circle cx="13" cy="-24" r="2.500"/></g></g>
  </svg>
  <svg class="laag voor" viewBox="0 0 1200 240">
    ${[[40, 84, 1], [58, 104, 1], [80, 78, -1], [104, 92, 1], [372, 62, 1], [392, 76, -1], [676, 74, 1], [700, 92, -1], [720, 66, 1], [830, 78, 1], [852, 60, -1], [1130, 94, 1], [1152, 76, -1], [1176, 98, 1]].map(r => riet(...r)).join('')}
    <path class="oever" d="M0 214C90 196 180 206 290 214 430 224 560 204 700 210 850 216 980 196 1200 208V240H0z"/><path class="oever-rand" d="M0 214C90 196 180 206 290 214 430 224 560 204 700 210 850 216 980 196 1200 208"/>
  </svg>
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
  const n = seizoen === 'winter' ? 30 : 13;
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
}

(function () {
  const rustig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nu = new Date();

  document.querySelectorAll('.welkom').forEach(blok => {
    const d = document.createElement('div');
    d.className = 'decor'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = decorTekening();
    blok.insertBefore(d, blok.firstChild);
    // Zeldzame vogels: altijd een geheimzinnige nacht.
    zetSeizoen(blok, nu.getMonth(), blok.dataset.dagdeel || dagdeel(nu));
    // Uit beeld? Dan staat alles stil, dat scheelt batterij.
    if (window.IntersectionObserver) new IntersectionObserver(l => blok.classList.toggle('stil', !l[l.length - 1].isIntersecting)).observe(blok);
    // De lagen schuiven een beetje mee met de muis.
    if (!rustig && window.matchMedia && matchMedia('(hover: hover)').matches){
      let wacht = false;
      blok.addEventListener('pointermove', e => {
        if (wacht) return; wacht = true;
        requestAnimationFrame(() => { wacht = false; const r = blok.getBoundingClientRect(); blok.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3)); });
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

  // ---- Onderrand: golven met een fuut die voorbij zwemt ----
  const voet = document.querySelector('footer');
  if (voet) voet.insertAdjacentHTML('afterbegin', `<div class="voet-golf" aria-hidden="true">
    <svg class="voet-fuut" viewBox="-4 -46 78 58"><path d="M2-2C6 12 56 14 70-6 60-4 52-10 40-10 32-10 28-14 26-20L25-32A9 9 0 0 0 9-34C10-26 12-24 12-18 10-12 2-10 2-2z" fill="#8a5a3c" stroke="#1a1b2e" stroke-width="3" stroke-linejoin="round"/><path d="M12-18C10-12 4-9 4-3 16 2 30-4 26-20z" fill="#fff"/><path d="M9-34-3-29 10-26z" fill="#ff8a8a" stroke="#1a1b2e" stroke-width="2" stroke-linejoin="round"/><path d="M12-38 22-46 25-34z" fill="#1a1b2e"/><path d="M14-24C20-20 26-22 27-30L22-28z" fill="#d9722e"/><circle cx="16" cy="-32" r="2.200" fill="#e0263a"/></svg>
    <svg class="voet-water" viewBox="0 0 1440 34" preserveAspectRatio="none"><path d="${golfje(-120, 1560, 16, 120, 14)}V34H-120z"/></svg></div>`);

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
