// Maakt topspot.json: op welke vogelplekken in Nederland zijn de afgelopen 48 uur de meeste soorten gemeld?
// Bron: eBird (api.ebird.org). Gebruik: EBIRD_KEY=... node tools/topspot.mjs uitvoer.json
// Alleen openbare vogelplekken (hotspots). Plekken die iemand zelf invoerde (vaak een huis of tuin) en namen van vogelaars gaan er nooit in.
import { writeFile } from 'node:fs/promises';

const PROVINCIES = ['NL-DR', 'NL-FL', 'NL-FR', 'NL-GE', 'NL-GR', 'NL-LI', 'NL-NB', 'NL-NH', 'NL-OV', 'NL-UT', 'NL-ZE', 'NL-ZH'];
const UREN = 48, MAX_PLEKKEN = 60;
const BASIS = process.env.EBIRD_BASIS || 'https://api.ebird.org/v2';
const sleutel = process.env.EBIRD_KEY, uitvoer = process.argv[2];
if (!sleutel || !uitvoer) { console.error('Nodig: EBIRD_KEY en een bestandsnaam.'); process.exit(1); }

async function haal(pad){
  for (let poging = 1; ; poging++) {
    const r = await fetch(BASIS + pad, { headers: { 'X-eBirdApiToken': sleutel } });
    if (r.ok) return r.json();
    if (poging === 3 || (r.status < 500 && r.status !== 429)) throw new Error(`eBird gaf ${r.status} op ${pad}`);
    await new Promise(k => setTimeout(k, 2000 * poging));
  }
}

// eBird geeft tijden in Nederlandse kloktijd, zonder tijdzone: '2026-12-25 09:30', of alleen een datum.
const klok = d => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam', dateStyle: 'short', timeStyle: 'short' }).format(d);
const nu = new Date(), grens = klok(new Date(nu - UREN * 36e5));
// Zonder tijd weten we alleen de dag; dan telt de melding mee als die dag nog deels binnen de 48 uur valt.
const opTijd = obsDt => obsDt.length > 10 ? obsDt >= grens : obsDt >= grens.slice(0, 10);

// 1. Alle lijstjes van vandaag, gisteren en eergisteren, per provincie. Zo vinden we de plekken met veel soorten.
const dagen = [...new Set([0, 24, 48].map(u => klok(new Date(nu - u * 36e5)).slice(0, 10)))];
const plekken = new Map();
for (const p of PROVINCIES) for (const dag of dagen) {
  const [j, m, d] = dag.split('-').map(Number);
  for (const l of await haal(`/product/lists/${p}/${j}/${m}/${d}?maxResults=200`)) {
    if (!l.loc?.isHotspot) continue;
    const id = l.loc.locId, plek = plekken.get(id) || { id, naam: l.loc.name, lat: l.loc.latitude, lng: l.loc.longitude, provincie: p, meeste: 0 };
    plek.meeste = Math.max(plek.meeste, l.numSpecies || 0);
    plekken.set(id, plek);
  }
}

// 2. Voor de beste kandidaten: welke verschillende soorten zijn er echt gemeld?
const uit = [];
for (const plek of [...plekken.values()].sort((a, b) => b.meeste - a.meeste).slice(0, MAX_PLEKKEN)) {
  const soorten = new Map();
  for (const w of await haal(`/data/obs/${plek.id}/recent?back=3&cat=species&sppLocale=nl`)) {
    if (opTijd(w.obsDt)) soorten.set(w.speciesCode, { naam: w.comName, latijn: w.sciName, wanneer: w.obsDt });
  }
  if (!soorten.size) continue;
  const { meeste, ...rest } = plek;
  uit.push({ ...rest, soorten: [...soorten.values()].sort((a, b) => a.naam.localeCompare(b.naam, 'nl')) });
}
if (!uit.length) throw new Error('Geen enkele plek gevonden; het oude bestand blijft staan.');
uit.sort((a, b) => b.soorten.length - a.soorten.length);
await writeFile(uitvoer, JSON.stringify({ gemaakt: nu.toISOString(), uren: UREN, bron: 'eBird', plekken: uit }));
console.log(`${uit.length} plekken; beste: ${uit[0].naam} met ${uit[0].soorten.length} soorten`);
