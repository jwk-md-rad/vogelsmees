// Verzamelkaartjes: het kaartje in de tegels, de grote kaart (tik op de foto), de rangen en het feestje bij een nieuwe soort.
// Laad dit bestand na vogels.js, de lijsten met soorten, families, geluiden en weetjes. En voor decor.js.

// ---- Rangen: hoeveel verschillende soorten heb je gezien? ----
const RANGEN = [[0, 'Ei'], [1, 'Kuiken'], [10, 'Uitvlieger'], [25, 'Spotter'], [50, 'Superspotter'], [75, 'Topspotter'], [100, 'Meesterspotter'], [150, 'Vogelprofessor'], [200, 'Vogellegende']];
function rang(n){
  let i = 0;
  while (i + 1 < RANGEN.length && n >= RANGEN[i + 1][0]) i++;
  const volgende = RANGEN[i + 1] || null;
  return { nr: i, naam: RANGEN[i][1], vanaf: RANGEN[i][0], volgende: volgende && { bij: volgende[0], naam: volgende[1] } };
}

// ---- Foto's: klein waar het klein kan, groot op de grote kaart ----
function fotoMaat(v, maat){ return v.foto.src.replace('/500px-', `/${maat}px-`); }
function miniFoto(v, maat = 250){
  return v.foto ? `<img class="mini" src="${fotoMaat(v, maat)}" data-vol="${v.foto.src}" data-soort="${v.id}" alt="" loading="lazy" decoding="async">` : vogelSVG(v, '').replace('<svg ', '<svg class="mini" ');
}
// Lukt een maat niet, dan de gewone foto. Lukt die ook niet, dan de getekende vogel.
document.addEventListener('error', e => {
  const img = e.target;
  if (!img || img.tagName !== 'IMG' || !(img.dataset.soort || 'ander' in img.dataset)) return;
  const vol = img.dataset.vol;
  if (vol && img.src !== vol){ img.removeAttribute('data-vol'); img.src = vol; return; }
  // De tweede foto (mannetje of vrouwtje) laten we dan gewoon weg.
  if ('ander' in img.dataset){ const vak = img.closest('.ander'); if (vak) vak.remove(); return; }
  const v = ALLE_VOGELS.find(x => x.id === img.dataset.soort); if (!v) return;
  const bak = document.createElement('div'); bak.innerHTML = vogelSVG(v, img.alt);
  bak.firstChild.classList.add('nood'); img.replaceWith(bak.firstChild);
}, true);

// ---- Vogel van de dag: elke dag een andere uit de Top 100 ----
function vogelVanDeDag(){
  const n = new Date(), dag = Math.floor(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 864e5);
  // Alleen vogels die er in deze maand ook echt zijn.
  const hier = v => WINTERGAST.includes(v.id) ? [9, 10, 11, 0, 1, 2].includes(n.getMonth()) : !ZOMERGAST[v.id] || ZOMERGAST[v.id].includes(n.getMonth());
  let i = (dag * 37) % VOGELS.length;
  while (!hier(VOGELS[i])) i = (i + 11) % VOGELS.length;
  return VOGELS[i];
}
function dagLint(v){ return v === vogelVanDeDag() ? '<span class="lint">Vogel van de dag</span>' : ''; }

// ---- Eén kaartje ----
function vogelKaartje(v, gezien, opties = {}){
  const zag = gezien.has(v.id), tekst = opties.tekst || v.weetje;
  const label = opties.label || zeldzaamLabel(v);
  return `<article class="sticker groep-${v.groep}${v.niveau ? ' zeldzaam niveau-' + v.niveau : ''}${zag ? ' gezien' : ''}" id="v-${v.id}">
    ${zag ? '<span class="stempel">GEZIEN</span>' : ''}
    <button type="button" class="open-kaart" data-open="${v.id}" aria-label="Bekijk de grote kaart van de ${esc(v.naam.toLowerCase())}">${plaatje(v)}</button>
    <div class="sticker-tekst">
      ${dagLint(v)}${label}
      <div class="kop-rij"><h3>${v.naam}</h3><span class="groep-stip">${icoon(v.groep)}${GROEPEN[v.groep]}</span></div>
      <p class="kort">${tekst}</p>
      ${tekst.length > 135 ? `<button type="button" class="lees-meer" data-open="${v.id}">Lees verder</button>` : ''}
      <span class="waar">${icoon('kaart')}<span>${v.waar}</span></span>
      ${v.wanneer ? `<span class="waar">${icoon('kalender')}<span>${v.wanneer}</span></span>` : ''}
      ${metGeluid(v, zagKnop(v, zag))}
    </div>
  </article>`;
}
function zagKnop(v, zag){ return `<a class="knop klein" href="mijn-vogels.html?vogel=${v.id}">${zag ? 'Nog een keer gezien' : 'Ik zag hem!'}</a>`; }

