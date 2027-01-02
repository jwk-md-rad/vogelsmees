// Vogels zoeken op naam, overal op dezelfde manier: bij Soorten, op de voorpagina en in het formulier op Mijn vogels.
// Kent bijnamen ("Vlaamse gaai"), let niet op spaties en streepjes ("ijs vogel") en vindt ook een naam met een typfoutje.
// Laad dit bestand na vogels, soorten, meer, zeldzaam en families.

// Andere woorden die kinderen (en hun ouders) gebruiken.
const BIJNAMEN = {
  'indische-gans': ['streepkopgans'], 'casarca': ['oranje gans', 'oranje eend', 'roestgans'], 'kleine-alk': ['alkje'], 'zwarte-zwaan': ['australische zwaan'],
  'huismus': ['mus'], 'stadsduif': ['postduif', 'rotsduif'], 'winterkoning': ['winterkoninkje'], 'zwarte-kraai': ['kraai'], 'gaai': ['vlaamse gaai'], 'merel': ['zwarte lijster'],
  'putter': ['distelvink'], 'visdief': ['visdiefje'], 'europese-kanarie': ['kanarie'], 'halsbandparkiet': ['parkiet', 'papegaai'], 'meerkoet': ['koet'],
  'roodborst': ['roodborstje'], 'kleine-karekiet': ['karekiet'], 'cettis-zanger': ['cetti'], 'kokmeeuw': ['kapmeeuw'], 'knobbelzwaan': ['witte zwaan'],
  'wilde-eend': ['woerd'], 'kraanvogel': ['kraan'], 'ooievaar': ['eiber'], 'roze-pelikaan': ['pelikaan'], 'zwarte-roodstaart': ['roodstaart'], 'torenvalk': ['biddende valk'],
  'patrijs': ['patrijzen'], 'bankivahoen': ['kip', 'haan', 'kamhoen', 'rode kamhoen', 'oerkip', 'bankivahoenders', 'kippen'], 'roek': ['roeken']
};

// Hoeveel letters zijn er anders?
function letterAfstand(a, b){
  if (Math.abs(a.length - b.length) > 2) return 9;
  let r = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++){
    const n = [i];
    for (let j = 1; j <= b.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    r = n;
  }
  return r[b.length];
}

const zoekVogels = (function () {
  const vast = t => schoon(t).replace(/[^a-z0-9]+/g, '');
  const kaarten = new Map();
  function kaart(v){
    let k = kaarten.get(v.id);
    if (!k){
      const f = typeof familieVan === 'function' ? familieVan(v) : null;
      k = { naam: vast(v.naam), woorden: schoon(v.naam).split(/[^a-z0-9]+/), bij: (BIJNAMEN[v.id] || []).map(vast), familie: f ? schoon(f.naam).split(/[^a-z0-9]+/) : [], latijn: vast(v.latijn), latijnW: schoon(v.latijn).split(/\s+/) };
      kaarten.set(v.id, k);
    }
    return k;
  }
  // Hoe goed past deze vogel? Laag is goed, 9 is niet.
  function past(k, q){
    if (k.naam === q || k.bij.includes(q)) return 0;
    if (k.naam.indexOf(q) === 0) return 1;
    if (k.woorden.some(w => w.indexOf(q) === 0) || k.naam.slice(-q.length) === q) return 2;
    if (k.naam.includes(q) || k.bij.some(b => b.indexOf(q) === 0)) return 3;
    if (q.length > 2 && k.familie.some(w => w.indexOf(q) === 0)) return 4;
    if (q.length > 3 && (k.latijn.indexOf(q) === 0 || k.latijnW.some(w => w.indexOf(q) === 0))) return 5;
    return 9;
  }
  // "bijna zeldzaam" of "heel gewoon" getypt? Dan alle vogels met dat labeltje.
  function metLabel(q, lijst){
    const zoekIn = (namen, veld) => { const n = Object.keys(namen).find(k => vast(namen[k]) === q); return n ? lijst.filter(v => v[veld] === +n) : null; };
    return (typeof VOGELTJES_NAMEN === 'object' && zoekIn(VOGELTJES_NAMEN, 'vogeltjes')) || (typeof NIVEAUS === 'object' && zoekIn(NIVEAUS, 'niveau')) || null;
  }
  // Geeft de gevonden vogels, de beste eerst. `gegokt` staat aan als er een typfoutje in zat.
  return function (tekst, lijst = ALLE_VOGELS){
    const q = vast(tekst);
    if (!q) return { vogels: lijst.slice(), gegokt: false };
    const label = metLabel(q, lijst);
    if (label) return { vogels: label, gegokt: false, label: true };
    const sorteer = l => l.sort((a, b) => a.s - b.s || a.i - b.i).map(x => x.v);
    const goed = lijst.map((v, i) => ({ v, i, s: past(kaart(v), q) })).filter(x => x.s < 9);
    if (goed.length) return { vogels: sorteer(goed), gegokt: false };
    if (q.length < 4) return { vogels: [], gegokt: false };
    const mag = q.length > 7 ? 2 : 1;
    const bijna = lijst.map((v, i) => { const k = kaart(v); return { v, i, s: Math.min(...[k.naam].concat(k.woorden.filter(w => w.length > 3), k.bij).map(n => letterAfstand(q, n))) }; }).filter(x => x.s <= mag);
    return { vogels: sorteer(bijna), gegokt: bijna.length > 0 };
  };
})();

// Onder het zoekveld meteen laten zien wat er gevonden is (op de telefoon staan de kaartjes ver naar beneden).
function zoekHint(veld, vogels, naar){
  const form = veld.closest('form'); let el = form.nextElementSibling;
  if (!el || !el.classList.contains('zoek-hint')){ el = document.createElement('div'); el.className = 'zoek-hint'; el.setAttribute('aria-live', 'polite'); form.insertAdjacentElement('afterend', el); }
  el.hidden = !vogels; if (!vogels) return;
  el.innerHTML = vogels.length ? vogels.slice(0, 3).map(v => `<button type="button" class="chip" data-open="${v.id}">${miniFoto(v)}${esc(v.naam)}</button>`).join('') + (vogels.length > 3 ? `<button type="button" class="chip" data-naar>Alle ${vogels.length} ↓</button>` : '')
    : nietGevonden(veld.value);
  el.onclick = e => { if (e.target.closest('[data-naar]')) naar.scrollIntoView({ behavior: 'smooth' }); };
}
function nietGevonden(tekst){ return `<p class="leeg">Die naam ken ik niet. <a href="vraag.html?q=${encodeURIComponent('Ik zag een ' + String(tekst).trim())}">Vraag het de koolmees!</a></p>`; }
