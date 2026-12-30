// Bewaren en terugzetten van Mijn vogels (en dus ook Mijn kaart).
// Alles gebeurt in de browser: het bestand gaat naar je eigen computer, en de
// terugzet-link heeft de lijst achter het # staan, dus die gaat nooit naar een server.
// Na het terugzetten stuurt dit script het event 'vogels-veranderd' op document.

const BEWAAR_SOORT = 'vogelspot-mijn-vogels';

function vandaagTekst(){ const d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }

// Eén waarneming nakijken: alleen bekende velden, nette waarden.
function netteWaarneming(w){
  if (!w || typeof w !== 'object') return null;
  const vogel = String(w.vogel || '');
  const datum = String(w.datum || '');
  if (!/^[a-z-]{2,40}$/.test(vogel) || !/^\d{4}-\d{2}-\d{2}$/.test(datum)) return null;
  const uit = { id: String(w.id || '').replace(/[^a-z0-9-]/gi, '').slice(0, 40) || (Date.now().toString(36) + Math.random().toString(36).slice(2, 6)),
                vogel, plek: String(w.plek ?? '').trim().slice(0, 80), datum };
  const lat = Number(w.lat), lng = Number(w.lng);
  if (w.lat != null && w.lng != null && isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180){ uit.lat = lat; uit.lng = lng; }
  // Mag erbij, hoeft niet: hoeveel het er waren, een notitie, en wanneer de waarneming verbeterd is.
  const aantal = Math.floor(Number(w.aantal)), notitie = String(w.notitie ?? '').trim().slice(0, 200), beter = Number(w.beter);
  if (aantal > 1) uit.aantal = Math.min(aantal, 99999);
  if (notitie) uit.notitie = notitie;
  if (beter > 0) uit.beter = beter;
  return uit;
}

// Welke waarnemingen zijn nieuw? Dubbel = zelfde id, of zelfde vogel + plek + datum.
// Staat een dubbele er al in zonder plek op de kaart, dan krijgt hij die plek erbij (aanvullen).
function nieuweWaarnemingen(binnen){
  const lijst = leesWaarnemingen();
  const sleutel = w => w.vogel + '|' + (w.plek || '').toLowerCase() + '|' + w.datum;
  const opId = new Map(lijst.map(w => [w.id, w]));
  const opSleutel = new Map(lijst.map(w => [sleutel(w), w]));
  const nieuw = [], aanvullen = new Map();
  for (const ruw of binnen){
    const w = netteWaarneming(ruw);
    if (!w) continue;
    const oud = opId.get(w.id) || opSleutel.get(sleutel(w));
    if (oud){
      if (typeof oud.lat !== 'number' && typeof w.lat === 'number' && !aanvullen.has(oud.id)) aanvullen.set(oud.id, { lat: w.lat, lng: w.lng });
      continue;
    }
    opId.set(w.id, w); opSleutel.set(sleutel(w), w); nieuw.push(w);
  }
  return { nieuw, aanvullen };
}

