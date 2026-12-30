// Maakt topspot/1.json t/m 12.json: op welke plekken zijn in die maand de meeste vogelsoorten gemeld, in de jaren hieronder?
// Bron: Observation.org (waarneming.nl) via GBIF, https://doi.org/10.15468/5nilie, CC BY-NC 4.0. Geen sleutel nodig.
// Gebruik: node tools/topspot.mjs           (alle maanden, duurt ongeveer een kwartier)
//          node tools/topspot.mjs 12 1      (alleen deze maanden)
//          node tools/topspot.mjs aanvullen (alleen havik en kleine plevier erbij zetten)
// Eén keer per jaar opnieuw draaien, met nieuwe JAREN, is genoeg.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const JAREN = [2021, 2025], KANDIDATEN = 450, TEGELIJK = 5;
const MIN_MELDINGEN = 3;   // een soort telt mee vanaf 3 meldingen, zodat één vergissing of toevalstreffer niet telt
const MIN_KM = 3;          // van plekken vlak bij elkaar blijft alleen de beste over
const NIET = ['Amsterdam - Airport Schiphol']; // daar kun je niet gaan vogelen
const API = 'https://api.gbif.org/v1';
const BASIS = `datasetKey=8a863029-f435-446a-821e-275f4f641165&country=NL&classKey=212&year=${JAREN.join(',')}&limit=0`;

async function haal(url){
  for (let poging = 1; ; poging++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (r.ok) return await r.json();
      if (r.status < 500 && r.status !== 429) throw Object.assign(new Error(`${r.status} op ${url}`), { stop: true });
    } catch (e) { if (e.stop || poging >= 6) throw e; }
    if (poging >= 6) throw new Error('GBIF antwoordt niet: ' + url);
    await new Promise(k => setTimeout(k, 1500 * poging * poging));
  }
}
async function samen(lijst, doe){
  const uit = []; let i = 0;
  await Promise.all(Array.from({ length: TEGELIJK }, async () => { while (i < lijst.length) { const n = i++; uit[n] = await doe(lijst[n]); } }));
  return uit;
}
const tellingen = (d, veld) => (d.facets.find(f => f.field === veld)?.counts || []).map(c => [c.name, c.count]);

const km = (a, b) => Math.hypot((a.lat - b.lat) * 111.2, (a.lng - b.lng) * 111.2 * Math.cos(a.lat * Math.PI / 180));

// De coördinaten zijn bij GBIF afgerond naar de linkeronderhoek van een vak van 0,05 graad. We nemen het midden van de vakken.
function midden(rijen){
  const totaal = rijen.reduce((s, [, n]) => s + n, 0), waarden = rijen.map(([w]) => +w);
  return { waar: rijen.reduce((s, [w, n]) => s + (+w + .025) * n, 0) / totaal, breed: Math.max(...waarden) - Math.min(...waarden) };
}

const namen = new Map();
async function soortNaam(key){
  if (!namen.has(key)) namen.set(key, (async () => {
    const [s, v] = await Promise.all([haal(`${API}/species/${key}`), haal(`${API}/species/${key}/vernacularNames?limit=200`)]);
    const nl = v.results.filter(x => x.language === 'nld').map(x => x.vernacularName);
    return { latijn: s.canonicalName || s.scientificName || '', naam: nl[0] || s.canonicalName || s.scientificName };
  })());
  return namen.get(key);
}

// Havik en kleine plevier kregen bij Observation.org een nieuwe wetenschappelijke naam. GBIF kent die nog niet en zet ze alleen onder het geslacht,
// zonder speciesKey. Van allebei die geslachten leeft er hier maar één soort, dus we tellen het geslacht. (Gezien op 30 dec 2026.)
const ZONDER_KEY = [{ geslacht: 3242735, naam: 'Havik', latijn: 'Accipiter gentilis' }, { geslacht: 2480339, naam: 'Kleine plevier', latijn: 'Charadrius dubius' }];
async function vulAan(d){
  for (const s of ZONDER_KEY) {
    if (d.soorten.some(x => x[1] === s.latijn)) continue;
    const per = new Map();
    for (const [naam, n] of tellingen(await haal(`${API}/occurrence/search?${BASIS}&month=${d.maand}&taxonKey=${s.geslacht}&facet=locality&facetLimit=6000`), 'LOCALITY')) {
      const kort = naam.split(' - ').slice(0, 2).join(' - '); per.set(kort, (per.get(kort) || 0) + n);
    }
    const nr = d.soorten.push([s.naam, s.latijn]) - 1;
    d.plekken.forEach(p => { if ((per.get(p.naam) || 0) >= MIN_MELDINGEN) p.soorten.push(nr); });
  }
  d.plekken.sort((a, b) => b.soorten.length - a.soorten.length);
  return d;
}

