// Een vogel kiezen door te typen, op Mijn vogels. Zonder iets te typen zie je de vogels die je het laatst zag.
// const kiezer = kiesVogel(vak, { laatste: () => [ids], bij: v => {} }); kiezer.vogel is de gekozen vogel (of null).
function kiesVogel(vak, opties){
  vak.innerHTML = `<span class="kies-rij"><span class="kies-foto" aria-hidden="true"></span>
    <input type="text" id="vogel" role="combobox" aria-expanded="false" aria-controls="vogel-lijst" aria-autocomplete="list" placeholder="Typ een naam, zoals merel" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></span>
    <div class="kies-lijst" id="vogel-lijst" role="listbox" aria-label="Vogels" hidden></div>`;
  const veld = vak.querySelector('input'), lijstEl = vak.querySelector('.kies-lijst'), foto = vak.querySelector('.kies-foto');
  let gekozen = null, getoond = [], plek = -1;
  function toonFoto(){ foto.innerHTML = gekozen ? miniFoto(gekozen) : '<b>?</b>'; }
  // Nog niks gekozen? Dan zegt de browser dit bij Opslaan.
  function keur(){ veld.setCustomValidity(gekozen ? '' : veld.value.trim() ? 'Tik op een vogel uit het lijstje.' : 'Kies eerst een vogel.'); }
  function dicht(){ lijstEl.hidden = true; plek = -1; veld.setAttribute('aria-expanded', 'false'); veld.removeAttribute('aria-activedescendant'); }
  function open(){
    const tekst = gekozen ? '' : veld.value.trim();
    let kop = '';
    if (tekst){
      const r = zoekVogels(tekst); getoond = r.vogels.slice(0, 8);
      kop = !getoond.length ? 'Die vogel ken ik niet. Probeer een ander woord.' : r.gegokt ? 'Bedoel je…' : '';
    } else {
      getoond = opties.laatste().map(id => ALLE_VOGELS.find(v => v.id === id)).filter(Boolean).slice(0, 6);
      kop = getoond.length ? 'Laatst gezien' : '';
    }
    if (!kop && !getoond.length){ dicht(); return; }
    lijstEl.innerHTML = (kop ? `<p>${kop}</p>` : '') + getoond.map((v, i) =>
      `<div class="kies-optie" role="option" id="vogel-optie-${i}" data-nr="${i}" aria-selected="false">${miniFoto(v)}<b>${esc(v.naam)}</b>${v.niveau ? `<span class="ruitjes" aria-label="${NIVEAUS[v.niveau]}">${'◆'.repeat(v.niveau)}</span>` : ''}</div>`).join('');
    lijstEl.hidden = false; plek = -1; veld.setAttribute('aria-expanded', 'true'); veld.removeAttribute('aria-activedescendant');
  }
  function wijs(n){
    if (lijstEl.hidden) open();
    if (!getoond.length) return;
    plek = (n + getoond.length) % getoond.length;
    lijstEl.querySelectorAll('.kies-optie').forEach((o, i) => { o.setAttribute('aria-selected', i === plek); if (i === plek) o.scrollIntoView({ block: 'nearest' }); });
    veld.setAttribute('aria-activedescendant', 'vogel-optie-' + plek);
  }
  function zet(v, stil){
    gekozen = v || null; veld.value = v ? v.naam : ''; keur();
    toonFoto(); dicht(); if (!stil && opties.bij) opties.bij(gekozen);
  }
  veld.addEventListener('focus', () => { veld.select(); open(); });
  veld.addEventListener('click', () => { if (lijstEl.hidden) open(); });
  veld.addEventListener('input', () => { gekozen = null; keur(); toonFoto(); open(); if (opties.bij) opties.bij(null); });
  veld.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown'){ e.preventDefault(); wijs(plek + 1); }
    else if (e.key === 'ArrowUp'){ e.preventDefault(); wijs(plek < 0 ? getoond.length - 1 : plek - 1); }
    else if (e.key === 'Escape') dicht();
    else if (e.key === 'Enter' && !lijstEl.hidden && getoond.length && (plek >= 0 || !gekozen && veld.value.trim())){ e.preventDefault(); zet(getoond[Math.max(0, plek)]); }
  });
  // pointerdown zou ook vuren als je de lijst wilt scrollen, dus: klik. mousedown houdt het veld actief.
  lijstEl.addEventListener('mousedown', e => e.preventDefault());
  lijstEl.addEventListener('click', e => { const o = e.target.closest('[data-nr]'); if (o){ zet(getoond[+o.dataset.nr]); veld.blur(); } });
  veld.addEventListener('blur', () => setTimeout(() => {
    if (document.activeElement === veld) return;
    // Precies goed getypt? Dan is dat de vogel.
    if (!gekozen && veld.value.trim()){ const q = schoon(veld.value.trim()), v = ALLE_VOGELS.find(x => schoon(x.naam) === q); if (v){ zet(v); return; } }
    dicht();
  }, 150));
  toonFoto(); keur();
  return { get vogel(){ return gekozen; }, zet, veld };
}
