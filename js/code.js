// Mijn geheime code: dezelfde Mijn vogels op elke computer.
// De lijst gaat versleuteld naar een gratis Firebase-database (Firestore).
// Uit de code worden twee dingen gemaakt (PBKDF2): het nummer van het vakje in de
// database en de sleutel waarmee de lijst op slot gaat (AES-GCM). Zonder de code
// kan niemand, ook Firebase niet, zien wat erin staat of welk vakje van wie is.
// Werkt op elke pagina die dit script laadt: haalt bij openen de online lijst op,
// voegt die samen met deze browser, en stuurt na elke verandering de lijst terug.

const CODE_INSTELLING = {
  project: 'vogelspotmees',                                  // Firebase Project-ID, bv. 'vogelspot-1a2b3'
  server: window.VOGELSPOT_SERVER || 'https://firestore.googleapis.com',
  plekAfronden: 3                                 // cijfers achter de komma: 3 is ongeveer 100 meter
};
const CODE_OPSLAG = 'vogelspot-code';
const WEG_OPSLAG = 'vogelspot-weg';   // ids die op deze computer weggehaald zijn
const TIJD_OPSLAG = 'vogelspot-code-tijd';

const codeAan = () => !!(CODE_INSTELLING.project || window.VOGELSPOT_PROJECT) && !!(window.crypto && crypto.subtle);
const codeProject = () => window.VOGELSPOT_PROJECT || CODE_INSTELLING.project;
const mijnCode = () => localStorage.getItem(CODE_OPSLAG) || '';
const leesWeg = () => { try { return JSON.parse(localStorage.getItem(WEG_OPSLAG)) || []; } catch { return []; } };
function onthoudWeg(id){ const weg = leesWeg(); if (!weg.includes(id)){ weg.push(id); localStorage.setItem(WEG_OPSLAG, JSON.stringify(weg.slice(-2000))); } }

// ---- Over mij: elke code heeft zijn eigen pagina ----
// Per code staat hier een pagina (zonder code onder ''), zodat je nooit die van een ander ziet.
// Gaat op slot mee met de lijst. Een pagina is { tijd, naam, leeftijd, vogel, tekst }, { tijd, mees: true } of { tijd, leeg: true }.
const MIJ_OPSLAG = 'vogelspot-over-mij';
function leesMijAlles(){ try { return JSON.parse(localStorage.getItem(MIJ_OPSLAG)) || {}; } catch { return {}; } }
function schrijfMijAlles(alles){ try { localStorage.setItem(MIJ_OPSLAG, JSON.stringify(alles)); } catch {} }
function netteMij(p){
  if (!p || typeof p !== 'object' || !isFinite(Number(p.tijd))) return null;
  const tijd = Number(p.tijd);
  if (p.leeg) return { tijd, leeg: true };
  if (p.mees) return { tijd, mees: true };
  const tekst = (t, n) => String(t ?? '').trim().slice(0, n), leeftijd = Math.floor(Number(p.leeftijd));
  return { tijd, naam: tekst(p.naam, 30), leeftijd: leeftijd > 0 && leeftijd < 121 ? leeftijd : null,
           vogel: /^[a-z-]{2,40}$/.test(p.vogel) ? p.vogel : '', tekst: tekst(p.tekst, 300) };
}
const leesMij = (code = mijnCode()) => netteMij(leesMijAlles()[code]);
function bewaarMij(p, code = mijnCode()){ const alles = leesMijAlles(); alles[code] = netteMij(p); schrijfMijAlles(alles); }
function vergeetMij(code){ const alles = leesMijAlles(); delete alles[code]; schrijfMijAlles(alles); }