// ---- Tegels in stukjes tekenen: eerst 24, de rest als je naar beneden scrolt ----
let kaartReeks = [];
function tekenTegels(el, lijst, maak, leeg){
  if (el.kijker) el.kijker.disconnect();
  kaartReeks = lijst;
  if (!lijst.length){ el.innerHTML = `<p class="leeg">${leeg || 'Geen vogels gevonden.'}</p>`; return; }
  const STAP = 24;
  let klaar = 0;
  el.innerHTML = '';
  function meer(){
    const stuk = lijst.slice(klaar, klaar + STAP);
    if (el.rand) el.rand.remove();
    el.insertAdjacentHTML('beforeend', stuk.map(maak).join(''));
    klaar += stuk.length;
    laatKomen(el);
    if (klaar >= lijst.length) return;
    el.rand = document.createElement('div'); el.rand.className = 'tegel-rand';
    el.appendChild(el.rand); el.kijker.observe(el.rand);
  }
  if (!window.IntersectionObserver){ el.innerHTML = lijst.map(maak).join(''); return; }
  el.kijker = new IntersectionObserver(l => { if (l.some(x => x.isIntersecting)){ el.kijker.disconnect(); meer(); } }, { rootMargin: '900px' });
  meer();
}

// Kaartjes ploppen op hun plek als ze in beeld komen.
const komKijker = window.IntersectionObserver && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)
  ? new IntersectionObserver(l => {
      let i = 0;
      l.forEach(x => { if (!x.isIntersecting) return; x.target.style.animationDelay = (i++ * 45) + 'ms'; x.target.classList.remove('wacht'); x.target.classList.add('kom'); komKijker.unobserve(x.target); });
    }, { rootMargin: '0px 0px -30px' }) : null;
function laatKomen(el){
  if (!komKijker) return;
  el.querySelectorAll('.sticker:not(.kom):not(.wacht)').forEach(s => { s.classList.add('wacht'); komKijker.observe(s); });
}