await mkdir('topspot', { recursive: true });
if (process.argv[2] === 'aanvullen') { // alleen de soorten uit ZONDER_KEY in de bestaande bestanden zetten
  await Promise.all([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(async m => {
    const d = await vulAan(JSON.parse(await readFile(`topspot/${m}.json`, 'utf8')));
    await writeFile(`topspot/${m}.json`, JSON.stringify(d));
    console.log(m, ZONDER_KEY.map(s => s.naam + ': ' + d.plekken.filter(p => p.soorten.includes(d.soorten.findIndex(x => x[1] === s.latijn))).length + ' plekken').join(', '));
  }));
  process.exit(0);
}
const maanden = process.argv.length > 2 ? process.argv.slice(2).map(Number) : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
for (const maand of maanden) {
  const m = `${API}/occurrence/search?${BASIS}&month=${maand}`;
  // Grote gebieden zijn opgeknipt ('Brouwersdam - Noordzeezijde - Spuisluis e.o.'). Die stukken tellen we samen op de eerste twee delen.
  const groepen = new Map();
  for (const [naam, n] of tellingen(await haal(`${m}&facet=locality&facetLimit=6000`), 'LOCALITY')) {
    const kort = naam.split(' - ').slice(0, 2).join(' - ');
    if (NIET.includes(kort)) continue;
    const g = groepen.get(kort) || { naam: kort, n: 0, delen: [] };
    g.n += n; if (g.delen.length < 40) g.delen.push(naam);
    groepen.set(kort, g);
  }
  const kandidaten = [...groepen.values()].sort((a, b) => b.n - a.n).slice(0, KANDIDATEN);
  const plekken = (await samen(kandidaten, async ({ naam, delen }) => {
    const d = await haal(`${m}&${delen.map(x => 'locality=' + encodeURIComponent(x)).join('&')}&facet=speciesKey&facet=decimalLatitude&facet=decimalLongitude&facetLimit=600`);
    const lat = tellingen(d, 'DECIMAL_LATITUDE'), lng = tellingen(d, 'DECIMAL_LONGITUDE');
    if (!lat.length || !lng.length) return null;
    const b = midden(lat), l = midden(lng);
    if (b.breed > .11 || l.breed > .16) return null; // een hele gemeente is geen plek
    return { naam, lat: +b.waar.toFixed(3), lng: +l.waar.toFixed(3), soorten: tellingen(d, 'SPECIES_KEY').filter(x => x[1] >= MIN_MELDINGEN).map(x => x[0]) };
  })).filter(Boolean).sort((a, b) => b.soorten.length - a.soorten.length);

  const over = [];
  for (const p of plekken) if (!over.some(q => km(p, q) < MIN_KM)) over.push(p);

  // Kruisingen ('Anser anser x Branta canadensis') zijn geen soort, dus die gaan eruit.
  const keys = [...new Set(over.flatMap(p => p.soorten))], info = await samen(keys, soortNaam);
  const echt = keys.map((k, i) => [k, info[i]]).filter(x => !x[1].latijn.includes(' x ')), nr = new Map(echt.map(([k], i) => [k, i]));
  const soorten = echt.map(([, s]) => [s.naam[0].toUpperCase() + s.naam.slice(1), s.latijn]);
  over.forEach(p => { p.soorten = p.soorten.filter(k => nr.has(k)).map(k => nr.get(k)); });
  over.sort((a, b) => b.soorten.length - a.soorten.length);
  await writeFile(`topspot/${maand}.json`, JSON.stringify(await vulAan({ maand, jaren: JAREN, soorten, plekken: over })));
  console.log(maand, over.length, 'plekken;', over.slice(0, 6).map(p => `${p.naam} (${p.soorten.length})`).join(', '));
}