// ---- Mijn eigen vogel: net als Over mij per code, en op slot mee ----
// { tijd, naam, pak, hoofd, ogen, nek, vleugel, plek }: alleen wat hij aan heeft. Wat je verdiend hebt volgt uit je lijst.
const EIGEN_OPSLAG = 'vogelspot-eigen-vogel';
const EIGEN_DELEN = ['pak', 'kop', 'veren', 'hoofd', 'ogen', 'nek', 'vleugel', 'plek'];
function leesEigenAlles(){ try { return JSON.parse(localStorage.getItem(EIGEN_OPSLAG)) || {}; } catch { return {}; } }
function schrijfEigenAlles(alles){ try { localStorage.setItem(EIGEN_OPSLAG, JSON.stringify(alles)); } catch {} }
function netteEigen(p){
  if (!p || typeof p !== 'object' || !isFinite(Number(p.tijd))) return null;
  const uit = { tijd: Number(p.tijd), naam: String(p.naam ?? '').trim().slice(0, 20) };
  EIGEN_DELEN.forEach(d => { uit[d] = /^[a-z-]{2,40}$/.test(p[d]) ? p[d] : ''; });
  return uit;
}
const leesEigen = (code = mijnCode()) => netteEigen(leesEigenAlles()[code]);
function zetEigen(p, code = mijnCode()){ const alles = leesEigenAlles(); alles[code] = netteEigen(p); schrijfEigenAlles(alles); }
function vergeetEigen(code){ const alles = leesEigenAlles(); delete alles[code]; schrijfEigenAlles(alles); }
// Bewaren en even later opsturen.
function bewaarEigen(p){ zetEigen(p); stuurStraks(); }

// ---- Code maken en netjes maken ----
const CODE_WOORDEN = [
  'rode blauwe gele groene paarse roze oranje zwarte witte grijze bruine gouden zilveren bonte vrolijke snelle'.split(' '),
  ('mees merel vink uil specht reiger meeuw mus kraai ekster gans eend zwaan valk buizerd kievit spreeuw lijster gaai kauw ' +
   'fuut ooievaar roek havik zwaluw kwikstaart roodborst ijsvogel sijs putter koekoek tureluur grutto scholekster wulp ' +
   'boomklever goudhaan kneu gors pieper leeuwerik patrijs fazant duif tortel kerkuil wielewaal lepelaar').split(' '),
  ('zingt fluit vliegt springt slaapt eet zwemt duikt rent lacht danst piept roept tikt zoekt wacht kijkt landt bouwt ' +
   'broedt poetst klimt glijdt zweeft waggelt krast hupt schommelt droomt snoept speelt zit fietst leest tekent bakt ' +
   'zwaait knikt huppelt rolt telt wiebelt neuriet giechelt gaapt plonst').split(' ')
];
function kies(n){ const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
function nieuweCode(){ return CODE_WOORDEN.map(l => l[kies(l.length)]).join('-') + '-' + (100 + kies(900)); }
function netteCode(t){ return String(t || '').toLowerCase().trim().replace(/[\s_.]+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, ''); }

// Een zelf gekozen code moet lang genoeg en niet te makkelijk zijn. Geeft een foutmelding of ''.
function goedeEigenCode(code){
  const delen = code.split('-').filter(Boolean);
  if (delen.length < 4 || !delen.some(d => /^\d+$/.test(d)) || delen.filter(d => /^[a-z]+$/.test(d)).length < 3)
    return 'Gebruik minstens 3 woorden en een getal, met streepjes ertussen. Bijvoorbeeld <b>groene-kievit-danst-731</b>.';
  if (code.length < 16) return 'Die is nog te kort. Maak de woorden wat langer of neem er een woord bij.';
  if (new Set(delen).size < delen.length) return 'Gebruik niet steeds hetzelfde woord.';
  return '';
}

// ---- Slot ----
const naarHex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const naar64 = b => { let s = ''; new Uint8Array(b).forEach(x => s += String.fromCharCode(x)); return btoa(s); };
const uit64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
const sleutelBewaar = new Map();
async function sleutels(code){
  if (sleutelBewaar.has(code)) return sleutelBewaar.get(code);
  const basis = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('vogelspot-code-1'), iterations: 200000 }, basis, 512);
  const uit = { vakje: naarHex(bits.slice(0, 32)), slot: await crypto.subtle.importKey('raw', bits.slice(32), 'AES-GCM', false, ['encrypt', 'decrypt']) };
  sleutelBewaar.set(code, uit);
  return uit;
}
async function opSlot(slot, data){
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const dicht = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, slot, new TextEncoder().encode(JSON.stringify(data)));
  const alles = new Uint8Array(12 + dicht.byteLength); alles.set(iv); alles.set(new Uint8Array(dicht), 12);
  return naar64(alles);
}
async function vanSlot(slot, tekst){
  const alles = uit64(tekst);
  const open = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: alles.slice(0, 12) }, slot, alles.slice(12));
  return JSON.parse(new TextDecoder().decode(open));
}

