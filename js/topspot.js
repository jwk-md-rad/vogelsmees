// Topspot: waar in Nederland zijn de afgelopen 48 uur de meeste verschillende soorten gemeld?
// De gegevens komen uit topspot.json. Dat maakt tools/topspot.mjs elke 3 uur (zie .github/workflows/topspot.yml).
// Safari 16: alles in functies, nooit functies in een los blok { }.
(function () {
  const BESTAND = window.TOPSPOT_BESTAND || 'https://raw.githubusercontent.com/jwk-md-rad/vogelsmees/topspot-data/topspot.json';
  const TOON = 20, DICHTBIJ_KM = 30;
  const $ = id => document.getElementById(id);
  const kaart = maakKaart($('kaart'));
  const laag = L.layerGroup().addTo(kaart);
  let gegevens = null, ik = null, pinnen = [];

  // Onze eigen vogels herkennen, op Nederlandse naam en anders op de wetenschappelijke naam.
  const opNaam = new Map(), opLatijn = new Map();
  ALLE_VOGELS.forEach(v => { opNaam.set(v.naam.toLowerCase(), v); if (v.latijn) opLatijn.set(v.latijn.toLowerCase(), v); });
  const eigen = s => opNaam.get(s.naam.toLowerCase()) || opLatijn.get(s.latijn.toLowerCase());

  const soortenTekst = n => `${n} ${n === 1 ? 'soort' : 'soorten'}`;
  const afstand = p => kaart.distance([p.lat, p.lng], ik) / 1000;
  const route = p => `https://www.openstreetmap.org/directions?to=${p.lat}%2C${p.lng}`;

  function topPin(p, nr){
    return L.divIcon({ className: 'pin top-pin' + (nr <= 3 ? ' top-3' : ''), html: `<div class="pin-rondje">${nr}<b class="pin-aantal">${p.soorten.length}</b></div>`, iconSize: [52, 62], iconAnchor: [26, 60], popupAnchor: [0, -56] });
  }

  function teken(){
    const gezien = new Set(leesWaarnemingen().map(w => w.vogel));
    const lijst = gegevens.plekken.filter(p => !ik || afstand(p) <= DICHTBIJ_KM).slice(0, TOON);
    laag.clearLayers();
    pinnen = lijst.map((p, i) => L.marker([p.lat, p.lng], { icon: topPin(p, i + 1), title: p.naam, zIndexOffset: (TOON - i) * 100, riseOnHover: true })
      .bindPopup(`<div class="pop"><b>${esc(p.naam)}</b><span>${soortenTekst(p.soorten.length)} in ${gegevens.uren} uur</span><a href="${route(p)}" target="_blank" rel="noopener">Hoe kom ik daar?</a></div>`, { minWidth: 200 })
      .addTo(laag));

    $('top-blok').hidden = !lijst.length;
    $('top-kop').textContent = ik ? 'De beste plekken dichtbij' : 'De beste plekken van Nederland';
    $('top-lijst').innerHTML = lijst.map((p, i) => {
      const nieuw = p.soorten.filter(s => { const v = eigen(s); return v && !gezien.has(v.id); }).length;
      const extra = [ik ? `${Math.round(afstand(p))} km hiervandaan` : '', nieuw ? `${nieuw} die jij nog niet zag` : ''].filter(Boolean).join(' · ');
      return `<li><button type="button" class="top-rij" data-plek="${i}"><span class="top-nr">${i + 1}</span><span class="top-naam"><b>${esc(p.naam)}</b>${extra}</span><span class="top-aantal"><strong>${p.soorten.length}</strong>${p.soorten.length === 1 ? 'soort' : 'soorten'}</span></button>
        <details><summary>Welke vogels?</summary><div class="top-soorten">${p.soorten.map(s => {
          const v = eigen(s);
          return v ? `<button type="button" data-open="${v.id}"${gezien.has(v.id) ? '' : ' class="nieuw"'}>${miniFoto(v)}${esc(v.naam)}</button>` : `<span>${esc(s.naam)}</span>`;
        }).join('')}</div><a href="${route(p)}" target="_blank" rel="noopener">Hoe kom ik daar?</a></details></li>`;
    }).join('');

    if (ik && !lijst.length) $('top-melding').textContent = `Binnen ${DICHTBIJ_KM} km is nu geen topspot gemeld. Kijk bij Heel Nederland.`;
    if (lijst.length) kaart.fitBounds(L.latLngBounds(lijst.map(p => [p.lat, p.lng]).concat(ik ? [ik] : [])), { padding: [50, 50], maxZoom: 12 });
    else if (ik) kaart.setView(ik, 10);
  }

  function kies(plek){
    ik = plek;
    [['heel', !ik], ['dichtbij', !!ik]].forEach(([id, aan]) => { $(id).setAttribute('aria-pressed', aan); $(id).classList.toggle('wit-knop', !aan); });
    $('top-melding').textContent = '';
    if (gegevens) teken();
  }
  $('heel').addEventListener('click', () => kies(null));
  $('dichtbij').addEventListener('click', () => {
    $('top-melding').textContent = 'Even zoeken waar je bent…';
    waarBenIk((lat, lng) => kies([lat, lng]), () => { $('top-melding').textContent = 'Dat lukte niet. Mag de site weten waar je bent?'; });
  });
  $('top-lijst').addEventListener('click', e => {
    const b = e.target.closest('[data-plek]'); if (!b) return;
    const m = pinnen[b.dataset.plek];
    kaart.setView(m.getLatLng(), 12); m.openPopup();
    $('kaart').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.addEventListener('vogels-veranderd', () => { if (gegevens) teken(); });

  fetch(BESTAND, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
    gegevens = d;
    const wanneer = new Date(d.gemaakt), oud = Date.now() - wanneer > 12 * 36e5;
    const tijd = wanneer.toLocaleString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
    const beste = d.plekken[0];
    $('intro').textContent = `Hier zagen vogelaars in ${d.uren} uur de meeste soorten. Nummer 1 is ${beste.naam}, met ${soortenTekst(beste.soorten.length)}!`;
    $('top-bron').innerHTML = `${oud ? '<b>Let op: deze lijst is niet vers.</b> ' : ''}Bijgewerkt: ${tijd}. De meldingen komen van <a href="https://ebird.org" target="_blank" rel="noopener">eBird.org</a>. Gele vogels zag jij nog niet. Op een plek waar veel mensen kijken, worden ook meer vogels gemeld.`;
    teken();
  }).catch(() => { $('intro').textContent = 'De topspots laden nu niet. Probeer het straks nog eens.'; });
})();