// ---- Kantelen en glimmen met de muis ----
(function () {
  if (!window.matchMedia || !matchMedia('(hover: hover)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let nu = null, wacht = false;
  document.addEventListener('pointermove', e => {
    const s = e.target.closest ? e.target.closest('.sticker, .grote-foto') : null;
    if (nu && nu !== s){ nu.classList.remove('kantelt'); nu = null; }
    if (!s || wacht) return;
    wacht = true;
    requestAnimationFrame(() => {
      wacht = false; nu = s;
      const r = s.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      s.style.setProperty('--ry', ((x - .5) * 9).toFixed(2) + 'deg'); s.style.setProperty('--rx', ((.5 - y) * 7).toFixed(2) + 'deg');
      s.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); s.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      s.classList.add('kantelt');
    });
  }, { passive: true });
})();

// ---- De grote kaart ----
function datumLang(d){ return new Date(d + 'T12:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }); }
// "Zo herken je hem": uiterlijk, jonge vogel en de vogels waar hij op lijkt (js/uiterlijk.js).
function herkenBlok(v){
  if (typeof UITERLIJK === 'undefined') return '';
  const op = lijktOp(v), delen = [UITERLIJK[v.id], JONG[v.id]].filter(Boolean);
  const mv = v.paar && v.paar.verschil ? `<p><strong>Mannetje of vrouwtje?</strong> ${esc(v.paar.verschil)}</p>` : '';
  if (!op.length && !delen.length && !mv) return '';
  return `<div class="gk-herken"><b>Zo herken je hem</b>${delen.map(t => `<p>${esc(t)}</p>`).join('')}${mv}${op.length ? `<ul>${op.map(([a, t]) => `<li><button type="button" data-open="${a.id}">Lijkt op: ${esc(a.naam.toLowerCase())}</button> ${esc(t)}</li>`).join('')}</ul>` : ''}</div>`;
}
function groteFoto(v, foto, soort, wie){
  return `<img src="${foto.src.replace('/500px-', '/960px-')}" data-vol="${foto.src}" ${soort} alt="${esc(v.naam)}${wie}" style="background-image:url('${foto.src.replace(/'/g, '%27')}')">`;
}
const groteKaart = (function () {
  let el = null, plek = 0, reeks = [];
  function maak(){
    el = document.createElement('dialog'); el.className = 'grote-kaart'; el.tabIndex = -1; el.setAttribute('aria-label', 'Vogelkaart');
    document.body.appendChild(el);
    el.addEventListener('click', e => {
      if (e.target === el || e.target.closest('.sluit')) el.close();
      const stap = e.target.closest('[data-stap]'); if (stap) blader(+stap.dataset.stap);
    });
    el.addEventListener('keydown', e => { if (e.key === 'ArrowRight') blader(1); if (e.key === 'ArrowLeft') blader(-1); });
    el.addEventListener('close', () => { if (typeof stopGeluid === 'function') stopGeluid(); document.documentElement.classList.remove('vast'); });
    // Vegen op de telefoon.
    let x0 = null, y0 = 0;
    el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) blader(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
  function blader(n){
    if (reeks.length < 2) return;
    if (typeof stopGeluid === 'function') stopGeluid();
    plek = (plek + n + reeks.length) % reeks.length; teken(n);
  }
  function teken(kant){
    const v = reeks[plek], keren = leesWaarnemingen().filter(w => w.vogel === v.id).sort((a, b) => b.datum.localeCompare(a.datum));
    const f = typeof familieVan === 'function' ? familieVan(v) : null;
    const weetje = typeof GEKKE_WEETJES !== 'undefined' ? GEKKE_WEETJES[v.id] : '';
    const g = typeof geluidKnop === 'function' ? geluidKnop(v) : '';
    el.innerHTML = `<div class="gk groep-${v.groep}${v.niveau ? ' zeldzaam niveau-' + v.niveau : ''} ${kant > 0 ? 'van-rechts' : kant < 0 ? 'van-links' : ''}">
      ${v.paar ? `<div class="grote-fotos"><div class="grote-foto">${groteFoto(v, v.foto, `data-soort="${v.id}"`, ', ' + v.paar.hoofd)}<span class="sekse">${v.paar.hoofd}</span></div><div class="grote-foto ander">${groteFoto(v, v.paar.foto, 'data-ander', ', ' + v.paar.ander)}<span class="sekse">${v.paar.ander}</span></div></div>`
        : `<div class="grote-foto">${v.foto ? groteFoto(v, v.foto, `data-soort="${v.id}"`, '') : vogelSVG(v)}</div>`}
      <div class="gk-tekst">
        ${dagLint(v)}${zeldzaamLabel(v)}
        <h2>${v.naam}</h2><i class="latijn">${esc(v.latijn || '')}</i>
        <div class="gk-tags"><span class="tag">${icoon(v.groep)} ${GROEPEN[v.groep]}</span>${f ? `<a class="tag" href="soorten.html?familie=${f.latijn}">Familie: ${esc(f.naam)}</a>` : ''}</div>
        <p>${v.weetje}</p>
        ${herkenBlok(v)}
        ${weetje ? `<div class="gk-weetje"><b>Wist je dat?</b> ${esc(weetje)}</div>` : ''}
        <p class="waar">${icoon('kaart')}<span><b>Waar:</b> ${v.waar}</span></p>
        ${v.wanneer ? `<p class="waar">${icoon('kalender')}<span><b>Wanneer:</b> ${v.wanneer}</span></p>` : ''}
        ${keren.length ? `<div class="gk-gezien"><span class="stempel">GEZIEN</span><b>Jij zag hem ${keren.length === 1 ? 'één keer' : keren.length + ' keer'}</b><ul>${keren.slice(0, 4).map(w => `<li>${esc(w.plek)}, ${datumLang(w.datum)}${w.aantal > 1 ? ` (${w.aantal} stuks)` : ''}${w.notitie ? `: ${esc(w.notitie)}` : ''}</li>`).join('')}${keren.length > 4 ? `<li>en nog ${keren.length - 4} keer</li>` : ''}</ul></div>` : ''}
        <div class="knoppen"><a class="knop" href="mijn-vogels.html?vogel=${v.id}">${keren.length ? 'Nog een keer gezien' : 'Ik zag hem!'}</a>${g}</div>
      </div></div>
      <button type="button" class="rond sluit" aria-label="Sluiten">${icoon('kruis')}</button>
      ${reeks.length > 1 ? `<div class="gk-blader"><button type="button" data-stap="-1">${icoon('links')} Vorige</button><button type="button" data-stap="1">Volgende ${icoon('rechts')}</button></div>` : ''}`;
    el.scrollTop = 0;
    if (el.open) el.focus();
  }
  return function open(id, lijst, knop){
    const v = ALLE_VOGELS.find(x => x.id === id); if (!v) return;
    if (!el) maak();
    reeks = lijst && lijst.indexOf(v) >= 0 ? lijst : [v]; plek = reeks.indexOf(v);
    function toon(){
      teken(0); document.documentElement.classList.add('vast');
      if (!el.open) el.showModal();
      el.focus();
    }
    // De foto groeit van het kaartje naar de grote kaart (alleen in browsers die dat kunnen).
    const vak = knop && knop.closest('.sticker, .vandaag'), klein = vak && vak.querySelector('.plaatje img');
    if (el.open || !klein || !klein.naturalWidth || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return toon();
    const wortel = document.documentElement; let groot = null;
    klein.style.viewTransitionName = 'kaartfoto'; wortel.classList.add('van-kaartje');
    const t = document.startViewTransition(() => {
      klein.style.viewTransitionName = ''; toon();
      groot = el.querySelector('.grote-foto'); groot.style.viewTransitionName = 'kaartfoto';
    });
    const klaar = () => { klein.style.viewTransitionName = ''; if (groot) groot.style.viewTransitionName = ''; wortel.classList.remove('van-kaartje'); };
    t.finished.then(klaar, klaar);
  };
})();
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]'); if (!b) return;
  // Staat de vogel in een eigen lijst (data-reeks)? Dan blader je door die lijst.
  const bak = b.closest('[data-reeks]');
  const reeks = bak ? [...new Set([...bak.querySelectorAll('[data-open]')].map(x => x.dataset.open))].map(id => ALLE_VOGELS.find(v => v.id === id)).filter(Boolean) : kaartReeks;
  e.preventDefault(); groteKaart(b.dataset.open, reeks, b);
});

// ---- Feest: het ei komt uit! ----
function confetti(goud){
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const doek = document.createElement('canvas'); doek.className = 'confetti';
  const b = doek.width = innerWidth, h = doek.height = innerHeight, c = doek.getContext('2d');
  (document.querySelector('dialog[open]') || document.body).appendChild(doek);
  const kleuren = goud ? ['#ffcc00', '#fff3a0', '#ffab00', '#ffffff', '#ffe066', '#c98b00'] : ['#ffcc00', '#0a74da', '#e0263a', '#7ed957', '#ff9a3c', '#ffffff'];
  const stukjes = Array.from({ length: goud ? 240 : 130 }, (_, i) => ({ x: b / 2, y: h * .45, vx: (Math.random() - .5) * Math.min(b, 900) / 32, vy: -Math.random() * 17 - 4, r: 5 + Math.random() * 7, d: Math.random() * 6, s: (Math.random() - .5) * .3, k: kleuren[i % 6], veer: i % 3 === 0 }));
  const begin = performance.now(); let vorige = begin;
  requestAnimationFrame(function stap(t){
    const f = Math.min(3, (t - vorige) / 16.7); vorige = t;
    c.clearRect(0, 0, b, h); c.globalAlpha = Math.max(0, Math.min(1, (3200 - (t - begin)) / 700));
    stukjes.forEach(p => {
      p.vy += .42 * f; p.vx *= .985; if (p.vy > 5) p.vy = 5; p.x += p.vx * f; p.y += p.vy * f; p.d += p.s * f;
      c.save(); c.translate(p.x, p.y); c.rotate(p.d); c.fillStyle = p.k; c.strokeStyle = '#1a1b2e'; c.lineWidth = 1.5; c.beginPath();
      if (p.veer){ c.ellipse(0, 0, p.r * 1.7, p.r * .55, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-p.r * 2.2, 0); c.lineTo(p.r * 1.3, 0); c.stroke(); }
      else { c.rect(-p.r / 2, -p.r / 2, p.r, p.r * .7); c.fill(); }
      c.restore();
    });
    if (t - begin < 3200) requestAnimationFrame(stap); else doek.remove();
  });
}
function feest(v, nummer, oudeRang, nieuweRang, extra = ''){
  const d = document.createElement('dialog'); d.className = 'feest' + (v.niveau ? ' feest-zeldzaam niveau-' + v.niveau : ''); d.setAttribute('aria-label', 'Nieuwe soort!');
  const omhoog = nieuweRang.nr > oudeRang.nr;
  d.innerHTML = `<div class="feest-stralen" aria-hidden="true"></div>
    <div class="uitkomen" aria-hidden="true"><div class="feest-foto">${miniFoto(v, 500).replace('loading="lazy"', '')}</div>
      <svg class="schaal boven" viewBox="0 0 160 210"><path d="M80 5C36 5 8 78 8 122L30 106 52 126 74 104 96 126 118 104 138 124 152 118C150 74 122 5 80 5z"/><path class="vlek" d="M54 56q8-8 14 0t-6 12q-10-2-8-12zM96 38q8-4 10 4t-8 6zM104 80q9-3 10 5t-10 6z"/></svg>
      <svg class="schaal onder" viewBox="0 0 160 210"><path d="M8 122L30 106 52 126 74 104 96 126 118 104 138 124 152 118C154 172 122 205 80 205S6 172 8 122z"/><path class="vlek" d="M40 150q8-8 14 0t-6 12q-10-2-8-12zM104 160q10-6 14 3t-10 9z"/></svg></div>
    <div class="feest-tekst">${v.niveau ? `<div class="feest-ruiten" aria-hidden="true">${'<i>◆</i>'.repeat(v.niveau)}</div><h2>${NIVEAUS[v.niveau]}!</h2>` : '<h2>Nieuwe soort!</h2>'}<p class="feest-naam">${v.naam}</p>
      <p>${nummer === 1 ? 'Je allereerste vogel. Goed begin!' : `Dat is al soort nummer <b>${nummer}</b>.`}</p>
      ${omhoog ? `<p class="feest-rang">Nieuwe rang: <b>${nieuweRang.naam}</b></p>` : nieuweRang.volgende ? `<p>Nog ${nieuweRang.volgende.bij - nummer} en je bent <b>${nieuweRang.volgende.naam}</b>.</p>` : ''}
      ${extra}<button type="button" class="knop">Yes!</button></div>`;
  document.body.appendChild(d);
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.knop')) d.close(); });
  d.addEventListener('close', () => d.remove());
  d.showModal();
  setTimeout(() => { if (d.open) confetti(v.niveau); }, 1150);
}
function briefje(tekst, tijd = 4200){
  document.querySelectorAll('.briefje').forEach(b => b.remove());
  const b = document.createElement('div'); b.className = 'briefje'; b.setAttribute('role', 'status'); b.innerHTML = tekst;
  document.body.appendChild(b); setTimeout(() => b.remove(), tijd);
}