// ---- Database (Firestore REST, zonder inloggen; de regels staan in firestore.rules) ----
const vakjeUrl = vakje => `${CODE_INSTELLING.server}/v1/projects/${codeProject()}/databases/(default)/documents/lijsten/${vakje}`;
async function haalOp(code){
  const { vakje, slot } = await sleutels(code);
  const r = await fetch(vakjeUrl(vakje));
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('ophalen ' + r.status);
  const doc = await r.json();
  return vanSlot(slot, doc.fields.geheim.stringValue);
}
async function stuurOp(code, data){
  const { vakje, slot } = await sleutels(code);
  const r = await fetch(vakjeUrl(vakje), { method: 'PATCH', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: { geheim: { stringValue: await opSlot(slot, data) }, tijd: { timestampValue: new Date().toISOString() } } }) });
  if (!r.ok) throw new Error('opsturen ' + r.status);
}

// ---- Samenvoegen ----
// Alles van beide kanten bij elkaar, zonder dubbele en zonder wat ergens weggehaald is.
// Staat een waarneming op allebei, dan wint de laatst verbeterde.
function samen(hier, daar, weg){
  const opId = new Map(), sleutel = w => w.vogel + '|' + (w.plek || '').toLowerCase() + '|' + w.datum;
  for (const ruw of hier.concat(daar)){
    const w = typeof netteWaarneming === 'function' ? netteWaarneming(ruw) : ruw;
    if (!w || weg.has(w.id)) continue;
    const oud = opId.get(w.id);
    if (!oud || (w.beter || 0) > (oud.beter || 0)) opId.set(w.id, w);
    else vulAan(oud, w);
  }
  const uit = [], opSleutel = new Map();
  opId.forEach(w => {
    const oud = opSleutel.get(sleutel(w));
    if (oud){ vulAan(oud, w); if ((w.aantal || 1) > (oud.aantal || 1)) oud.aantal = w.aantal; return; }
    opSleutel.set(sleutel(w), w); uit.push(w);
  });
  return uit;
}
function vulAan(oud, w){
  if (typeof oud.lat !== 'number' && typeof w.lat === 'number'){ oud.lat = w.lat; oud.lng = w.lng; }
  if (!oud.beter && !oud.notitie && w.notitie) oud.notitie = w.notitie;
}
const zelfde = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function voorOnline(lijst){
  const f = 10 ** CODE_INSTELLING.plekAfronden, rond = g => Math.round(g * f) / f;
  return lijst.map(w => naarRij(w, rond));
}
const uitOnline = rijen => (rijen || []).map(uitRij);

