// Zoekt een getypte plek op ("bij oma in Zwolle", "Vondelpark") en geeft de plek op de kaart terug.
// De lijst met plaatsen, wijken, parken, natuurgebieden en meren staat in js/plaatsen.json, bij de site zelf.
// Wat je typt gaat dus nergens heen: het opzoeken gebeurt in de browser. Lijst opnieuw maken: tools/plaatsen.py.

const zoekPlaats = (function () {
  let index = null, bezig = null;
  const vast = t => schoon(t).replace(/[^a-z0-9]+/g, '');
  const woordenVan = t => schoon(String(t || '').replace(/-/g, ' ')).split(/[^a-z0-9]+/).filter(Boolean);
  const km = (a, b) => Math.hypot((a.lat - b.lat) * 111.2, (a.lng - b.lng) * 68);

  // Gewone woorden die toevallig ook ergens een plaats, park of plas zijn. Die zeggen niet waar het was.
  const GEWOON = new Set(('achtertuin voortuin tuin tuintje balkon dak huis thuis school schoolplein plein speeltuin speelplaats straat weg pad fietspad laan dijk brug sloot slootje gracht kanaal vaart rivier beek ' +
    'water meer meertje plas plasje vijver ven poel zee strand duin duinen eiland haven bos bosje bosrand woud hei heide veld velden weiland weide wei akker polder park parkje natuurpark natuurgebied kasteel boerderij manege camping ' +
    'kerk station winkel sportveld voetbalveld zwembad kinderboerderij dierentuin begraafplaats volkstuin moestuin opa oma vader moeder papa mama tante oom vriend buren buurt wijk dorp stad centrum noord oost zuid west ' +
    'hier daar ergens buiten boven onder achter voor naast langs links rechts midden hoek rand hoog laag klein groot grote kleine oude nieuwe witte zwarte groene rode blauwe een twee drie vier vijf zes elf best heel echt made eten horst zand berg dam hout broek stal ' +
    'boom bomen toren molen raam uitkijktoren vogelhut kijkhut hut nest nestkast voederplank vakantie uitje wandeling onderweg auto trein fiets golfbaan terrein recreatiegebied recreatieplas bungalowpark vakantiepark de het in op bij aan te').split(' '));
  // Een heel land of een hele provincie is te groot voor een speldje. (Utrecht en Groningen zijn ook een stad.)
  const TE_GROOT = new Set('drenthe flevoland friesland fryslan gelderland limburg noordbrabant brabant noordholland overijssel zeeland zuidholland nederland belgie duitsland frankrijk spanje italie engeland denemarken zweden noorwegen oostenrijk zwitserland portugal griekenland turkije marokko amerika afrika ijsland ierland schotland'.split(' '));
  const LIDWOORD = new Set(['de', 'het', 't', 'een', 'mijn', 'ons', 'onze', 'zijn', 'haar', 'hun', 'jouw']);
  const VOORZETSEL = new Set(['in', 'bij', 'te', 'op', 'van', 'naar', 'uit', 'nabij', 'rond', 'vlakbij']);
  const PROVINCIES = { drenthe: 1, flevoland: 1, friesland: 1, gelderland: 1, limburg: 1, noordbrabant: 1, brabant: 1, noordholland: 1, overijssel: 1, zeeland: 1, zuidholland: 1 };

  function bouw(d){
    index = new Map();
    d.plaatsen.forEach(r => {
      const p = { naam: r[0], lat: r[1], lng: r[2], bij: d.bij[r[3]], gewicht: r[4], zoom: r[5] };
      const sleutels = new Set([vast(p.naam)]), kaal = woordenVan(p.naam);
      // "De Biesbosch" en "Nationaal Park De Hoge Veluwe" vind je ook als "Biesbosch" en "Hoge Veluwe".
      while (kaal.length > 1 && ['de', 'het', 't', 'nationaal', 'natuurpark', 'natuurgebied', 'natuurreservaat', 'landgoed', 'recreatiegebied'].includes(kaal[0]) || (kaal.length > 2 && kaal[0] === 'park')){
        kaal.shift(); sleutels.add(kaal.join(''));
      }
      sleutels.forEach(s => { if (s.length > 1){ const l = index.get(s); if (l) l.push(p); else index.set(s, [p]); } });
    });
  }

  // Alle stukjes tekst die een plek kunnen zijn, langste eerst en zonder overlap.
  function stukken(w){
    const uit = [], bezet = [];
    for (let n = Math.min(w.length, 7); n > 0; n--) for (let i = 0; i + n <= w.length; i++){
      if (bezet.some(b => i < b[1] && i + n > b[0])) continue;
      const deel = w.slice(i, i + n), sleutel = deel.join('');
      let lijst = index.get(sleutel);
      if (!lijst || TE_GROOT.has(sleutel) || deel.every(x => GEWOON.has(x) || /^\d+$/.test(x))) continue;
      if (n < w.length){
        const ervoor = w[i - 1];
        // "bij de buren" is niet het plaatsje Buren, "in het Vondelpark" wel het park.
        if (n === 1 && LIDWOORD.has(ervoor)) lijst = lijst.filter(p => woordenVan(p.naam)[0] === ervoor || p.gewicht === 6 || /park|bos|plas|duin|heide|veen|meer|polder|wijk|buurt|broek|waard|zoo|artis|vlakte/.test(sleutel));
        // Heel kleine plekjes alleen met "in" of "bij" ervoor, anders wordt elk woord een gehucht.
        else if (n === 1 && !VOORZETSEL.has(ervoor)) lijst = lijst.filter(p => p.gewicht > 2 || sleutel.length > 7);
      }
      if (!lijst.length) continue;
      bezet.push([i, i + n]); uit.push({ lijst, sleutel, i });
    }
    return uit;
  }

  // Zoek de beste plek. `buurt` is waar je meestal kijkt: bij twee plekken met dezelfde naam wint die in de buurt.
  function zoek(tekst, buurt){
    if (!index) return null;
    const w = woordenVan(tekst);
    if (!w.length || w.every(x => GEWOON.has(x))) return null;
    const alle = stukken(w); if (!alle.length) return null;
    const punten = p => p.gewicht + (buurt && km(p, buurt) < 25 ? 6 : 0);
    let keuze = null;
    // Staat er ook een stad of provincie bij ("Vondelpark Amsterdam", "Bergen Limburg")? Dan de plek die daarbij hoort.
    alle.forEach(a => alle.forEach(b => {
      if (a === b) return;
      const stad = b.lijst.filter(p => p.gewicht >= 5).sort((x, y) => punten(y) - punten(x))[0];
      if (!stad) return;
      a.lijst.forEach(p => { const d = km(p, stad); if (p !== stad && d < 12 && p.gewicht < stad.gewicht + 2 && (!keuze || d < keuze.d)) keuze = { p, d, alle: [p] }; });
    }));
    if (!keuze) alle.forEach(a => w.forEach((x, i) => {
      const prov = PROVINCIES[x] ? x : PROVINCIES[x + (w[i + 1] || '')] ? x + w[i + 1] : x === 'nh' ? 'noordholland' : x === 'zh' ? 'zuidholland' : x === 'nb' ? 'noordbrabant' : '';
      if (!prov || keuze) return;
      const p = a.lijst.filter(q => vast(q.bij).includes(prov)).sort((q, r) => r.gewicht - q.gewicht)[0];
      if (p) keuze = { p, alle: [p] };
    }));
    if (!keuze){
      const a = alle.map(s => ({ s, p: s.lijst.slice().sort((x, y) => punten(y) - punten(x))[0] })).sort((x, y) => punten(y.p) - punten(x.p))[0];
      keuze = { p: a.p, alle: a.s.lijst.slice().sort((x, y) => punten(y) - punten(x)) };
    }
    // Andere plekken met dezelfde naam, om uit te kiezen als het de verkeerde is.
    const al = new Set([keuze.p.naam + keuze.p.bij]);
    return { plek: keuze.p, anders: keuze.alle.filter(p => { const s = p.naam + p.bij, nieuw = !al.has(s) && p.bij; al.add(s); return nieuw && km(p, keuze.p) > 5; }).slice(0, 3) };
  }

  // Bijna goed getypt ("Zwole")? Geeft een voorstel. Zoekt alleen op de hele tekst.
  function bijna(tekst, buurt){
    const q = vast(tekst); if (!index || q.length < 5 || TE_GROOT.has(q) || woordenVan(tekst).some(x => GEWOON.has(x))) return null;
    let beste = null;
    index.forEach((l, s) => {
      if (s[0] !== q[0] || Math.abs(s.length - q.length) > 1) return;
      const p = l.find(x => x.gewicht >= 4); if (!p || letterAfstand(s, q) > 1) return;
      const n = p.gewicht + (buurt && km(p, buurt) < 25 ? 6 : 0);
      if (!beste || n > beste.n) beste = { p, n };
    });
    return beste && beste.p;
  }

  return {
    laad(){
      if (!bezig) bezig = fetch('js/plaatsen.json?v=63').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(bouw).catch(() => { bezig = null; });
      return bezig;
    },
    klaar: () => !!index, zoek, bijna, _bouw: bouw
  };
})();
