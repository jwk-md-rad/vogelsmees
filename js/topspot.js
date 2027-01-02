// Topspot: waar in Nederland zijn in deze maand, in eerdere jaren, de meeste vogelsoorten gemeld?
// De gegevens staan in topspot/1.json t/m 12.json. Die maakt tools/topspot.mjs.
// Safari 16: alles in functies, nooit functies in een los blok { }.
(function () {
  const TOON = 50, DICHTBIJ_KM = 30;
  const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  const $ = id => document.getElementById(id);
  const kaart = maakKaart($('kaart'));
  const laag = L.layerGroup().addTo(kaart);
  const zoomKlas = () => $('kaart').classList.toggle('ver', kaart.getZoom() < 9);
  kaart.on('zoomend', zoomKlas); zoomKlas();
  let maand = new Date().getMonth() + 1, gegevens = null, ik = null, lijst = [], pinnen = [];

  // Onze eigen vogels herkennen, op de wetenschappelijke naam en anders op de Nederlandse.
  const opNaam = new Map(), opLatijn = new Map();
  ALLE_VOGELS.forEach(v => { opNaam.set(v.naam.toLowerCase(), v); if (v.latijn) opLatijn.set(v.latijn.toLowerCase(), v); });
  // GBIF noemt sommige vogels anders dan wij.
  [['columba livia', 'stadsduif'], ['charadrius dubius', 'kleine-plevier'], ['charadrius morinellus', 'morinelplevier'], ['phalacrocorax aristotelis', 'kuifaalscholver']].forEach(([l, id]) => { const v = ALLE_VOGELS.find(x => x.id === id); if (v) opLatijn.set(l, v); });
  const eigen = ([naam, latijn]) => opLatijn.get(latijn.toLowerCase()) || opNaam.get(naam.toLowerCase());

  const afstand = p => kaart.distance([p.lat, p.lng], ik) / 1000;
  const route = p => `https://www.openstreetmap.org/directions?to=${p.lat}%2C${p.lng}`;
  const gezienNu = () => new Set(leesWaarnemingen().map(w => w.vogel));
  const nieuwOp = (p, gezien) => p.toon.filter(i => { const v = eigen(gegevens.soorten[i]); return v && !gezien.has(v.id); }).length;

  function topPin(p, nr){
    return L.divIcon({ className: 'pin top-pin' + (nr <= 3 ? ' top-3' : ''), html: `<div class="pin-rondje">${nr}<b class="pin-aantal">${p.toon.length}</b></div>`, iconSize: [52, 62], iconAnchor: [26, 60], popupAnchor: [0, -56] });
  }
  function routeLink(p){ return `<a href="${route(p)}" target="_blank" rel="noopener">Route naar ongeveer hier</a>`; }

  // Gekozen bij "Hoe gewoon?": dan tellen alleen die vogels, en staat de plek met de meeste daarvan bovenaan.
  const gewoon = gewoonKnoppen($('gewoon'), () => { if (gegevens) teken(); });

  function teken(){
    const mag = gegevens.soorten.map(s => gewoon.past(eigen(s))), wat = gewoon.nu ? GEWOON_KOP[gewoon.nu].toLowerCase() : '';
    gegevens.plekken.forEach(p => { p.toon = p.soorten.filter(i => mag[i]); });
    const gezien = gezienNu(), naam = MAANDEN[maand - 1];
    lijst = gegevens.plekken.filter(p => p.toon.length && (!ik || afstand(p) <= DICHTBIJ_KM)).sort((a, b) => b.toon.length - a.toon.length).slice(0, TOON);
    laag.clearLayers();
    pinnen = lijst.map((p, i) => L.marker([p.lat, p.lng], { icon: topPin(p, i + 1), title: p.naam, zIndexOffset: (TOON - i) * 100, riseOnHover: true })
      .bindPopup(`<div class="pop"><b>${esc(p.naam)}</b><span>${p.toon.length} ${p.toon.length === 1 ? 'soort' : 'soorten'} in ${naam}</span>${routeLink(p)}</div>`, { minWidth: 200 })
      .addTo(laag));

    $('intro').textContent = gegevens.plekken.length ? `Waar kun je in ${naam} het best gaan vogelen? Op deze plekken zagen vogelaars in eerdere jaren de meeste ${wat || 'soorten'}.` : '';
    $('top-blok').hidden = !lijst.length;
    $('top-kop').textContent = (ik ? `Dichtbij in ${naam}` : `Top ${lijst.length} in ${naam}`) + (wat ? `: ${wat}` : '');
    $('top-lijst').innerHTML = lijst.map((p, i) => {
      const nieuw = nieuwOp(p, gezien);
      const extra = [ik ? `${Math.round(afstand(p))} km hiervandaan` : '', nieuw ? `${nieuw} die jij nog niet zag` : ''].filter(Boolean).join(' · ');
      return `<li><button type="button" class="top-rij" data-plek="${i}"><span class="top-nr">${i + 1}</span><span class="top-naam"><b>${esc(p.naam)}</b>${extra}</span><span class="top-aantal"><strong>${p.toon.length}</strong>${p.toon.length === 1 ? 'soort' : 'soorten'}</span></button>
        <details data-vogels="${i}"><summary>Welke vogels?</summary><div class="top-soorten"></div>${routeLink(p)}</details></li>`;
    }).join('');

    $('top-melding').textContent = ik && !lijst.length ? `Binnen ${DICHTBIJ_KM} km staat geen topspot${wat ? ` met ${wat}` : ''}. Kijk bij Heel Nederland.` : '';
    if (lijst.length) kaart.fitBounds(L.latLngBounds(lijst.map(p => [p.lat, p.lng]).concat(ik ? [ik] : [])), { paddingTopLeft: [28, 64], paddingBottomRight: [28, 12], maxZoom: 12 });
    else if (ik) kaart.setView(ik, 10);
  }

  // De vogels van een plek pas tekenen als je het lijstje openklapt. Vogels die jij nog niet zag staan vooraan.
  function tekenVogels(d){
    const gezien = gezienNu(), bak = d.querySelector('.top-soorten');
    const vogels = lijst[d.dataset.vogels].toon.map(i => ({ s: gegevens.soorten[i], v: eigen(gegevens.soorten[i]) }));
    const rij = x => x.v ? (gezien.has(x.v.id) ? 1 : 0) : 2;
    bak.innerHTML = vogels.map((x, i) => ({ ...x, i })).sort((a, b) => rij(a) - rij(b) || a.i - b.i).map(({ s, v }) =>
      v ? `<button type="button" data-open="${v.id}"${gezien.has(v.id) ? '' : ' class="nieuw"'}>${miniFoto(v)}${esc(v.naam)}</button>` : `<span>${esc(s[0])}</span>`).join('');
  }

  function laad(m){
    maand = m;
    $('maanden').innerHTML = MAANDEN.map((n, i) => `<button type="button" data-maand="${i + 1}" aria-label="${n}" aria-pressed="${i + 1 === m}">${i === 2 ? 'mrt' : n.slice(0, 3)}</button>`).join('');
    fetch(`topspot/${m}.json?v=60`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
      if (m !== maand) return; // intussen een andere maand gekozen
      gegevens = d;
      $('top-bron').innerHTML = `Geteld: soorten met minstens 3 meldingen in deze maand, in ${d.jaren[0]} tot en met ${d.jaren[1]}. Gele vogels zag jij nog niet. Een speldje staat ongeveer goed, tot een paar kilometer ernaast. Waar veel mensen kijken, worden ook meer vogels gemeld. Bron: <a href="https://doi.org/10.15468/5nilie" target="_blank" rel="noopener">Observation.org</a> (<a href="https://waarneming.nl" target="_blank" rel="noopener">waarneming.nl</a>) via GBIF, <a href="https://creativecommons.org/licenses/by-nc/4.0/deed.nl" target="_blank" rel="noopener">CC BY-NC 4.0</a>.`;
      teken();
    }).catch(() => { if (m === maand) $('intro').textContent = 'De topspots laden nu niet. Probeer het straks nog eens.'; });
  }

  function kies(plek){
    ik = plek;
    [['heel', !ik], ['dichtbij', !!ik]].forEach(([id, aan]) => { $(id).setAttribute('aria-pressed', aan); $(id).classList.toggle('wit-knop', !aan); });
    $('top-melding').textContent = '';
    if (gegevens) teken();
  }
  $('maanden').addEventListener('click', e => { const b = e.target.closest('[data-maand]'); if (b){ laad(+b.dataset.maand); $('maanden').querySelector('[aria-pressed="true"]').focus(); } });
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
  $('top-lijst').addEventListener('toggle', e => { if (e.target.open) tekenVogels(e.target); }, true);
  document.addEventListener('vogels-veranderd', () => { if (gegevens) teken(); });
  laad(maand);
})();