// Ophalen, samenvoegen, terugsturen. Geeft terug wat er gebeurd is.
let bezig = null;
function bijwerken(code = mijnCode()){
  if (!code || !codeAan()) return Promise.resolve(null);
  const vorige = bezig || Promise.resolve();
  bezig = vorige.catch(() => {}).then(async () => {
    const online = await haalOp(code);
    const weg = new Set(leesWeg().concat(online?.weg || []));
    const hier = leesWaarnemingen();
    const nieuw = samen(hier, uitOnline(online?.w), weg);
    const erbij = nieuw.length - hier.filter(w => !weg.has(w.id)).length;
    if (!zelfde(nieuw, hier)){ vogelsOpslaan(nieuw); document.dispatchEvent(new Event('vogels-veranderd')); }
    // Over mij: de nieuwste van de twee telt.
    const mijOnline = netteMij(online?.mij);
    let mij = leesMij(code);
    if (mijOnline && (!mij || mijOnline.tijd > mij.tijd)){ mij = mijOnline; bewaarMij(mij, code); }
    // Mijn eigen vogel: ook daar telt de nieuwste.
    const eigenOnline = netteEigen(online?.eigen);
    let eigen = leesEigen(code);
    if (eigenOnline && (!eigen || eigenOnline.tijd > eigen.tijd)){ eigen = eigenOnline; zetEigen(eigen, code); document.dispatchEvent(new Event('eigen-vogel-veranderd')); }
    const data = { v: 1, w: voorOnline(nieuw), weg: [...weg].slice(-2000) };
    if (mij) data.mij = mij;
    if (eigen) data.eigen = eigen;
    if (!online || !zelfde(mij, mijOnline) || !zelfde(eigen, eigenOnline) || !zelfde(data.w, online.w) || !zelfde(data.weg, online.weg || [])) await stuurOp(code, data);
    localStorage.setItem(TIJD_OPSLAG, new Date().toISOString());
    return { erbij, totaal: nieuw.length, nieuweCode: !online };
  });
  const dezeKeer = bezig;
  dezeKeer.finally(() => { if (bezig === dezeKeer) bezig = null; }).catch(() => {});
  document.dispatchEvent(new CustomEvent('code-bezig', { detail: dezeKeer }));
  return dezeKeer;
}

// Elke keer dat de lijst verandert: even wachten en dan opsturen.
const vogelsOpslaan = bewaarWaarnemingen;
let wachtOp = null;
function stuurStraks(){
  if (!mijnCode() || !codeAan()) return;
  clearTimeout(wachtOp);
  wachtOp = setTimeout(() => bijwerken().catch(() => {}), 1200);
}
bewaarWaarnemingen = function(lijst){
  const weg = new Set(lijst.map(w => w.id));
  leesWaarnemingen().forEach(w => { if (!weg.has(w.id)) onthoudWeg(w.id); });
  vogelsOpslaan(lijst);
  stuurStraks();
};

