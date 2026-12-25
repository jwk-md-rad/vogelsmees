// Leven op elke pagina: vogeltjes op de draad en op de blokken, de uil in het menu, titels met losse letters en veertjes bij een tik.
// Laad dit bestand na decor.js (daar staat vogeltje()). Alles hier is versiering: zonder dit bestand werkt de site ook.
// Safari 16: alles in functies, nooit functies in een los blok { }.
(function () {
  const rustig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Een vogeltje dat wegvliegt als je dichtbij komt, en later terugkomt ----
  const zitters = [];
  function zitter(ouder, soort, stijl){
    const el = document.createElement('span');
    el.className = 'zitter'; el.setAttribute('aria-hidden', 'true'); el.style.cssText = stijl;
    el.innerHTML = `<span class="hipt" style="animation-delay:-${(zitters.length * 1.7) % 6}s">${vogeltje(soort)}</span>`;
    ouder.appendChild(el); zitters.push(el);
    el.addEventListener('click', e => { e.preventDefault(); weg(el, -1); });
    return el;
  }
  function weg(el, kant){
    if (el.weg || rustig || !el.animate) return;
    el.weg = true; el.classList.add('vliegt');
    const ver = 260 + Math.random() * 260;
    const vlucht = el.animate([
      { transform: 'translate(0,0) scaleX(' + kant + ')' },
      { transform: `translate(${kant * ver * .35}px,-46px) scaleX(${kant}) rotate(-14deg)`, offset: .35 },
      { transform: `translate(${kant * ver}px,-260px) scaleX(${kant}) rotate(-20deg)`, opacity: 1, offset: .9 },
      { transform: `translate(${kant * ver * 1.1}px,-300px) scaleX(${kant})`, opacity: 0 }], { duration: 1100, easing: 'ease-in', fill: 'forwards' });
    setTimeout(() => {
      const terug = land(el); vlucht.cancel();
      terug.onfinish = () => { el.weg = false; el.classList.remove('vliegt'); };
    }, 4200 + Math.random() * 3500);
  }
  function land(el, wacht = 0){
    el.classList.add('vliegt');
    return el.animate([
      { transform: 'translate(-300px,-240px) rotate(16deg)', opacity: 0 },
      { transform: 'translate(-240px,-190px) rotate(16deg)', opacity: 1, offset: .12 },
      { transform: 'translate(-26px,-34px) rotate(-8deg)', offset: .78 },
      { transform: 'translate(0,0)' }], { duration: 1300, delay: wacht, easing: 'cubic-bezier(.3,.5,.4,1)', fill: 'backwards' });
  }

  // De draad in de bovenbalk. In december hangen er lampjes aan.
  const balk = document.querySelector('.balk');
  if (balk && typeof vogeltje === 'function'){
    const draad = document.createElement('div'); draad.className = 'draad'; draad.setAttribute('aria-hidden', 'true');
    const nu = new Date(), feestdagen = (nu.getMonth() === 11 && nu.getDate() >= 6) || (nu.getMonth() === 0 && nu.getDate() <= 6);
    const zak = x => 4 * 15 * (x / 100) * (1 - x / 100); // zo ver hangt de draad door
    draad.innerHTML = `<svg class="draad-lijn" viewBox="0 0 100 30" preserveAspectRatio="none"><path d="M0 0Q50 30 100 0" vector-effect="non-scaling-stroke"/></svg>` +
      (feestdagen ? Array.from({ length: 13 }, (_, i) => { const x = 4 + i * 7.65; return `<i class="lampje" style="left:${x}%;top:${zak(x).toFixed(1)}px;--k:${['#ffcc00', '#ff5c5c', '#7dffa0', '#ffffff'][i % 4]};animation-delay:-${(i % 4) * .5}s"></i>`; }).join('') : '');
    balk.insertBefore(draad, balk.querySelector('.stand'));
    let eerste = true;
    try { eerste = !sessionStorage.getItem('vogelspot-geland'); sessionStorage.setItem('vogelspot-geland', '1'); } catch {}
    [['roodborst', 14], ['pimpelmees', 23], ['huismus', 31], ['ijsvogel', 50], ['goudvink', 66], ['putter', 74], ['merel', 88]].forEach(([s, x], i) => {
      const el = zitter(draad, s, `left:${x}%;top:${zak(x).toFixed(1)}px`);
      if (eerste && !rustig && el.animate) land(el, 250 + i * 170).onfinish = () => el.classList.remove('vliegt');
    });
  }
  // Op sommige blokken zit er ook één.
  const SOORTEN = ['roodborst', 'huismus', 'ijsvogel', 'goudvink', 'pimpelmees', 'putter'];
  if (typeof vogeltje === 'function') document.querySelectorAll('main .blok:not(.fouten):not(.erbij):not(.kaart-blok)').forEach((b, i) => {
    if (i % 2 === 1) return;
    zitter(b, SOORTEN[(i / 2 + location.pathname.length) % SOORTEN.length], `right:${46 + i * 23 % 90}px;top:-1px`).classList.add('op-blok');
  });

  // ---- De uil in het menu kijkt je na ----
  const menu = document.querySelector('.menu');
  let uil = null, ogen = [];
  if (menu){
    uil = document.createElement('button');
    uil.type = 'button'; uil.className = 'uil'; uil.setAttribute('aria-label', 'Zeg oehoe tegen de uil');
    uil.innerHTML = (typeof bolMaken === 'function' ? bolMaken : h => h)(`<span class="uil-roep" aria-hidden="true">Oehoe!</span><svg viewBox="0 0 200 176" aria-hidden="true"><g stroke="${INKT}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-20 150C40 136 110 146 204 132L206 146C120 160 50 154-20 170z" fill="#8a5a3c"/><path d="M150 138C164 126 170 112 186 106M170 122 160 108" fill="none" stroke-width="6"/><path d="M186 106c10-10 18-6 20 0-6 8-14 8-20 0zM160 108c-12-4-14-14-10-18 10 0 14 8 10 18z" fill="#7ccf63" stroke-width="3"/>
      <g class="uil-lijf"><path d="M42 40C40 26 38 18 34 8 48 10 58 16 66 22 82 16 98 16 114 22 122 16 132 10 146 8 142 18 140 26 138 40 148 62 150 96 138 122 128 142 110 150 90 150S52 142 42 122C30 96 32 62 42 40z" fill="#c98d5a"/>
      <path d="M62 92C62 78 118 78 118 92 122 122 112 142 90 142S58 122 62 92z" fill="#ffe9c9" stroke="none"/><path d="M76 98l6 6 6-6M92 98l6 6 6-6M68 112l6 6 6-6M84 112l6 6 6-6M100 112l6 6 6-6M76 126l6 6 6-6M92 126l6 6 6-6" fill="none" stroke="#b5733f" stroke-width="3.500"/>
      <path d="M40 74C28 96 32 122 50 132 56 112 54 88 40 74zM140 74C152 96 148 122 130 132 124 112 126 88 140 74z" fill="#9b6236"/>
      <g class="uil-ogen"><circle cx="66" cy="58" r="24" fill="#fff6e6"/><circle cx="114" cy="58" r="24" fill="#fff6e6"/><g class="pupil"><circle cx="66" cy="58" r="13" fill="#ffb300" stroke-width="3"/><circle cx="66" cy="58" r="6.500" fill="${INKT}" stroke="none"/><circle cx="69" cy="55" r="2.500" fill="#fff" stroke="none"/></g><g class="pupil"><circle cx="114" cy="58" r="13" fill="#ffb300" stroke-width="3"/><circle cx="114" cy="58" r="6.500" fill="${INKT}" stroke="none"/><circle cx="117" cy="55" r="2.500" fill="#fff" stroke="none"/></g></g>
      <g class="uil-dicht" fill="#c98d5a"><circle cx="66" cy="58" r="24"/><circle cx="114" cy="58" r="24"/><path d="M52 62q14 12 28 0M100 62q14 12 28 0" fill="none"/></g>
      <path d="M90 64 81 76 90 90 99 76z" fill="#ffb300" stroke-width="3.500"/><path d="M70 150v-8M80 152v-8M102 152v-8M112 150v-8" stroke="#ffb300" stroke-width="7"/></g></g></svg>`);
    menu.appendChild(uil);
    ogen = [].slice.call(uil.querySelectorAll('.pupil'));
    uil.addEventListener('click', () => { uil.classList.remove('roept'); void uil.offsetWidth; uil.classList.add('roept'); });
  }

  // Eén luisteraar voor de muis: vogeltjes schrikken, de uil kijkt mee.
  if (!rustig && window.matchMedia && matchMedia('(hover: hover)').matches){
    let wacht = false;
    document.addEventListener('pointermove', e => {
      if (wacht) return; wacht = true;
      requestAnimationFrame(() => {
        wacht = false;
        zitters.forEach(z => {
          if (z.weg) return;
          const r = z.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !r.width) return;
          const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          if (dx * dx + dy * dy < 1500) weg(z, dx > 0 ? -1 : 1);
        });
        if (ogen.length){
          const r = uil.getBoundingClientRect(); if (!r.width) return;
          const dx = e.clientX - (r.left + r.width * .45), dy = e.clientY - (r.top + r.height * .33), l = Math.max(60, Math.hypot(dx, dy));
          ogen.forEach(o => { o.style.transform = `translate(${(dx / l * 9).toFixed(1)}px,${(dy / l * 9).toFixed(1)}px)`; });
        }
      });
    }, { passive: true });
  }

  // ---- Titels: elke letter ploft op zijn plek ----
  function letters(h){
    const tekst = h.textContent.trim(); if (!tekst) return;
    let n = 0;
    function splits(knoop){
      [].slice.call(knoop.childNodes).forEach(k => {
        if (k.nodeType === 1) return splits(k);
        if (k.nodeType !== 3) return;
        const stuk = document.createDocumentFragment();
        k.textContent.split(/(\s+)/).forEach(w => {
          if (!w.trim()){ if (w) stuk.appendChild(document.createTextNode(' ')); return; }
          const woord = document.createElement('span'); woord.className = 'woord';
          w.split('').forEach(l => { const s = document.createElement('span'); s.className = 'letter'; s.dataset.l = l; s.textContent = l; s.style.animationDelay = (n++ * 32) + 'ms'; woord.appendChild(s); });
          stuk.appendChild(woord);
        });
        knoop.replaceChild(stuk, k);
      });
    }
    splits(h);
    const stil = document.createElement('span'); stil.setAttribute('aria-hidden', 'true');
    while (h.firstChild) stil.appendChild(h.firstChild);
    const lees = document.createElement('span'); lees.className = 'verborgen'; lees.textContent = tekst;
    h.appendChild(lees); h.appendChild(stil); h.classList.add('letters');
  }
  document.querySelectorAll('.welkom h1').forEach(h => {
    letters(h);
    // Bij Seizoenstips verandert de titel als je een maand kiest.
    if (h.id && window.MutationObserver) new MutationObserver(() => { if (!h.querySelector('.letter')) letters(h); }).observe(h, { childList: true });
  });

  // ---- Blokken komen omhoog als je ernaartoe scrolt ----
  if (!rustig && window.IntersectionObserver){
    const kijker = new IntersectionObserver(l => l.forEach(x => {
      if (!x.isIntersecting) return;
      x.target.classList.remove('straks'); x.target.classList.add('erin'); kijker.unobserve(x.target);
    }), { rootMargin: '0px 0px -40px' });
    document.querySelectorAll('main .blok, main > h2').forEach(b => { if (b.getBoundingClientRect().top > innerHeight){ b.classList.add('straks'); kijker.observe(b); } });
  }

  // ---- Veertjes en sterren als je op een knop tikt ----
  if (!rustig && document.body.animate) document.addEventListener('click', e => {
    const k = e.target.closest('.knop, .chip, .luister, .ei, .hemellicht'); if (!k || !e.clientX) return;
    const bak = document.querySelector('dialog[open]') || document.body;
    const r = bak === document.body ? { left: 0, top: 0 } : bak.getBoundingClientRect();
    const x = e.clientX - r.left + (bak === document.body ? 0 : bak.scrollLeft), y = e.clientY - r.top + (bak === document.body ? 0 : bak.scrollTop);
    for (let i = 0; i < 9; i++){
      const p = document.createElement('i'), h = i / 9 * 6.28 + Math.random() * .5, ver = 46 + Math.random() * 44;
      p.className = 'vonk' + (i % 3 ? '' : ' veer'); p.style.cssText = `left:${x}px;top:${y}px;--k:${['#ffcc00', '#fff', '#1a9bf0', '#ff6a4d'][i % 4]};position:${bak === document.body ? 'fixed' : 'absolute'}`;
      bak.appendChild(p);
      p.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(h) * ver}px),calc(-50% + ${Math.sin(h) * ver}px)) rotate(${h * 90}deg) scale(1)`, opacity: 1, offset: .55 },
        { transform: `translate(calc(-50% + ${Math.cos(h) * ver * 1.2}px),calc(-50% + ${Math.sin(h) * ver * 1.2 + 34}px)) rotate(${h * 160}deg) scale(.6)`, opacity: 0 }],
        { duration: 760, easing: 'cubic-bezier(.15,.7,.4,1)' }).onfinish = () => p.remove();
    }
  });
})();