// ---- Bestand ----
// In de app op het beginscherm is er geen gewone download: daar kies je via het deelmenu waar het bestandje heen gaat.
// Geeft true (bewaard), of false als je het deelmenu weer dichtdoet.
async function bewaarBestand(){
  const inhoud = { soort: BEWAAR_SOORT, versie: 1, gemaakt: vandaagTekst(), waarnemingen: leesWaarnemingen() };
  const blob = new Blob([JSON.stringify(inhoud, null, 1)], { type: 'application/json' });
  if (inApp() && navigator.canShare){
    const bestand = new File([blob], `mijn-vogels-${vandaagTekst()}.json`, { type: 'application/json' });
    if (navigator.canShare({ files: [bestand] })){
      try { await navigator.share({ files: [bestand] }); return true; }
      catch (fout) { if (fout.name === 'AbortError') return false; }
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `mijn-vogels-${vandaagTekst()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return true;
}

function leesBestand(bestand){
  return bestand.text().then(tekst => {
    const data = JSON.parse(tekst);
    const lijst = Array.isArray(data) ? data : data && data.waarnemingen;
    if (!Array.isArray(lijst)) throw new Error('geen lijst');
    return lijst;
  });
}

// ---- Kort formaat voor de link en de geheime code: [vogel, plek, datum, lat, lng, id] en soms ook [aantal, notitie, beter] ----
function naarRij(w, rond = g => g){
  const rij = [w.vogel, w.plek, w.datum, typeof w.lat === 'number' ? rond(w.lat) : null, typeof w.lng === 'number' ? rond(w.lng) : null, w.id];
  return w.aantal || w.notitie || w.beter ? rij.concat([w.aantal || 1, w.notitie || '', w.beter || 0]) : rij;
}
const uitRij = r => Array.isArray(r) ? { vogel: r[0], plek: r[1], datum: r[2], lat: r[3], lng: r[4], id: r[5], aantal: r[6], notitie: r[7], beter: r[8] } : null;

// ---- Terugzet-link (kort gemaakt met deflate als de browser dat kan) ----
const naarB64 = bytes => { let s = ''; bytes.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const uitB64 = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function pers(bytes, richting){
  const stroom = new Blob([bytes]).stream().pipeThrough(richting === 'in' ? new CompressionStream('deflate-raw') : new DecompressionStream('deflate-raw'));
  return new Uint8Array(await new Response(stroom).arrayBuffer());
}
async function maakCode(){
  const rijen = leesWaarnemingen().map(w => naarRij(w));
  const bytes = new TextEncoder().encode(JSON.stringify(rijen));
  if (typeof CompressionStream === 'function') return 'z' + naarB64(await pers(bytes, 'in'));
  return 'j' + naarB64(bytes);
}
async function leesCode(code){
  let bytes = uitB64(code.slice(1));
  if (code[0] === 'z') bytes = await pers(bytes, 'uit');
  else if (code[0] !== 'j') throw new Error('onbekende code');
  const rijen = JSON.parse(new TextDecoder().decode(bytes));
  if (!Array.isArray(rijen)) throw new Error('geen lijst');
  return rijen.map(uitRij);
}

// ---- Het blok op de pagina ----
function bewaarBlok(el, vraagEl){
  const naamVan = id => (typeof ALLE_VOGELS !== 'undefined' && ALLE_VOGELS.find(v => v.id === id)?.naam) || id.replace(/-/g, ' ');
  el.innerHTML = `
    <h2>Bewaren en terugzetten</h2>
    <p>Bewaar je lijst af en toe in een bestandje, dan raak je hem nooit kwijt. Zo kun je hem ook op een andere computer gebruiken.</p>
    <div class="bewaar-stappen">
      <div class="bewaar-stap">
        <b>1. Bewaar mijn vogels</b>
        <span>Je krijgt een bestandje met al je vogels en plekken.</span>
        <button class="knop" type="button" id="bewaar-bestand">Bewaar mijn vogels</button>
      </div>
      <div class="bewaar-stap">
        <b>2. Zet terug</b>
        <span>Kies zo'n bestandje. Vogels die je al hebt, komen er niet dubbel in.</span>
        <label class="knop blauw bestand-knop">Zet terug<input type="file" id="terug-bestand" accept=".json,application/json"></label>
      </div>
      <div class="bewaar-stap">
        <b>Of: maak een terugzet-link</b>
        <span>Stuur hem naar jezelf en open hem op de andere computer. Deel hem niet met anderen: je plekken staan erin!</span>
        <button class="knop klein blauw" type="button" id="maak-link">Kopieer mijn link</button>
      </div>
    </div>
    <p class="bewaar-melding" id="bewaar-melding" role="status"></p>`;
  const melding = t => { el.querySelector('#bewaar-melding').innerHTML = t; };

  el.querySelector('#bewaar-bestand').addEventListener('click', async () => {
    const n = leesWaarnemingen().length;
    if (!n){ melding('Je lijst is nog leeg. Zet eerst een vogel erin!'); return; }
    if (!await bewaarBestand()) return;
    melding(`Gelukt! ${inApp() ? 'Het bestandje is bewaard.' : 'Het bestandje staat bij je downloads.'} Er staan ${n} ${n === 1 ? 'vogel' : 'vogels'} in.`);
  });

  el.querySelector('#terug-bestand').addEventListener('change', e => {
    const bestand = e.target.files[0]; e.target.value = '';
    if (!bestand) return;
    leesBestand(bestand).then(vraag, () => melding('Oei, dat bestandje snap ik niet. Kies een bestand dat begint met <b>mijn-vogels-</b>.'));
  });

  el.querySelector('#maak-link').addEventListener('click', async () => {
    if (!leesWaarnemingen().length){ melding('Je lijst is nog leeg. Zet eerst een vogel erin!'); return; }
    const link = location.origin + location.pathname + '#terug=' + await maakCode();
    try { await navigator.clipboard.writeText(link); melding('Gekopieerd! Plak de link in een mailtje of berichtje aan jezelf.'); }
    catch { melding(`Kopieer deze link zelf:<br><textarea class="link-vak" readonly rows="3">${esc(link)}</textarea>`); el.querySelector('.link-vak').select(); }
  });

  // Vraag of de nieuwe vogels erbij mogen.
  function vraag(binnen){
    const { nieuw, aanvullen } = nieuweWaarnemingen(binnen);
    vraagEl.hidden = false;
    vraagEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const klaar = t => { vraagEl.innerHTML = `<p style="margin:0">${t}</p>`; };
    if (!nieuw.length && !aanvullen.size){ klaar('Alles stond al in je lijst. Er is niks veranderd.'); return; }
    const soorten = [...new Set(nieuw.map(w => naamVan(w.vogel)))];
    const opKaart = nieuw.filter(w => typeof w.lat === 'number').length;
    const plekken = aanvullen.size ? `<p>${aanvullen.size} ${aanvullen.size === 1 ? 'vogel die je al had, krijgt' : 'vogels die je al had, krijgen'} een plek op Mijn kaart.</p>` : '';
    vraagEl.innerHTML = (nieuw.length ? `<h2>${nieuw.length} ${nieuw.length === 1 ? 'waarneming' : 'waarnemingen'} terugzetten?</h2>
      <p>${soorten.map(esc).join(', ')}</p>
      ${opKaart ? `<p>${opKaart} daarvan ${opKaart === 1 ? 'komt' : 'komen'} ook op Mijn kaart.</p>` : ''}` : '<h2>Plekken aanvullen?</h2>') + plekken + `
<div class="knoppen"><button class="knop" type="button" id="terug-ja">Ja, zet terug</button> <button class="knop klein blauw" type="button" id="terug-nee">Nee</button></div>`;
    vraagEl.querySelector('#terug-ja').addEventListener('click', () => {
      const lijst = leesWaarnemingen();
      lijst.forEach(w => { const p = aanvullen.get(w.id); if (p && typeof w.lat !== 'number'){ w.lat = p.lat; w.lng = p.lng; } });
      bewaarWaarnemingen(lijst.concat(nieuw));
      document.dispatchEvent(new Event('vogels-veranderd'));
      klaar('Gelukt! ' + (nieuw.length ? `${nieuw.length} ${nieuw.length === 1 ? 'waarneming staat' : 'waarnemingen staan'} weer in je lijst.` : 'De plekken staan nu op Mijn kaart.'));
    });
    vraagEl.querySelector('#terug-nee').addEventListener('click', () => klaar('Oké, er is niks veranderd.'));
  }

  // Geopend via een terugzet-link?
  async function uitLink(){
    const code = new URLSearchParams(location.hash.slice(1)).get('terug');
    if (!code) return;
    history.replaceState(null, '', location.pathname + location.search);
    try { vraag(await leesCode(code)); }
    catch { vraagEl.hidden = false; vraagEl.innerHTML = '<p style="margin:0">Oei, deze link is kapot. Is hij misschien maar half gekopieerd?</p>'; }
  }
  uitLink();
  addEventListener('hashchange', uitLink);
}