// ---- Het blok op de pagina (alleen op Mijn vogels) ----
function codeBlok(el){
  if (!codeAan()){
    el.hidden = !(CODE_INSTELLING.project || window.VOGELSPOT_PROJECT);
    el.innerHTML = '<h2>Mijn geheime code</h2><p>Deze browser kan helaas geen geheime code gebruiken. Probeer een nieuwere browser, of open de site via <b>https://</b>.</p>';
    return;
  }
  el.hidden = false;
  const erbijTekst = n => n === 1 ? 'Er kwam 1 waarneming bij.' : `Er kwamen ${n} waarnemingen bij.`;

  function teken(melding = ''){
    const code = mijnCode();
    el.innerHTML = code ? `
      <h2>Mijn geheime code</h2>
      <p class="code-groot" aria-label="Je code">${esc(code)}</p>
      <p>Schrijf hem op! Typ hem op een andere computer of telefoon in bij <b>Mijn vogels</b>, dan zie je daar ook al je vogels en je <a href="eigen-vogel.html">eigen vogel</a> en <a href="over-mij.html">Over mij</a>.
         Vertel hem niet aan anderen: met de code kan je lijst veranderd worden.</p>
      <div class="knoppen"><button class="knop klein" type="button" id="code-kopieer">Kopieer mijn code</button>
        <button class="knop klein blauw" type="button" id="code-nu">Nu bijwerken</button>
        <button class="knop klein blauw" type="button" id="code-uit">Code van deze computer halen</button></div>
      <details class="code-zelf" id="code-ander"><summary>Een andere code intypen</summary>
        <form id="code-form">
          <span>Heb je op een andere computer al een code gemaakt? Typ hem hier in. De vogels van deze computer gaan dan mee naar die code.</span>
          <label class="code-vak"><span class="verborgen">Je code</span><input id="code-in" placeholder="bijvoorbeeld blauwe-mees-zingt-417" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
          <div class="knoppen"><button class="knop klein wit-knop" type="button" id="code-plak">Plak mijn code</button><button class="knop klein blauw" type="submit">Gebruik deze code</button></div>
        </form>
      </details>
      <p class="bewaar-melding" id="code-melding" role="status">${melding}</p>` : `
      <h2>Mijn geheime code</h2>
      <p>Met een geheime code zie je je vogels op elke computer en telefoon. Je hoeft geen account te maken.</p>
      <div class="bewaar-stappen">
        <div class="bewaar-stap">
          <b>Ik heb nog geen code</b>
          <span>Je krijgt een code van een paar woorden. Schrijf hem goed op!</span>
          <button class="knop" type="button" id="code-maak">Maak mijn code</button>
          <details class="code-zelf"><summary>Of kies zelf een code</summary>
            <form id="code-zelf-form">
              <span>Minstens 3 woorden met streepjes en een getal, zoals <b>groene-kievit-danst-731</b>. Geen naam of verjaardag: dan is hij te makkelijk te raden.</span>
              <label class="code-vak"><span class="verborgen">Jouw eigen code</span><input id="code-zelf-in" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
              <button class="knop klein blauw" type="submit">Neem deze code</button>
            </form>
          </details>
        </div>
        <form class="bewaar-stap" id="code-form">
          <b>Ik heb al een code</b>
          <label class="code-vak"><span class="verborgen">Je code</span><input id="code-in" placeholder="bijvoorbeeld blauwe-mees-zingt-417" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
          <div class="knoppen"><button class="knop klein wit-knop" type="button" id="code-plak">Plak mijn code</button><button class="knop klein blauw" type="submit">Gebruik mijn code</button></div>
        </form>
      </div>
      <p class="bewaar-melding" id="code-melding" role="status">${melding}</p>`;
    const m = t => { el.querySelector('#code-melding').innerHTML = t; };
    if (code){
      el.querySelector('#code-kopieer').addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(code); m('Gekopieerd! In de app op je beginscherm kan je hem plakken.'); }
        catch { m('Kopiëren lukt hier niet. Schrijf hem op en typ hem over.'); }
      });
      el.querySelector('#code-nu').addEventListener('click', () => { m('Even bijwerken…'); bijwerken().then(r => m(klaarTekst(r)), fout); });
      el.querySelector('#code-uit').addEventListener('click', () => {
        // Over mij en je eigen vogel horen bij de code: nog één keer opsturen en dan van deze computer halen.
        bijwerken(code).then(() => { if (mijnCode() !== code){ vergeetMij(code); vergeetEigen(code); } }, () => {});
        localStorage.removeItem(CODE_OPSLAG); localStorage.removeItem(TIJD_OPSLAG);
        teken('De code is van deze computer gehaald. Je vogels staan er nog wel, en online ook.');
      });
    } else {
      el.querySelector('#code-maak').addEventListener('click', () => start(nieuweCode(), true));
      el.querySelector('#code-zelf-form').addEventListener('submit', e => {
        e.preventDefault();
        const code = netteCode(el.querySelector('#code-zelf-in').value), fout = goedeEigenCode(code);
        if (fout){ m(fout); return; }
        start(code, true, true);
      });
    }
    // Plakken: de iPhone vraagt zelf nog even of het mag. Lijkt het op een code, dan gaan we meteen door.
    el.querySelector('#code-plak').addEventListener('click', async () => {
      const vak = el.querySelector('#code-in');
      let tekst = '';
      try { tekst = await navigator.clipboard.readText(); }
      catch { vak.focus(); m('Plakken lukte niet. Hou je vinger op het vakje en kies <b>Plak</b>, of typ je code.'); return; }
      const geplakt = netteCode(tekst);
      if (geplakt.length > 80 || !/^([a-z]+-){2,}.*\d/.test(geplakt)){ vak.focus(); m('Er is nog geen code gekopieerd. Tik eerst in Safari op <b>Kopieer mijn code</b>, of typ hem hier.'); return; }
      vak.value = geplakt;
      el.querySelector('#code-form').requestSubmit();
    });
    el.querySelector('#code-form').addEventListener('submit', e => {
        e.preventDefault();
        const code = netteCode(el.querySelector('#code-in').value);
        if (code.split('-').length < 3 || code.length < 10){ m('Dat lijkt geen code. Een code is een paar woorden met streepjes en een getal, zoals <b>blauwe-mees-zingt-417</b>.'); return; }
        if (code === mijnCode()){ m('Dat is al de code van deze computer!'); return; }
        start(code, false);
    });
    return m;
  }
  const fout = e => { const m = el.querySelector('#code-melding'); if (m) m.innerHTML = 'Oei, het lukte even niet. Is er internet? Je vogels zijn niet kwijt, probeer het straks nog eens.' + (e ? `<br><small style="font-weight:400">(${esc(String(e.message || e))})</small>` : ''); };
  const klaarTekst = r => !r ? '' : r.erbij > 0 ? 'Gelukt! ' + erbijTekst(r.erbij) : 'Alles is bijgewerkt.';

  function start(code, nieuw, zelf){
    const m = teken('Even bezig…');
    haalOp(code).then(online => {
      if (!nieuw && !online){ m(`Die code ken ik niet. Kijk nog eens goed of hij precies klopt: <b>${esc(code)}</b>`); return; }
      if (nieuw && online && zelf){ m('Die code is al bezet. Verzin een andere!'); return; }
      if (nieuw && online){ start(nieuweCode(), true); return; } // heel toevallig al bezet: andere code
      localStorage.setItem(CODE_OPSLAG, code);
      // Een nieuwe code krijgt de Over mij-pagina die je zonder code al had. Een code die al bestaat houdt zijn eigen pagina.
      const mij = nieuw && leesMij('');
      if (mij) bewaarMij(mij, code);
      // Je eigen vogel gaat mee, behalve als er bij de code al een vogel hoort.
      const eigen = !online?.eigen && !leesEigen(code) && leesEigen('');
      if (eigen) zetEigen(eigen, code);
      return bijwerken(code).then(r => {
        if (mij) vergeetMij('');
        if (eigen) vergeetEigen('');
        teken(nieuw ? 'Je code is klaar! Schrijf hem nu meteen op.' : 'Gelukt! ' + (r.erbij > 0 ? erbijTekst(r.erbij) : 'Je lijst was al compleet.'));
        el.scrollIntoView({ behavior: 'smooth', block: 'start' }); // het blok werd korter: laat zien dat het gelukt is
      });
    }).catch(e => { localStorage.removeItem(CODE_OPSLAG); teken(); fout(e); });
  }

  teken();
  // Via de knop op de voorpagina (#code-blok): het blok was eerst verborgen, dus zelf erheen scrollen.
  if (location.hash === '#code-blok' || location.hash === '#code-in'){
    requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    el.classList.add('opgelicht'); setTimeout(() => el.classList.remove('opgelicht'), 2500);
    if (location.hash === '#code-in'){ const d = el.querySelector('#code-ander'); if (d) d.open = true; setTimeout(() => el.querySelector('#code-in')?.focus({ preventScroll: true }), 400); }
  }
  if (mijnCode()) bijwerken().then(r => { if (r && r.erbij > 0) teken('Bijgewerkt van je andere computer! ' + erbijTekst(r.erbij)); }, () => {});
}

// Een app op het beginscherm blijft soms dagen open staan zonder te laden. Kom je terug, dan halen we de lijst weer op.
let laatstBijgewerkt = Date.now();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !mijnCode() || Date.now() - laatstBijgewerkt < 120000) return;
  laatstBijgewerkt = Date.now();
  bijwerken().catch(() => {});
});

// Op pagina's zonder het blok (zoals Mijn kaart) toch even bijwerken.
if (!document.getElementById('code-blok') && mijnCode()) bijwerken().catch(() => {});
