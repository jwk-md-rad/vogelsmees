// De vraagbaak: "Vraag het de koolmees". Geen AI-model en geen server: alles gebeurt op het apparaat zelf.
// Een vraag wordt ontleed (over welke vogel gaat het, en wat wil je weten?) en het antwoord komt uit de lijsten
// van de site en uit js/vraagfeiten.js. Weet hij het niet, dan zegt hij dat eerlijk. Hij verzint nooit iets.
// Laad dit bestand na vogels, soorten, meer, zeldzaam, families, geluiden, weetjes, seizoenen, vraagfeiten en meer-antwoorden.
// Een nieuwe soort werkt meteen mee; feiten over grootte, eten en nest zet je in js/vraagfeiten.js,
// een Engelse naam, spanwijdte of uitleg van de naam in js/meer-antwoorden.js.

const vraagbaak = (function () {
  // ---- Kleine hulpjes ----
  const plat = t => schoon(t).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const kiesUit = (lijst, n) => lijst.slice(0, n);
  const opsomming = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' en ' + l[l.length - 1];
  const hoofd = t => t.charAt(0).toUpperCase() + t.slice(1);
  const getal = n => String(n).replace('.', ',');
  const feit = v => FEITEN[v.id] || {};
  const HET = HET_VOGEL, klein = kleineNaam, de = deVogel; // uit vogels.js
  const De = v => hoofd(de(v));
  const zin = t => /[.!?]$/.test(t) ? t : t + '.';
  // Plaatsnamen houden hun hoofdletter, de rest wordt klein omdat het midden in een zin komt.
  const kleineLetter = t => /^(Oostvaarders|Limburg|Veluwe|Drenthe|Wadden|Zeeland|Noordzee|Nederland|Friesland|Flevoland|IJ)/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);

  // ---- Welke vogel? ----
  function meervouden(w){
    const uit = [w, w + 's', w + 'en', w + 'n', w + 'je', w + 'tje', w + 'jes', w + 'tjes', w + w.slice(-1) + 'en'];
    const m = w.match(/^(.*?)(aa|ee|oo|uu)([a-z])$/), kort = m ? m[1] + m[2][0] + m[3] : w;
    [w, kort].forEach(x => { uit.push(x + 'en'); if (/s$/.test(x)) uit.push(x.slice(0, -1) + 'zen'); if (/f$/.test(x)) uit.push(x.slice(0, -1) + 'ven'); });
    return uit;
  }
  // Bijnamen staan in js/zoeken.js.
  const NAMEN = [];
  ALLE_VOGELS.forEach(v => {
    [v.naam].concat(BIJNAMEN[v.id] || []).forEach(naam => {
      const n = plat(naam), i = n.lastIndexOf(' ') + 1;
      new Set(meervouden(n.slice(i))).forEach(m => {
        const vol = n.slice(0, i) + m;
        NAMEN.push([vol, v]);
        if (i) NAMEN.push([vol.replace(/ /g, ''), v]);
      });
    });
    if (v.latijn) NAMEN.push([plat(v.latijn), v]);
  });
  NAMEN.sort((a, b) => b[0].length - a[0].length);

  // Woorden voor een hele groep: "uil", "meeuwen". Welke soorten horen erbij?
  const eindigt = (...e) => v => e.some(x => plat(v.naam).endsWith(x));
  const fam = (...l) => v => { const f = familieVan(v); return !!f && l.includes(f.latijn); };
  const GROEPSWOORDEN = [
    ['uil', 'uilen', fam('Strigidae', 'Tytonidae')], ['mees', 'mezen', fam('Paridae')], ['eend', 'eenden', v => fam('Anatidae')(v) && !eindigt('gans', 'zwaan')(v)],
    ['gans', 'ganzen', eindigt('gans')], ['zwaan', 'zwanen', eindigt('zwaan')], ['specht', 'spechten', fam('Picidae')], ['zwaluw', 'zwaluwen', fam('Hirundinidae')],
    ['meeuw', 'meeuwen', eindigt('meeuw')], ['reiger', 'reigers', fam('Ardeidae')], ['duif', 'duiven', fam('Columbidae')], ['kraaiachtige', 'kraaiachtigen', fam('Corvidae')],
    ['valk', 'valken', fam('Falconidae')], ['kiekendief', 'kiekendieven', eindigt('kiekendief')], ['lijster', 'lijsters', fam('Turdidae')], ['stern', 'sterns', v => eindigt('stern')(v) || v.id === 'visdief'],
    ['plevier', 'plevieren', eindigt('plevier')], ['strandloper', 'strandlopers', eindigt('strandloper')], ['ruiter', 'ruiters', eindigt('ruiter')], ['gors', 'gorzen', eindigt('gors')],
    ['pieper', 'piepers', eindigt('pieper')], ['kwikstaart', 'kwikstaarten', eindigt('kwikstaart')], ['snip', 'snippen', v => eindigt('snip')(v) || v.id === 'bokje'], ['wouw', 'wouwen', eindigt('wouw')],
    ['leeuwerik', 'leeuweriken', eindigt('leeuwerik')], ['zaagbek', 'zaagbekken', eindigt('zaagbek')], ['klauwier', 'klauwieren', fam('Laniidae')], ['arend', 'arenden', eindigt('arend')], ['gier', 'gieren', eindigt('gier')],
    ['adelaar', 'adelaars', eindigt('arend')], ['havikachtige', 'havikachtigen', fam('Accipitridae')], ['kuikendief', 'kuikendieven', eindigt('kiekendief')],
    ['roofvogel', 'roofvogels', fam('Accipitridae', 'Falconidae', 'Pandionidae')], ['zangvogel', 'zangvogels', v => ['tuin', 'bos'].includes(v.groep) && !fam('Columbidae', 'Corvidae', 'Picidae', 'Psittaculidae', 'Cuculidae')(v)],
    ['watervogel', 'watervogels', v => v.groep === 'water'], ['weidevogel', 'weidevogels', v => ['grutto', 'kievit', 'tureluur', 'scholekster', 'wulp', 'kemphaan', 'veldleeuwerik', 'graspieper', 'gele-kwikstaart', 'watersnip', 'slobeend', 'zomertaling'].includes(v.id)],
    ['tuinvogel', 'tuinvogels', v => v.groep === 'tuin']
  ];

  const afstand = letterAfstand; // uit js/zoeken.js
  // Gewone woorden die geen verkeerd getypte vogel zijn.
  const GEWOON = new Set('vogel vogels waarom wanneer hoeveel hoelang welke andere eieren groot groter grootste klein kleiner kleinste winter zomer herfst lente voorjaar najaar water tuinen stad steden dorpen bomen boom zingen zingt vliegen vliegt slapen slaapt drinken komen komt leven leeft wonen woont zwemmen duiken snelste sneller zwaarste langste oudste mooiste nesten broeden broedt jongen kuikens kleur kleuren poten snavel staart vleugels verschil tussen nederland vandaag morgen buiten weiland trekken trekvogel zeldzaam familie geluid plaatje foto mannetje vrouwtje mannetjes vrouwtjes meren plassen vijvers sloten worden wordt kunnen krijgen hebben moeten kopen geven nemen lopen rennen maken zitten staan bouwen zoeken kijken zoals altijd soms groep jonge moeder vader kinderen bestaan gebeurt'.split(' '));

  function vindVogels(q){
    let rest = ' ' + q + ' ';
    const uit = [];
    for (const [naam, v] of NAMEN){
      const i = rest.indexOf(' ' + naam + ' ');
      if (i < 0) continue;
      if (!uit.some(x => x.v === v)) uit.push({ v, i });
      rest = rest.slice(0, i + 1) + '#'.repeat(naam.length) + rest.slice(i + 1 + naam.length);
    }
    const groepen = [];
    GROEPSWOORDEN.forEach(([een, meer, test]) => {
      const m = rest.match(new RegExp(' (' + een + '|' + meer + '|' + een + '(?:je|tje)s?|' + een + 's) '));
      if (m) groepen.push({ een, meer, meervoud: m[1] !== een, i: m.index, lijst: ALLE_VOGELS.filter(test) });
    });
    let gegokt = false;
    if (!uit.length && !groepen.length && !uiterlijkZoeken(q)){
      // Typfoutje? Vergelijk losse woorden en woordparen met alle namen.
      const w = q.split(' '); let beste = null;
      for (let i = 0; i < w.length; i++) for (let n = 1; n <= 3 && i + n <= w.length; n++){
        const stuk = w.slice(i, i + n).join('');
        if (stuk.length < 5 || w.slice(i, i + n).some(x => GEWOON.has(x))) continue;
        for (const [naam, v] of NAMEN){
          if (naam.length < 5 || stuk[0] !== naam[0] || Math.abs(stuk.length - naam.length) > 2 || naam.indexOf(' ') > 0) continue;
          const d = afstand(stuk, naam);
          if (d <= (stuk.length > 7 ? 2 : 1) && (!beste || d < beste.d)) beste = { d, v, i };
        }
      }
      if (beste){ uit.push({ v: beste.v, i: beste.i }); gegokt = true; }
    }
    uit.sort((a, b) => a.i - b.i);
    return { vogels: uit.map(x => x.v), groepen, rest: rest.replace(/#+/g, ' ').replace(/\s+/g, ' ').trim(), gegokt };
  }

  // ---- Waar en wanneer ----
  const PLEKKEN = {
    stad: { re: /\b(amsterdam|rotterdam|utrecht|den haag|almere|haarlem|groningen|eindhoven|stad|steden|stadje|centrum|straat|straten|dorp|dorpen|gebouw|gebouwen|flat)\b/, in: 'in de stad', data: /\b(stad|dorp|plein|station|straten)/i },
    tuin: { re: /\b(tuin|tuinen|achtertuin|voederplank|voederhuisje|balkon)\b/, in: 'in de tuin', data: /\b(tuin|tuinen|erf)\b/i },
    park: { re: /\b(park|parken|parkje)\b/, in: 'in het park', data: /\b(park|parken)\b/i },
    bos: { re: /\b(bos|bossen|woud)\b/, in: 'in het bos', data: /bos(sen|randen|rand|beekjes)?\b/i },
    zee: { re: /\b(zee|strand|kust|wad|wadden|waddenzee|waddeneilanden|duin|duinen|noordzee|haven)\b/, in: 'aan de kust', data: /\b(zee|noordzee|strand|kust|wad|waddenzee|waddeneilanden|waddenkust|duin|duinen|kwelders?|havens?|zeeuwse)\b/i },
    weiland: { re: /\b(weiland|weilanden|weide|wei|boerderij|boerenland|akker|akkers|platteland|grasland)\b/, in: 'op het boerenland', data: /(weiland|akker|boer|grasland|hooiland|dijk|berm|erf\b)/i },
    heide: { re: /\b(hei|heide|veluwe)\b/, in: 'op de heide', data: /(heide|hoogveen|veluwe)/i },
    riet: { re: /\b(riet|moeras|moerassen|rietland)\b/, in: 'in het riet', data: /(riet|moeras)/i },
    water: { re: /\b(water|sloot|sloten|vijver|meer|meren|plas|plassen|rivier|rivieren|gracht|grachten|beek|kanaal)\b/, in: 'bij het water', data: /(sloot|sloten|vijver|\bmeer|meren|plas|rivier|beek|kana|moeras|water|ijsselmeer|markermeer)/i }
  };
  // Het meer (water) is geen "meer" (veel): "nog meer vogels", "meer dan".
  const zoekPlek = q => {
    const z = q.replace(/\b(nog|veel|steeds|niet) meer\b|\bmeer (dan|vogels|eieren|over|weten)\b/g, ' ');
    return Object.keys(PLEKKEN).find(p => PLEKKEN[p].re.test(z)) || null;
  };
  const kaleWaar = v => v.waar.replace(/\s*\((winter|zomer)\)/, '');
  function zitOpPlek(v, plek){
    if (plek === 'stad') return STAD[v.id] ? STAD[v.id][0] : (PLEKKEN.stad.data.test(v.waar) ? 'vaak' : 'nee');
    if (/\boveral$/i.test(kaleWaar(v)) && plek !== 'zee') return 'vaak';
    return PLEKKEN[plek].data.test(kaleWaar(v)) ? 'vaak' : 'nee';
  }

  const JAARTIJD = { winter: [11, 0, 1], lente: [2, 3, 4], zomer: [5, 6, 7], herfst: [8, 9, 10] };
  function zoekTijd(q){
    const m = MAANDNAMEN.findIndex(x => new RegExp('\\b' + x + '\\b').test(q));
    if (m >= 0) return { maanden: [m], in: 'in ' + MAANDNAMEN[m] };
    if (/\bwinters?\b/.test(q)) return { maanden: JAARTIJD.winter, in: 'in de winter', winter: true };
    if (/\b(lente|voorjaar)\b/.test(q)) return { maanden: JAARTIJD.lente, in: 'in de lente' };
    if (/\b(zomers?)\b/.test(q)) return { maanden: JAARTIJD.zomer, in: 'in de zomer' };
    if (/\b(herfst|najaar)\b/.test(q)) return { maanden: JAARTIJD.herfst, in: 'in de herfst' };
    if (/\b(nu|vandaag|deze maand|op dit moment)\b/.test(q)) return { maanden: [new Date().getMonth()], in: 'nu' };
    return null;
  }
  // "Dit jaar", "vorig jaar" of "in 2025", voor je eigen lijst.
  function zoekJaar(q){
    const nu = new Date().getFullYear(), m = q.match(/\b(20\d\d)\b/);
    if (m) return { jaar: m[1], in: 'in ' + m[1] };
    if (/\bdit jaar\b/.test(q)) return { jaar: String(nu), in: 'dit jaar' };
    if (/\b(vorig jaar|afgelopen jaar)\b/.test(q)) return { jaar: String(nu - 1), in: 'vorig jaar' };
    return null;
  }
  // Uit "April tot september" of "Voorjaar en najaar" halen we de maanden.
  function maandenVan(v){
    const t = plat(v.wanneer || '');
    if (!t) return null;
    if (/^het hele jaar/.test(t)) return MAANDNAMEN.map((_, i) => i).filter(i => !(t.includes('behalve') && t.includes(MAANDNAMEN[i])));
    const uit = new Set();
    let r = t.replace(new RegExp('(' + MAANDNAMEN.join('|') + ') tot (?:en met )?(' + MAANDNAMEN.join('|') + ')', 'g'), (_, a, b) => {
      for (let i = MAANDNAMEN.indexOf(a); ; i = (i + 1) % 12){ uit.add(i); if (i === MAANDNAMEN.indexOf(b)) break; }
      return ' ';
    });
    MAANDNAMEN.forEach((m, i) => { if (r.includes(m)) uit.add(i); });
    if (/voorjaar|lente/.test(r)) JAARTIJD.lente.forEach(i => uit.add(i));
    if (/najaar|herfst/.test(r)) JAARTIJD.herfst.forEach(i => uit.add(i));
    if (/zomer/.test(r)) JAARTIJD.zomer.forEach(i => uit.add(i));
    if (/winter/.test(r)) JAARTIJD.winter.forEach(i => uit.add(i));
    return uit.size ? Array.from(uit) : null;
  }

  // ---- Antwoorden over één vogel ----
  const SOORT_ETEN = { insecten: 'insecten', vis: 'vis', zaden: 'zaden', fruit: 'bessen', planten: 'planten', muizen: 'muizen', vogels: 'andere vogels', aas: 'dode dieren', schelpen: 'schelpdieren', wormen: 'wormen', kikkers: 'kikkers', kreeftjes: 'kleine kreeftjes', slangen: 'slangen en hagedissen', noten: 'eikels', afval: 'etensresten van mensen' };
  const NEST = {
    gat: 'in een gat, zoals een holle boom of een nestkast', nis: 'in een spleet of nisje, bijvoorbeeld tussen stenen of in een muur', hol: 'in een lange tunnel die hij in een steile zandwand graaft', konijn: 'in een gat in de grond, vaak een oud konijnenhol',
    grond: 'gewoon op de grond', laag: 'laag bij de grond, goed verstopt tussen de planten', open: 'als een kommetje in een struik of boom', takjes: 'van losse takjes in een boom', boom: 'van takken, hoog in een boom', oudnest: '',
    paal: 'van een grote berg takken, op een paal, een dak of in een boom', dak: 'als een grote bol van takken in een boom, met een dakje erop', dicht: 'als een dicht bolletje met een klein ingangetje', water: 'van planten, op of vlak bij het water', riet: 'goed verstopt tussen het riet', rots: 'op een richel, zoals op een steile rots', gebouw: 'in een gat of hoekje van een gebouw',
    schuur: 'van modder, op een balk in een schuur of stal', dakrand: 'van modder, onder een dakrand'
  };
  const gewicht = g => g >= 950 ? `ongeveer ${getal(Math.round(g / 100) / 10)} kilo` : `ongeveer ${g < 20 ? Math.round(g) : Math.round(g / 5) * 5} gram`;
  // Iets om het gewicht mee te vergelijken: [vanaf, tot, wat].
  const VERGELIJK = [[4, 7, 'één velletje papier'], [8, 12, 'twee velletjes papier'], [14, 20, 'twee munten van twee euro'], [22, 30, 'drie munten van twee euro'], [40, 52, 'een golfbal'], [53, 70, 'een ei van een kip'], [90, 115, 'een reep chocola'], [140, 200, 'een appel'], [225, 275, 'een pakje boter'], [390, 460, 'een voetbal'], [900, 1150, 'een pak melk']];
  const halfje = n => n % 1 ? `${Math.floor(n)} of ${Math.ceil(n)}` : n > 5 ? 'ongeveer ' + n : String(n);
  const eitjes = f => f.ei === 1 ? 'maar één ei' : `${halfje(f.ei)} eieren`;
  const weetNiet = (v, wat) => ({ t: `Goede vraag, maar ${/: dat$/.test(wat) ? wat.slice(0, -5) : `${wat} van ${de(v)}`} staat niet in mijn boekje. Dit weet ik wel: ${zin(v.weetje)}`, weetniet: true });

  // Broedt hij in Nederland? Eerst twee lijstjes met zekere gevallen, dan de teksten. Zonder bewijs in de lijsten zeggen we eerlijk dat we het niet weten.
  const BROEDT_WEL = new Set(('roerdomp purperreiger cettis-zanger steltkluut wielewaal grauwe-klauwier kwartelkoning patrijs oehoe woudaapje korhoen zomertortel grasmus tapuit kneu geelgors zomertaling krooneend eider mandarijneend ' +
    'roodhalsfuut geoorde-fuut grote-mantelmeeuw grote-stern noordse-stern dwergstern kwak koereiger porseleinhoen bontbekplevier kleine-plevier strandplevier houtsnip watersnip havik wespendief grauwe-kiekendief boomvalk kwartel holenduif ' +
    'nachtzwaluw zwarte-specht kleine-bonte-specht middelste-bonte-specht boomleeuwerik oeverzwaluw boompieper grote-gele-kwikstaart nachtegaal paapje bonte-vliegenvanger spotvogel bosrietzanger rietzanger grote-karekiet sprinkhaanzanger snor braamsluiper ' +
    'tuinfluiter fluiter kuifmees baardman raaf kruisbek orpheusspotvogel waterral matkop kluut indische-gans zwarte-zwaan').split(' '));
  const BROEDT_NIET = new Set('rotgans kanoet drieteenstrandloper zilverplevier morinelplevier steenloper rosse-grutto regenwulp zwarte-ruiter groenpootruiter bosruiter temmincks-strandloper grauwe-franjepoot reuzenstern slangenarend roodpootvalk bankivahoen'.split(' '));
  function broedtHier(v){
    if (BROEDT_WEL.has(v.id)) return 'ja';
    if (BROEDT_NIET.has(v.id)) return 'nee';
    const t = v.weetje + ' ' + (GEKKE_WEETJES[v.id] || ''), m = maandenVan(v);
    if (v.id === 'bijeneter') return 'ja';
    if (/broed(t|en|de|den)\b[^.!?]*(Nederland|Biesbosch)|(Nederland|Biesbosch)[^.!?]*(broed(t|en|end)\b|paartjes)|broedt hij in de Biesbosch/.test(t) && !/niemand meer/.test(t) && v.niveau !== 3 && v.niveau !== 4) return 'ja';
    if (WINTERGAST.includes(v.id) || v.niveau > 2) return 'nee';
    if (m && !m.includes(4) && !m.includes(5)) return 'nee';
    if (!v.niveau && !v.meer && !v.zeldzaam) return 'ja';
    return 'weetniet';
  }
  // Hoe klinkt hij, in gewone woorden? Voor "hoe hoor ik het verschil".
  const KLINKT = {
    'fitis': 'een zacht liedje dat naar beneden loopt en uitdooft', 'tjiftjaf': 'hij hakt steeds door: "tjif-tjaf-tjif-tjaf"', 'glanskop': 'een vrolijk "pietsjuu"', 'matkop': 'een lang, zeurend "tsjè tsjè tsjè"',
    'kerkuil': 'een lange, hese krijs', 'bosuil': 'een trillend "hoe-hoeoeoe", of een scherp "kie-wiek"', 'ransuil': 'een laag en zacht "oe", steeds één keer', 'merel': 'rustig en laag, als een fluit', 'zanglijster': 'hij zegt elk stukje twee of drie keer', 'roodborst': 'hoge, parelende tonen die een beetje verdrietig klinken'
  };
  const klinkt = v => KLINKT[v.id] || (KLANKEN[v.id] ? `ongeveer zo: "${KLANKEN[v.id][0]}"` : '');

  // Niet gemeten? Dan kijken we naar zijn familie, en anders naar de zangvogels. Van minstens twee gemeten soorten.
  const ZANGERS = 'Paridae Aegithalidae Laniidae Oriolidae Bombycillidae Alaudidae Motacillidae Acrocephalidae Cettiidae Phylloscopidae Sylviidae Regulidae Sittidae Certhiidae Sturnidae Turdidae Muscicapidae Prunellidae Passeridae Fringillidae Locustellidae Panuridae Cisticolidae Remizidae Calcariidae Emberizidae Hirundinidae'.split(' ');
  function schatSnel(v){
    const f = familieVan(v); if (!f) return null;
    const maak = (l, wie) => l.length < 2 ? null : { wie, van: Math.min(...l.map(x => KMU[x.id])), tot: Math.max(...l.map(x => KMU[x.id])) };
    const gemeten = ALLE_VOGELS.filter(x => KMU[x.id]), fam = x => (familieVan(x) || {}).latijn, geslacht = x => x.latijn.split(' ')[0];
    return maak(gemeten.filter(x => geslacht(x) === geslacht(v)), 'vogels die veel op hem lijken')
      || maak(gemeten.filter(x => fam(x) === f.latijn), `andere ${f.naam}`)
      || (ZANGERS.includes(f.latijn) ? maak(gemeten.filter(x => ZANGERS.includes(fam(x))), 'kleine zangvogels') : null);
  }

  const OVER = {
    waar(v, q){
      const plek = zoekPlek(q);
      if (plek === 'stad' && STAD[v.id]) return { t: `Ja${STAD[v.id][0] === 'soms' ? ', soms' : ''}! ${STAD[v.id][1]}` };
      if (plek){
        const z = zitOpPlek(v, plek);
        if (z !== 'nee') return { t: `Ja! ${De(v)} kun je ${PLEKKEN[plek].in} zien. Hier vind je hem: ${zin(kleineLetter(v.waar))}` };
        return { t: `Meestal niet. ${De(v)} zoek je beter hier: ${zin(kleineLetter(v.waar))}` };
      }
      const s = STAD[v.id] && STAD[v.id][0] === 'soms' ? ' En soms zie je hem in de stad!' : '';
      return { t: `${De(v)} vind je hier: ${zin(kleineLetter(v.waar))}${s}` };
    },
    wanneer(v, q){
      const tijd = zoekTijd(q), m = maandenVan(v), z = ZOMERGAST[v.id];
      const wanneer = v.wanneer ? `De beste tijd voor ${de(v)}: ${zin(kleineLetter(v.wanneer))}` : '';
      if (tijd && m){
        const ja = tijd.maanden.some(x => m.includes(x));
        return { t: `${ja ? 'Ja, dat kan!' : 'Dan is de kans klein.'} ${wanneer}` };
      }
      if (WINTERGAST.includes(v.id)) return { t: `${De(v)} is een wintergast. Je ziet hem hier vooral van oktober tot maart.` };
      if (ZOMERGAST[v.id]) return { t: `${tijd ? (tijd.maanden.some(x => ZOMERGAST[v.id].includes(x)) ? 'Ja, dat kan! ' : 'Dan zijn ze bijna allemaal weg. ') : ''}${De(v)} is een zomergast. Je ziet hem hier van ${MAANDNAMEN[ZOMERGAST[v.id][0]]} tot en met ${MAANDNAMEN[ZOMERGAST[v.id][ZOMERGAST[v.id].length - 1]]}.${BLIJVERS[v.id] ? ' ' + BLIJVERS[v.id] : ''}` };
      if (wanneer) return { t: wanneer };
      return { t: `${De(v)} kun je het hele jaar zien.` };
    },
    trek(v){
      if (v.id === 'kruisbek') return { t: 'De kruisbek zwerft rond. Hij vliegt naar plekken waar veel dennenappels en sparrenappels zijn.' };
      if (v.id === 'kuifaalscholver') return { t: 'Na het broeden zwerft hij langs de kust. Daarom zie je hem bij ons vooral van september tot april.' };
      if (v.niveau > 2 && feit(v).trek === 'blijft') return { t: 'Meestal blijft hij in zijn eigen land. Heel af en toe zwerft er één naar Nederland.' };
      if (BLIJVERS[v.id]) return { t: `Ja, ${de(v)} is een trekvogel. ${OVER.wanneer(v, '').t}` };
      if (feit(v).trek) return { t: `${De(v)} ${{ blijft: 'is geen trekvogel. Hij blijft het hele jaar ongeveer op dezelfde plek.', deels: 'trekt soms wel en soms niet. Een deel vliegt in de winter weg, een ander deel blijft.', trekt: 'is een trekvogel. Hij vliegt elk jaar heen en weer.', ver: 'is een echte trekvogel. In onze winter zit hij heel ver weg, buiten Europa.' }[feit(v).trek]}${v.wanneer ? ' In Nederland zie je hem: ' + zin(kleineLetter(v.wanneer)) : ''}` };
      if (ZOMERGAST[v.id] || WINTERGAST.includes(v.id)) return { t: `Ja, ${de(v)} is een trekvogel. ` + OVER.wanneer(v, '').t };
      return OVER.wanneer(v, '');
    },
    eten(v){
      const e = feit(v).eet;
      if (v.id === 'koekoek') return { t: 'De koekoek eet vooral rupsen, ook de harige die andere vogels laten liggen.' };
      if (!e) return weetNiet(v, 'het eten');
      return { t: e.length > 4 ? `${De(v)} is een alleseter. Op het menu staan ${opsomming(e.map(x => SOORT_ETEN[x]))}.` : `${De(v)} eet vooral ${opsomming(e.map(x => SOORT_ETEN[x]))}.` };
    },
    nest(v, q){
      const f = feit(v), hier = /\bbroed\w*\b/.test(q || '') && /\b(nederland|hier|bij ons|ons land)\b/.test(q || '') ? broedtHier(v) : '';
      if (hier) return hier === 'ja' ? { t: `Ja! ${OVER.nest(v, '').t}` } : hier === 'nee' ? v.id === 'bankivahoen' ? { t: 'Nee, niet in het wild. Het bankivahoen broedt in de bossen van Zuidoost-Azië. Maar zijn familie, de gewone kip, legt hier elke dag eieren!' } : { t: `Nee, bijna nooit. ${De(v)} broedt ergens anders. In Nederland zie je hem: ${zin(kleineLetter(v.wanneer || 'oktober tot maart'))}` } : { t: `Of ${de(v)} in Nederland broedt, staat niet in mijn boekje. ${OVER.waar(v, '').t}`, weetniet: true };
      if (v.id === 'kuifkoekoek') return { t: 'De kuifkoekoek bouwt geen nest. Het vrouwtje legt haar eieren stiekem in het nest van een ekster of een andere kraaiachtige.' };
      if (v.id === 'koekoek') return { t: 'De koekoek bouwt geen nest. Het vrouwtje legt haar eieren stiekem in de nesten van andere vogels, één per nest. Die zorgen dan voor het koekoeksjong.' };
      if (v.id === 'slechtvalk') return { t: `${De(v)} legt meestal ${eitjes(f)}. In Nederland broedt hij op hoge torens en gebouwen, vaak in een nestkast. Na ongeveer ${f.broed} dagen broeden komen de jongen uit het ei.` };
      if (!f.ei && !f.nest) return weetNiet(v, 'het nest');
      const uit = [];
      if (f.ei) uit.push(`${De(v)} legt meestal ${eitjes(f)}.`);
      if (f.nest) uit.push(f.nest === 'oudnest' ? 'Hij bouwt zelf geen nest, maar gebruikt vaak een oud nest van een andere vogel.' : `Het nest maakt hij ${NEST[f.nest]}.`);
      if (f.broed) uit.push(`Na ongeveer ${f.broed} dagen broeden ${f.ei === 1 ? 'komt het jong' : 'komen de jongen'} uit het ei.`);
      return { t: uit.join(' ') };
    },
    grootte(v){
      const f = feit(v);
      if (!f.cm && !f.gram) return weetNiet(v, 'de grootte');
      const uit = [], verg = f.gram && VERGELIJK.find(x => f.gram >= x[0] && f.gram <= x[1]);
      if (f.cm) uit.push(`${De(v)} is ongeveer ${Math.round(f.cm)} centimeter lang, van snavel tot staart.`);
      if (f.gram) uit.push(`Hij weegt ${gewicht(f.gram)}${verg ? ', net zoveel als ' + verg[2] : ''}.`);
      return { t: uit.join(' ') };
    },
    oud(v){
      if (!feit(v).oud) return weetNiet(v, 'de hoogste leeftijd');
      return { t: `De oudste ${klein(v)} die onderzoekers ooit vonden, was ongeveer ${Math.round(feit(v).oud)} jaar. De meeste worden lang niet zo oud.` };
    },
    geluid(v){
      if (typeof GELUIDEN === 'undefined' || !GELUIDEN[v.id]) return { t: `Van ${de(v)} heb ik nog geen geluid. ${zin(v.weetje)}` };
      return { t: `Zo klinkt ${de(v)}. Tik op de luidspreker!`, geluid: v };
    },
    uiterlijk(v, q){
      if (/\b(jong|jonge|kuiken|kuikens|baby\w*|jongen)\b/.test(q || '')) return { t: JONG[v.id] || `${zin(UITERLIJK[v.id] || v.weetje)} Zo ziet een volwassen vogel eruit. Hoe een jonge eruitziet, weet ik niet.` };
      return { t: zin(UITERLIJK[v.id] || v.weetje) }; },
    familie(v){
      const f = familieVan(v);
      if (!f) return weetNiet(v, 'de familie');
      return { t: `${De(v)} hoort bij de familie van de ${f.naam}.${f.let ? ' ' + f.let : ''}`, knop: ['Bekijk de familie', 'soorten.html?familie=' + f.latijn] };
    },
    zeldzaam(v, q){
      const hoe = /^hoe\b/.test(q || ''); // "Hoe gewoon is de merel?" is geen ja-of-nee-vraag
      if (v.niveau) return { t: `${hoe ? '' : /gewoon$/.test(q || '') ? 'Nee! ' : 'Ja! '}${De(v)} is ${NIVEAUS[v.niveau].toLowerCase()} in Nederland. Hier heb je de meeste kans: ${zin(kleineLetter(v.waar))}` };
      if (v.meer) return { t: `${De(v)} is ${hoeGewoon(v).toLowerCase()}. Je moet wel op de goede plek zoeken: ${zin(kleineLetter(v.waar))}` };
      return { t: `${hoe ? De(v) : `${/gewoon$/.test(q || '') && v.vogeltjes < 3 ? 'Ja' : 'Nee'}, ${de(v)}`} is ${hoeGewoon(v).toLowerCase()} en staat in de Top 100. Dat zijn de vogels die je het makkelijkst kunt zien. Zoek hier: ${zin(kleineLetter(v.waar))}` };
    },
    gezien(v, q){
      const jr = zoekJaar(q || ''), k = leesWaarnemingen().filter(w => w.vogel === v.id && (!jr || w.datum.startsWith(jr.jaar))).sort((a, b) => b.datum.localeCompare(a.datum));
      if (jr && !k.length) return { t: `Nee, ${jr.in} heb je ${de(v)} nog niet opgeschreven.` };
      if (k.length && /\b(eerst|eerste)\b/.test(q || '')){ const w = k[k.length - 1]; return { t: `Jij zag ${de(v)} ${jr ? jr.in + ' ' : ''}voor het eerst op ${datumLang(w.datum)}, bij ${w.plek}.` }; }
      if (jr) return { t: `Ja! Jij zag ${de(v)} ${jr.in} ${k.length === 1 ? 'één keer' : k.length + ' keer'}. De laatste keer was op ${datumLang(k[0].datum)}, bij ${k[0].plek}.` };
      if (!k.length) return { t: `Nee, ${de(v)} staat nog niet bij jouw vogels. Zoek hier: ${zin(kleineLetter(v.waar))}` };
      return { t: `Ja! Jij zag ${de(v)} ${k.length === 1 ? 'één keer' : k.length + ' keer'}. De laatste keer was op ${datumLang(k[0].datum)}, bij ${k[0].plek}.` };
    },
    latijn(v){ return { t: `De Latijnse naam van ${de(v)} is ${v.latijn}. Die naam gebruiken onderzoekers over de hele wereld.` }; },
    weetje(v){
      const w = typeof GEKKE_WEETJES !== 'undefined' && GEKKE_WEETJES[v.id];
      return { t: w || zin(v.weetje) };
    },
    engels(v){ return ENGELS[v.id] ? { t: `${De(v)} heet in het Engels "${ENGELS[v.id]}".` } : weetNiet(v, 'de Engelse naam'); },
    naam(v){ return NAAM_UITLEG[v.id] ? { t: `Waarom ${de(v)} zo heet? ${NAAM_UITLEG[v.id]}` } : weetNiet(v, 'de uitleg van de naam'); },
    span(v){
      const s = SPANWIJDTE[v.id];
      if (!s) return weetNiet(v, 'de spanwijdte');
      const g = s[1] >= 150, m = x => g ? getal((x / 100).toFixed(1).replace(/\.0$/, '')) : String(x), een = m(s[0]) === m(s[1]);
      return { t: `Met open vleugels is ${de(v)} ${een ? 'ongeveer ' + m(s[0]) : m(s[0]) + ' tot ' + m(s[1])} ${g ? 'meter' : 'centimeter'} breed, van punt tot punt. Dat heet de spanwijdte.` };
    },
    snel(v){
      const k = KMU[v.id], extra = SNELHEID[v.id] ? ' ' + SNELHEID[v.id] : '';
      if (k){
        const leuk = extra || (k >= 55 ? ' Een auto mag in de stad maar 50!' : k >= 46 ? ' Dat is ongeveer zo snel als een auto in de stad.' : ' Zo hard kun jij niet fietsen!');
        return { t: `${De(v)} vliegt ongeveer ${k} kilometer per uur als hij gewoon rechtdoor vliegt.${leuk}${WEINIG_GEMETEN.has(v.id) ? ' Hij is maar een paar keer gemeten, dus het kan best iets anders zijn.' : ''}` };
      }
      if (extra) return { t: extra.trim() };
      const s = schatSnel(v);
      if (s) return { t: `${De(v)} staat niet in mijn lijst met gemeten vogels. Bij ${s.wie} is het ${s.van === s.tot ? 'ongeveer ' + s.van : `${s.van} tot ${s.tot}`} kilometer per uur, dus bij hem waarschijnlijk ook ongeveer.` };
      return { t: `Hoe snel ${de(v)} vliegt, heb ik nergens gemeten gevonden. Dat ga ik dus niet raden!`, weetniet: true };
    },
    duikt(v){
      if (DUIKT[v.id]) return { t: 'Duiken kan hij goed! ' + DUIKT[v.id] };
      return { t: `Hoe diep ${de(v)} duikt, staat niet in mijn boekje. Echte duikers zijn de zeekoet, de aalscholver en de fuut.`, weetniet: true };
    },
    vliegen(v){ return { t: `Ja, ${de(v)} kan vliegen!${v.id === 'bankivahoen' ? ' Maar niet ver: meestal alleen een stukje, of een boom in om te slapen.' : ''}${SPANWIJDTE[v.id] ? ' ' + OVER.span(v).t : ''}` }; },
    zwemmen(v){
      const f = (familieVan(v) || {}).latijn;
      if (['Anatidae', 'Podicipedidae', 'Gaviidae', 'Alcidae', 'Phalacrocoracidae', 'Laridae', 'Sulidae', 'Procellariidae', 'Pelecanidae', 'Stercorariidae'].includes(f) && !/stern$|^visdief$/.test(v.id) || ['meerkoet', 'waterhoen', 'grauwe-franjepoot', 'rosse-franjepoot'].includes(v.id)) return { t: `Ja, ${de(v)} kan goed zwemmen!${DUIKT[v.id] ? ' Duiken kan hij ook. ' + DUIKT[v.id] : ''}` };
      if (['tuin', 'bos', 'roof'].includes(v.groep)) return { t: `Nee, ${de(v)} is geen zwemmer. Hij heeft geen zwemvliezen en zijn veren worden snel nat.` };
      return weetNiet(v, 'of hij zwemt: dat');
    },
    uitvliegen(v){
      const d = UITVLIEGEN[v.id];
      if (d) return { t: `De jongen van ${de(v)} blijven ongeveer ${d > 27 ? Math.round(d / 7) + ' weken' : d + ' dagen'} in het nest. Ook daarna krijgen ze nog een tijdje eten van hun ouders.` };
      if ((familieVan(v) || {}).latijn === 'Anatidae') return { t: `De kuikens van ${de(v)} gaan al na ongeveer een dag het nest uit, achter hun moeder aan. Vliegen kunnen ze pas na een paar weken.` };
      return weetNiet(v, 'hoe lang de jongen in het nest blijven: dat');
    },
    eikleur(v){ return { t: EI_KLEUR[v.id] ? `De eieren van ${de(v)} zijn ${EI_KLEUR[v.id]}.` : `Hoe de eieren van ${de(v)} eruitzien, staat niet in mijn boekje. ${OVER.nest(v, '').t}`, weetniet: !EI_KLEUR[v.id] }; },
    paarnaam(v){ return { t: MAN_VROUW_NAAM[v.id] || `Voor zover ik weet hebben die bij ${de(v)} geen aparte naam. Je zegt gewoon: een mannetje of een vrouwtje ${klein(v)}.` }; },
    alles(v){ return { t: `${zin(v.weetje)} Je vindt ${HET.test(v.naam.toLowerCase()) ? 'het' : 'hem'} hier: ${zin(kleineLetter(v.waar))}` }; }
  };
  // De volgorde telt: wat het eerst past, wint.
  const WAT = [
    ['gezien', /\b(heb ik|zag ik|ik al|al gezien|heb ik al|voor het eerst)\b/],
    ['geluid', /\b(geluid|geluiden|klinkt|klinken|zingt?|zingen|roept|roepen|liedje|luister|luisteren|horen|fluit|fluiten|zang|roep)\b/],
    ['nest', /\b(nest|nesten|nestje|nestkast|ei|eieren|eitjes?|broedt?|broeden|jongen|kuikens?|legt|leggen|baby s?|babys?)\b/],
    ['eten', /\b(lekker|eet|eten|voedsel|voer|voeren|lust|lusten|jaagt|jagen|prooi|vreet|snoept|drinkt)\b/],
    ['oud', /\b(oud|ouder|oudste|leeftijd|jaar oud|hoe lang leeft|leeft hij|levensduur)\b/],
    ['trek', /\b(trekvogel|trekvogels|trekt|trekken|wegvliegen|afrika|heen|naartoe|op reis|vliegen naar|overwintert?|overwinteren|blijft)\b/],
    ['grootte', /\b(groot|grootte|klein|zwaar|weegt|wegen|gewicht|lang is|hoe lang|centimeter|gram|kilo|afmeting)\b/],
    ['zeldzaam', /\b(gewoon$|hoe gewoon|zeldzaam|zeldzame|bijzonder|vaak voor|hoeveel zijn|uitgestorven|veel voor|kans)\b/],
    ['latijn', /\b(latijn|latijnse|wetenschappelijke)\b/],
    ['familie', /\b(familie|verwant|soort van|hoort bij)\b/],
    ['wanneer', /\b(wanneer|maand|seizoen|jaargetijde|tijd van het jaar|januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december|winters?|zomers?|herfst|lente|voorjaar|najaar|nu|vandaag)\b/],
    ['uiterlijk', /\b(eruit|uitziet|herken|herkennen|kleur|kleuren|mannetje|vrouwtje|ziet|snavel|poten|staart|vleugels?|veren|kuif)\b/],
    ['waar', /\b(waar|woont|wonen|leeft|leven|vinden|plek|zitten?|komt|komen|voorkomen|voor|zie je|nederland)\b/],
    ['weetje', /\b(weetje|weetjes|gek|grappig|grappigs|leuk|leuks|bijzonders)\b/]
  ];
  function wat(q){
    if (/\b(ei|eieren|eitjes?)\b/.test(q) && /\b(kleur|kleuren|vlekjes|stipjes|eruit|uitzien)\b|\bzie\w*\b.*\buit\b/.test(q)) return 'eikleur';
    if (/\b(engels|engelse)\b/.test(q)) return 'engels';
    if (/\b(hoe (heet|heten|noem)|naam)\b.*\b(mannetjes?|vrouwtjes?|man|vrouw)\b/.test(q)) return 'paarnaam';
    if (/\bwaarom\b.*\b(heet|heten|noem\w*|naam)\b|\b(waar komt|uitleg|betekent|vandaan)\b.*\bnaam\b|\bhoe komt\b.*\baan\b.*\bnaam\b/.test(q)) return 'naam';
    if (/\b(spanwijdte|vleugelwijdte|vleugelspan\w*)\b|\b(groot|grote|breed|brede|lang|lange)\b.*\bvleugels\b|\bvleugels\b.*\b(groot|breed|lang)\b/.test(q)) return 'span';
    if (/\b(snel|hard|snelheid|topsnelheid|vliegsnelheid|kilometers? per uur|km per uur|km\/?u)\b/.test(q) && /\b(vlieg\w*|hoe|hoeveel|kan|duik\w*|\w*snelheid)\b/.test(q) && !/\b(eet|eten|hoor|zing\w*|klinkt|roep\w*|klopt|tikt|zwem\w*|ren\w*|loopt|lopen|groei\w*)\b/.test(q)) return 'snel';
    if (/\b(duiken|duikt|duik|hoe diep)\b/.test(q) && !/\bnest/.test(q)) return 'duikt';
    if (/\b(zwemmen|zwemt)\b/.test(q) && /^(kan|kunnen|zwem\w*|hoe)\b|\b(kan|kunnen|goed)\b/.test(q)) return 'zwemmen';
    if (/\b(uitvliegen|vliegen .*uit)\b|\b(hoe lang|wanneer)\b.*\b(jonge?|jongen|kuikens?|blijven|blijft)\b.*\bnest\b|\bwanneer\b.*\buit het nest\b/.test(q)) return 'uitvliegen';
    if (/^(kan|kunnen) (de |het |een )?vliegen$/.test(q)) return 'vliegen';
    if (/\b(eruit|uitziet|uitzien|winterkleed|zomerkleed)\b|\bziet?\b.*\ber\b.*\buit\b/.test(q)) return 'uiterlijk';
    if (/\bhoe lang\b/.test(q) && /\b(leeft|leven|wordt)\b/.test(q)) return 'oud';
    if (/\b(heen|naartoe|afrika|trekvogels?)\b/.test(q)) return 'trek';
    if (/\bhoe lang\b/.test(q) && /\bbroed/.test(q)) return 'nest';
    if (zoekPlek(q) && !/\b(eet|eten|nest|ei|eieren|geluid|wanneer)\b/.test(q)) return 'waar';
    const m = WAT.find(x => x[1].test(q));
    return m ? m[0] : null;
  }

  // ---- Twee vogels vergelijken ----
  function vergelijk(a, b, q){
    const fa = feit(a), fb = feit(b);
    if (/\b(eet|eten|lust|jaagt|vangt)\b/.test(q)) return { t: `${OVER.eten(a).t} ${OVER.eten(b).t}`, vogels: [a, b] };
    if (/\b(snel|sneller|snelst|snelste|harder|langzamer)\b/.test(q)){
      const valk = [a, b].find(v => v.id === 'slechtvalk');
      if (valk) return { t: `De slechtvalk wint! In een duikvlucht haalt hij meer dan 300 kilometer per uur. Geen enkel ander dier is zo snel.${KMU[a.id] && KMU[b.id] ? ` Gewoon rechtdoor vliegt ${de(a)} ongeveer ${KMU[a.id]} en ${de(b)} ongeveer ${KMU[b.id]} kilometer per uur.` : ''}`, vogels: [a, b] };
      if (!KMU[a.id] || !KMU[b.id]){ const x = OVER.snel(a), y = OVER.snel(b); return { t: `${x.t}\n${y.t}`, vogels: [a, b], weetniet: !!(x.weetniet && y.weetniet) }; }
      const [g, l] = KMU[a.id] >= KMU[b.id] ? [a, b] : [b, a], zelf = [a, b].find(v => v.id === 'gierzwaluw');
      const sprint = zelf ? ` ${SNELHEID.gierzwaluw.replace('Maar hij', 'Maar de gierzwaluw')}` : '';
      if (KMU[g.id] - KMU[l.id] <= 3) return { t: `Ze zijn ongeveer even snel. ${De(g)} vliegt ongeveer ${KMU[g.id]} kilometer per uur en ${de(l)} ongeveer ${KMU[l.id]}.${sprint}`, vogels: [a, b] };
      return { t: `${De(g)} is sneller. Hij vliegt ongeveer ${KMU[g.id]} kilometer per uur als hij gewoon rechtdoor vliegt, en ${de(l)} ongeveer ${KMU[l.id]}.${sprint}`, vogels: [a, b] };
    }
    if (/\b(hoor|horen|hoort|klinkt|klinken|geluid\w*|zang|zingt|zingen|roep|roept|liedje)\b/.test(q)){
      const zeg = v => klinkt(v) ? `${De(v)}: ${zin(klinkt(v))}` : `Hoe ${de(v)} klinkt, heb ik niet opgeschreven.`;
      return { t: `${zeg(a)}\n${zeg(b)}\nTik ze aan en luister zelf!`, vogels: [a, b], kies: 'geluid' };
    }
    const f1 = familieVan(a), f2 = familieVan(b);
    if (f1 && f2 && (/\b(familie|verwant)\b/.test(q) || /^(is|zijn) (een |de |het )?\w+( \w+)? (ook )?(een |echte )/.test(q)))
      return { t: f1.latijn === f2.latijn ? `Ja, ${de(a)} en ${de(b)} zijn familie. Ze horen allebei bij de ${f1.naam}.` : `Nee. ${De(a)} hoort bij de familie van de ${f1.naam}, en ${de(b)} bij de ${f2.naam}.`, vogels: [a, b] };
    if (/\b(groter|kleiner|grootst|grootste|kleinste|langer|zwaarder|lichter|zwaarst|groot|zwaar|weegt|wegen|even groot)\b/.test(q)){
      const zwaar = /\b(zwaar|zwaarder|lichter|zwaarst|weegt|wegen)\b/.test(q), k = zwaar ? 'gram' : 'cm';
      if (fa[k] && fb[k]){
        const [g, kl] = fa[k] >= fb[k] ? [a, b] : [b, a];
        const maat = v => zwaar ? gewicht(feit(v).gram) : `ongeveer ${Math.round(feit(v).cm)} centimeter`;
        if (maat(g) === maat(kl)) return { t: `Ze zijn bijna even ${zwaar ? 'zwaar' : 'groot'}: allebei ${maat(g)}.`, vogels: [a, b] };
        return { t: `${De(g)} is ${zwaar ? 'zwaarder' : 'groter'}: ${maat(g)}. ${De(kl)} is ${maat(kl)}.`.replace(/is (ongeveer [\d,]+ (gram|kilo))/g, 'weegt $1'), vogels: [a, b] };
      }
    }
    const paar = LIJKT_OP.find(x => x.includes(a.id) && x.includes(b.id));
    if (paar) return { t: paar[2], vogels: [a, b] };
    // Wat is het verschil? Dan telt vooral hoe ze eruitzien. Lijken ze veel op elkaar, dan helpt hun liedje ook.
    const kijk = v => [UITERLIJK[v.id], v.weetje].filter(Boolean).map(zin).join(' ');
    const maat = v => feit(v).cm ? ` (${Math.round(feit(v).cm)} centimeter)` : '';
    return { t: `${De(a)}${maat(a)}: ${kijk(a)}\n${De(b)}${maat(b)}: ${kijk(b)}`, vogels: [a, b] };
  }

  // ---- Records en lijstjes ----
  function record(q, lijst, naam){
    const met = k => lijst.filter(v => feit(v)[k]);
    const top = (k, om) => met(k).sort((x, y) => om * (feit(x)[k] - feit(y)[k]));
    const ei = met('ei').sort((x, y) => feit(y).ei - feit(x).ei);
    const r = (l, zegt) => l.length ? { t: `Van alle ${naam} op deze site is dat ${zegt(l[0])}${l[1] ? ` Daarna komt ${de(l[1])}.` : ''}`, vogels: kiesUit(l, 3) } : null;
    const deel = q.match(/\b(langste|kortste|grootste|kleinste|langst) (\w+ )?(snavel|staart|poten|pootjes|nek|hals|vleugels?|kuif|tong|tenen)\b/);
    if (/\b(grootste|langste|breedste) (vleugels?|spanwijdte)\b/.test(q)){
      const l = lijst.filter(v => SPANWIJDTE[v.id]).sort((x, y) => SPANWIJDTE[y.id][0] + SPANWIJDTE[y.id][1] - SPANWIJDTE[x.id][0] - SPANWIJDTE[x.id][1]);
      return r(l, v => `${de(v)}. ${OVER.span(v).t}`);
    }
    if (deel && deel[3] === 'snavel' && /^l|^g/.test(deel[1])) return { t: 'Bij ons heeft de wulp een van de langste: wel 15 centimeter! Alleen de snavel van een pelikaan, ooievaar of lepelaar is langer.', vogels: ['wulp', 'ooievaar', 'lepelaar'].map(id => ALLE_VOGELS.find(v => v.id === id)) };
    if (deel && /^po/.test(deel[3]) && /^l/.test(deel[1])) return { t: 'Voor zijn lijf heeft de steltkluut bij ons de langste poten. Alleen een flamingo wint nog van hem.', vogels: ['steltkluut'].map(id => ALLE_VOGELS.find(v => v.id === id)) };
    if (deel) return { t: `Wie de ${deel[1]} ${deel[3]} heeft, staat niet in mijn boekje.`, weetniet: true };
    if (/\b(snelste|snelst|langzaamste|langzaamst|traagste|hardst)\b/.test(q)){
      const traag = /\b(langzaam|traag)/.test(q), valk = !traag && lijst.find(v => v.id === 'slechtvalk');
      const l = lijst.filter(v => KMU[v.id] && !WEINIG_GEMETEN.has(v.id)).sort((x, y) => (traag ? 1 : -1) * (KMU[x.id] - KMU[y.id]));
      if (valk) return { t: `Dat is de slechtvalk! In een duikvlucht haalt hij meer dan 300 kilometer per uur. Geen enkel ander dier is zo snel.${l[0] && l[0] !== valk ? ` Gewoon rechtdoor wint ${de(l[0])}, met ongeveer ${KMU[l[0].id]} kilometer per uur.` : ''}`, vogels: [valk].concat(l.filter(v => v !== valk).slice(0, 2)) };
      if (l.length > 1) return { t: `Van alle ${naam} die goed gemeten zijn, is dat ${de(l[0])}: ongeveer ${KMU[l[0].id]} kilometer per uur. ${De(l[1])} ${KMU[l[0].id] === KMU[l[1].id] ? 'vliegt even snel.' : `komt daarna, met ongeveer ${KMU[l[1].id]}.`}`, vogels: l.slice(0, 3) };
      return { t: `Dat weet ik niet, want ${naam} staan bijna niet in mijn lijst met gemeten vogels.`, weetniet: true };
    }
    if (/\b(meeste) (eieren|jongen|eitjes)\b/.test(q)) return r(ei, v => `${de(v)}: meestal ${eitjes(feit(v))}!`);
    if (/\b(zwaarste|zwaarst)\b/.test(q)) return r(top('gram', -1), v => `${de(v)}, met ${gewicht(feit(v).gram)}.`);
    if (/\b(lichtste)\b/.test(q)) return r(top('gram', 1), v => `${de(v)}, met maar ${gewicht(feit(v).gram)}.`);
    if (/\b(grootste|grootst|langste|reuze)\b/.test(q)) return r(top('cm', -1), v => `${de(v)}: ongeveer ${Math.round(feit(v).cm)} centimeter lang.`);
    if (/\b(kleinste|kleinst|kortste|piepkleinste)\b/.test(q)) return r(top('cm', 1), v => `${de(v)}: maar ongeveer ${Math.round(feit(v).cm)} centimeter lang.`);
    if (/\b(oudste|oudst)\b/.test(q)) return r(top('oud', -1), v => `${de(v)}: de oudste werd ongeveer ${Math.round(feit(v).oud)} jaar.`);
    if (/\b(zeldzaamste)\b/.test(q)){ const hoogste = Math.max(0, ...lijst.map(v => v.niveau || 0)), l = lijst.filter(v => v.niveau && v.niveau === hoogste); return l.length ? { t: `${NIVEAUS[hoogste]} ${l.length > 1 ? 'zijn' : 'is'} ${opsomming(kiesUit(l, 9).map(de))}.${hoogste === 4 ? ` Voor zover we weten ${l.length > 1 ? 'zijn ze' : 'is hij'} nog geen 10 keer in Nederland gezien!` : ''}`, vogels: kiesUit(l, 9) } : null; }
    return null;
  }

  const ETEN_WOORD = [['vis', /\b(vis|vissen|visjes)\b/], ['muizen', /\b(muis|muizen)\b/], ['insecten', /\b(insecten|vliegen|muggen|rupsen|spinnen|kevers|insect)\b/], ['zaden', /\b(zaden|zaadjes|zaad|pitten)\b/], ['fruit', /\b(bessen|fruit|appels|besjes)\b/], ['vogels', /\b(andere vogels|vogeltjes)\b/], ['aas', /\b(dode dieren|aas|botten)\b/], ['planten', /\b(gras|planten|waterplanten)\b/], ['schelpen', /\b(schelpen|schelpdieren|mossels|mosselen)\b/], ['wormen', /\b(wormen|worm|slakken|slakjes)\b/], ['kikkers', /\b(kikkers|kikker)\b/], ['kreeftjes', /\b(kreeftjes|garnalen|garnaaltjes)\b/], ['slangen', /\b(slang|slangen|hagedis|hagedissen)\b/], ['noten', /\b(noten|eikels|nootjes)\b/]];
  const KLEUREN = { rood: 'rode|oranjerode|oranjerood|knalrode|roodbruine?|rood', blauw: 'blauwe?|lichtblauwe|felblauwe?', geel: 'gele|geel|oranjegele?|geelgroene?|knalgele?|goudgele|citroengele', groen: 'groene?|donkergroene', oranje: 'oranje|oranjegele?|knaloranje|oranjerode', roze: 'roze|rozerode|roze-oranje', zwart: 'zwarte?', wit: 'witte|wit|spierwitte?', bruin: 'bruine?|donkerbruine|chocoladebruine?', grijs: 'grijze|grijs|lichtgrijze?', paars: 'paarse?|paars-bruine' };
  const DEEL = { borst: 'borst|slabbetje|keeltje', buik: 'buik', kop: 'kop|gezichtje|petje|kapje|voorhoofd\\w*', snavel: 'snavel', poten: 'poten|pootjes', staart: 'staart', ogen: 'ogen|oog', vleugels: 'vleugels?|vleugelpunten' };
  function uiterlijkZoeken(q){
    const kl = Object.keys(KLEUREN).filter(k => new RegExp('\\b(' + KLEUREN[k] + ')\\b').test(q));
    const dl = Object.keys(DEEL).find(d => new RegExp('\\b(' + DEEL[d] + '|' + d + '(je|jes)?)\\b').test(q));
    if (!kl.length) return null;
    // "Zwart met een gele snavel": geel hoort bij de snavel, zwart bij de hele vogel.
    const bijDeel = dl ? kl.filter(k => new RegExp('\\b(' + KLEUREN[k] + ')( en \\w+)? (\\w+ )?(' + DEEL[dl] + '|' + dl + '(je|jes)?)\\b').test(q)) : [];
    const los = bijDeel.length ? kl.filter(k => !bijDeel.includes(k)) : [];
    // Kleur en lichaamsdeel moeten vlak bij elkaar staan in de beschrijving.
    const alles = ALLE_VOGELS.filter(v => {
      const t = (v.weetje + ' ' + (UITERLIJK[v.id] || '')).toLowerCase();
      if (los.length && !los.every(k => new RegExp('(^|hij is |is |helemaal |bijna |heel )(helemaal |bijna |heel )?(' + KLEUREN[k] + ')([^a-z]|$)').test(t))) return false;
      return (los.length ? bijDeel : kl).every(k => dl ? new RegExp('(^|[^a-z])(' + KLEUREN[k] + ')[^a-z][^.,]{0,14}(' + DEEL[dl] + ')([^a-z]|$)').test(t) : new RegExp('(^|[^a-z])(' + KLEUREN[k] + ')([^a-z]|$)').test(t));
    });
    return { lijst: alles, wat: los.length ? `${opsomming(los)} zijn, met ${opsomming(bijDeel)} aan hun ${dl}` : dl ? `${opsomming(kl)} aan hun ${dl} hebben` : `ergens ${opsomming(kl)} zijn` };
  }

  function lijst(basis, q, groepNaam){
    let l = basis.slice(); const delen = [];
    if (/\bwintergast(en)?\b/.test(q)) return { t: `Deze ${groepNaam} komen hier vooral in de winter:`, vogels: spreid(basis.filter(v => { const m = maandenVan(v); return WINTERGAST.includes(v.id) || !v.niveau && m && m.length < 9 && m.includes(0) && !m.includes(5); }), 9) };
    if (/\bzomergast(en)?\b/.test(q)) return { t: `Deze ${groepNaam} komen hier in de zomer broeden:`, vogels: spreid(basis.filter(v => ZOMERGAST[v.id]), 9) };
    const plek = zoekPlek(q), tijd = zoekTijd(q), eet = /\b(eet|eten|lust|lusten|jaagt|jagen|vangen|vangt)\b/.test(q) && ETEN_WOORD.find(x => x[1].test(q));
    if (eet){ l = l.filter(v => (feit(v).eet || []).includes(eet[0])); delen.push('graag ' + SOORT_ETEN[eet[0]] + ' eten'); }
    if (plek){ l = l.filter(v => zitOpPlek(v, plek) !== 'nee'); delen.push(PLEKKEN[plek].in + ' voorkomen'); }
    const reis = /\b(trekvogels?|trekken|afrika|vertrekken|vliegen weg|gaan weg|op reis)\b/.test(q);
    if (tijd && !eet && !reis){
      const tips = new Map(); tijd.maanden.forEach(m => SEIZOENEN[m].vogels.forEach(x => tips.set(x[0], true)));
      const t = l.filter(v => tips.has(v.id)); l = t.length ? t : l.filter(v => { const m = maandenVan(v); return m && m.length < 12 && tijd.maanden.some(x => m.includes(x)); });
      delen.push(tijd.in + ' extra leuk zijn om te zoeken');
    }
    // "Welke vogels zijn bijna zeldzaam?" gaat over het labeltje met de vogeltjes (js/hoe-vaak.js).
    const gewoon = /\bbijna (zeldzaam|zeldzame)\b/.test(q) ? 4 : /\bminder (gewoon|gewone)\b/.test(q) ? 3 : /\b(heel|hele|erg) (gewoon|gewone)\b/.test(q) ? 1 : /\bgewone\b|\b(zijn|is) gewoon$/.test(q) ? 2 : 0;
    if (gewoon){ l = l.filter(v => v.vogeltjes === gewoon); delen.push(VOGELTJES_NAMEN[gewoon].toLowerCase() + ' zijn'); }
    else if (/\b(zeldzaam|zeldzame)\b/.test(q)){ const n = /\bmega\b/.test(q) ? 4 : /\bsuper\b/.test(q) ? 3 : 0; l = l.filter(v => n ? v.niveau === n : v.niveau); delen.push((n ? NIVEAUS[n].toLowerCase() : 'zeldzaam') + ' zijn'); }
    if (reis){ l = l.filter(v => !WINTERGAST.includes(v.id) && (/\bafrika\b/.test(q) ? feit(v).trek === 'ver' : ['trekt', 'ver'].includes(feit(v).trek))); delen.push(/\bafrika\b/.test(q) ? 'in onze winter buiten Europa zitten, heel vaak in Afrika' : 'elk jaar op reis gaan'); }
    if (/\b(nog niet|mis ik|niet gezien)\b/.test(q)){ const g = gezieneSoorten(); l = l.filter(v => !g.has(v.id)); delen.push('jij nog niet zag'); }
    else if (/\b(heb ik|ik al|zag ik)\b/.test(q)){ const g = gezieneSoorten(); l = l.filter(v => g.has(v.id)); delen.push('jij al zag'); }
    const uit = !eet && uiterlijkZoeken(q);
    if (uit){ l = l.filter(v => uit.lijst.includes(v)); delen.push(uit.wat); }
    if (!delen.length && basis.length === ALLE_VOGELS.length) return null;
    if (!l.length) return { t: `Ik heb gezocht naar ${groepNaam} die ${opsomming(delen)}, maar ik kan er geen vinden.`, weetniet: true };
    const n = l.length;
    return { t: `${delen.length ? n === 1 ? `Ik vond er één: ${de(l[0])}!` : `Ik vond ${n} soorten ${groepNaam} die ${opsomming(delen)}.` : `Er staan ${n} ${groepNaam} op deze site.`}${n > 9 ? ' Dit zijn er een paar:' : ''}`, vogels: spreid(l, 9), totaal: n };
  }
  // Bij een lange lijst: eerst de vogels uit de Top 100, want die zie je het makkelijkst.
  const spreid = (l, n) => l.length <= n ? l : l.slice().sort((a, b) => (a.niveau ? 2 : a.meer ? 1 : 0) - (b.niveau ? 2 : b.meer ? 1 : 0)).slice(0, n);

  // Laatste redding: zoek de woorden van de vraag op in alle teksten.
  const STOP = new Set('de het een en of van in op aan is zijn die dat wat welke welk wie waar hoe kan kun je jij ik hij zij er met voor bij naar om te als ook maar niet wel heeft hebben doet doen deze dit dan nog al alle vogel vogels vogeltje soort soorten noem zeg vertel mij me eens iets over kunnen worden wordt gaat gaan heet heten ooit altijd nooit echt heel erg zo tot uit door haar hun wij we'.split(' '));
  const stam = x => { const k = x.replace(/(jes|je|en|t|s)$/, ''); return k.length > 3 ? k : x; };
  function zoekTekst(q){
    // "Waarom ..." of "kunnen vogels ...": dan is een losse vogel met toevallig dezelfde woorden geen antwoord.
    if (/^(waarom|waarvoor|hoe|hoeveel|kan|kunnen|hebben|heeft|zijn|is|mag|mogen|moet|moeten|doen|krijgen|blijven|wat (is|zijn|doe|doet|doen|moet|betekent|gebeurt))\b/.test(q) && !/\b(welke?|wie)\b|\b(vogel\w*|dier) (die|dat|met)\b/.test(q)) return null;
    const w = q.split(' ').filter(x => x.length > 3 && !STOP.has(x)); if (!w.length) return null;
    const scores = ALLE_VOGELS.map(v => {
      const t = ' ' + plat(v.weetje + ' ' + (GEKKE_WEETJES[v.id] || ''));
      return { v, n: w.filter(x => t.includes(' ' + stam(x))).length };
    }).filter(x => x.n >= Math.max(w.length > 1 ? 2 : 1, Math.ceil(w.length * .6))).sort((a, b) => b.n - a.n);
    if (!scores.length || scores.length > 12) return null;
    const best = scores.filter(x => x.n === scores[0].n).slice(0, 3).map(x => x.v), v = best[0];
    const gek = GEKKE_WEETJES[v.id] || '', inGek = w.filter(x => plat(gek).includes(stam(x))).length > w.filter(x => plat(v.weetje).includes(stam(x))).length;
    return { t: best.length === 1 ? `Bedoel je ${de(v)}? ${zin(inGek ? gek : v.weetje)}` : `Misschien bedoel je ${best.map(de).join(' of ')}?`, vogels: best };
  }

  // Weet hij het niet? Welke vragen die hij wel kent, lijken er het meest op?
  const GEWOONWOORD = new Set('vogel vogels vogeltje vogeltjes waarom welke kunnen hebben heeft worden wanneer moet moeten doen doet maken maakt altijd soms eigenlijk'.split(' '));
  const kern = q => plat(q).split(' ').filter(x => x.length > 3 && !STOP.has(x) && !GEWOONWOORD.has(x)).map(stam);
  function lijktOp(q){
    const w = kern(q); if (!w.length) return [];
    return MEER_ALGEMEEN.map(a => { const k = kern(a.v); return { v: a.v, n: w.filter(x => k.includes(x)).length }; }).filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 3).map(x => [x.v]);
  }

  // ---- Welke vogel zingt "tie-tuu"? ----
  // Iedereen schrijft een liedje anders op. Daarom maken we er eerst een soort klankschrift van: "Tie-tuuu", "ti tu" en "tie duu" worden allemaal "titu".
  const klank = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z]+/).map(w => w
    .replace(/oe/g, 'O').replace(/ie|y/g, 'i').replace(/[ao]u/g, 'W').replace(/tsj|sj/g, 'tj').replace(/x/g, 'ks').replace(/ch/g, 'g').replace(/[cq]/g, 'k')
    .replace(/d/g, 't').replace(/v/g, 'f').replace(/z/g, 's').replace(/(.)\1+/g, '$1').replace(/([aeiouOW])h$/, '$1')).join('');
  // "titutitutitu" is drie keer "titu".
  function stukje(s){
    for (let n = 2; n * 2 <= s.length; n++) if (s.length % n === 0 && s.slice(0, n).repeat(s.length / n) === s) return { s: s.slice(0, n), keer: s.length / n };
    // Halverwege gestopt: "tie-tuu, tie-tuu, tie".
    for (let n = 3; n * 2 < s.length; n++) if (s.slice(0, n).repeat(Math.ceil(s.length / n)).slice(0, s.length) === s) return { s: s.slice(0, n), keer: Math.floor(s.length / n) };
    return { s, keer: 1 };
  }
  // Hoe vaak een stukje herhaald wordt, telt niet altijd even precies mee.
  const kort = s => s.replace(/(.{2,}?)\1+/g, '$1');
  const KLANKLIJST = [];
  Object.keys(KLANKEN).forEach(id => {
    const v = ALLE_VOGELS.find(x => x.id === id);
    if (v) KLANKEN[id].forEach(t => { const k = klank(t); KLANKLIJST.push({ v, s: stukje(k).s, kort: kort(k) }); });
  });
  function klankZoeken(tekst, streng){
    const k = klank(tekst); if (k.length < 2) return [];
    const { s, keer } = stukje(k), uniek = l => l.map(x => x.v).filter((v, i, a) => a.indexOf(v) === i);
    if (streng && s.length < 4 && keer < 2) return [];
    let l = uniek(KLANKLIJST.filter(x => x.s === s));
    // "Tuu-tie, tuu-tie": hetzelfde liedje, maar halverwege begonnen.
    if (!l.length && keer > 1) l = uniek(KLANKLIJST.filter(x => x.s.length === s.length && (x.s + x.s).includes(s)));
    if (!l.length && !streng){
      const kk = kort(k);
      l = uniek(KLANKLIJST.filter(x => x.kort === kk));
      if (!l.length){
        const d = KLANKLIJST.map(x => ({ v: x.v, d: Math.min(afstand(s, x.s), afstand(kk, x.kort)), n: Math.min(s.length, x.s.length) })).filter(x => x.d <= (x.n > 7 ? 2 : x.n > 3 ? 1 : 0)).sort((a, b) => a.d - b.d);
        l = uniek(d.filter(x => x.d === d[0].d));
      }
    }
    return l;
  }
  // Woorden om de klank heen: "welke vogel zingt er in de tuin ...".
  const OMHEEN = new Set((Array.from(STOP).join(' ') + ' zingt zing zingen zong roept roep roepen riep zegt zei fluit fluiten floot klinkt klinken klonk maakt maken geluid geluiden geluidje liedje lied zang hoor hoorde horen gehoord hoort steeds telkens vaak net zoiets ongeveer beetje buiten vandaag vanochtend vanmorgen ochtend ochtends avond avonds nacht nachts s t n tuin bos park boom water riet onze mijn is weet weten weetje').split(' '));
  function klankVraag(vraag){
    const q = plat(vraag);
    const wie = /\b(welke?|wat voor( een)?|wat is dat voor( een)?) (\w+ )?(vogels?|vogeltjes?|dier)\b|\bwie\b|\bvan (welke|wie)\b|\b(ik|we) (hoor|hoorde|horen|hoorden)\b|\b(hoor|hoorde) ik\b|\bgehoord\b|\bwat (zingt|roept|fluit)\b/.test(q);
    const doet = /\b(zingt?|zingen|zong|roept?|roepen|riep|zegt|zei|fluit|fluiten|floot|doet|gaat|klinkt|klonk|maakt|geluid|geluidje|liedje|lied|zang|hoor|hoorde|horen|hoort|gehoord)\b/.test(q);
    const m = String(vraag).match(/(?:^|[\s:(])['"“”„‘’`´«»]+([^\s'"“”„‘’`´«»].*?)['"“”„‘’`´«»]+(?=$|[\s?.!,;)])/);
    const kaal = String(vraag).replace(/['’`´]/g, ' ').split(/\s+/).filter(w => plat(w))
      .filter((w, i, a) => !OMHEEN.has(plat(w)) || [a[i - 1], a[i + 1]].some(x => x && plat(x) === plat(w))); // "hoe hoe" is wel een klank
    const tekst = m && wie ? m[1] : kaal.join(' ');
    if (!tekst) return null;
    const vraagt = wie && doet || !!(m && wie);
    // Alleen "tie-tuu tie-tuu" typen mag ook, maar een vogelnaam is dan gewoon een vogelnaam.
    if (!vraagt && (vindVogels(q).vogels.length || wat(q) || kaal.length < q.split(' ').length && !/-/.test(tekst))) return null;
    const lijktKlank = !!m || stukje(klank(tekst)).keer > 1 && !/ .* .* .* .* .* .* .* .* /.test(tekst) || /[a-z]-[a-z]/i.test(tekst);
    let l = klankZoeken(tekst, !vraagt || !lijktKlank);
    // Eén los woord na "welke vogel roept" mag ook kort zijn: "kwak", "tjak".
    if (!l.length && vraagt && kaal.length === 1 && !/^(wit|tik|pink|tak)$/i.test(plat(tekst))) l = klankZoeken(tekst + ' ' + tekst, true);
    if (!l.length && vraagt){
      // Staan er nog andere woorden bij? Zoek dan het langste stukje dat precies klopt.
      for (let n = kaal.length - 1; n > 0 && !l.length; n--) for (let i = 0; i + n <= kaal.length && !l.length; i++) l = klankZoeken(kaal.slice(i, i + n).join(' '), true);
    }
    if (!l.length){
      if (!vraagt || !lijktKlank || vindVogels(q).vogels.length) return null;
      return { t: 'Hmm, dat liedje herken ik niet. Je kunt het ook anders opschrijven, zoals "tie-tuu" of "tjif-tjaf". Of luister bij een vogel op deze site of je hetzelfde hoort!', weetniet: true };
    }
    if (l.length > 1) return { t: `Dat kan ${opsomming(l.slice(0, 4).map(de)).replace(' en ', ' of ')} zijn. Tik ze aan en luister welke het is!`, vogels: l.slice(0, 4), kies: 'geluid' };
    const v = l[0], heeft = typeof GELUIDEN !== 'undefined' && GELUIDEN[v.id];
    return Object.assign({ t: `Dat klinkt als ${de(v)}! Zijn geluid schrijf je ongeveer zo: "${KLANKEN[v.id][0]}".${heeft ? ' Tik op de luidspreker en luister of het klopt.' : ''}`, vogels: [v], over: v, soort: 'geluid' }, heeft ? { geluid: v } : {});
  }

  // ---- Antwoord geven ----
  const VOORBEELDEN = ['Ik zag een klein bruin vogeltje, welke is het?', 'Komt de ijsvogel in de stad voor?', 'Wat eet een buizerd?', 'Wie is groter, de roek of de kauw?', 'Hoe snel vliegt een wilde eend?', 'Wie is sneller, de spreeuw of de houtduif?', 'Hoeveel eieren legt een koolmees?', 'Welke vogels eten vis?', 'Hoe klinkt een bosuil?', 'Welke vogel zingt tie-tuu, tie-tuu?', 'Waarom zingen vogels?', 'Welke uilen zijn er?', 'Wat is de kleinste vogel?', 'Welke vogels zie ik in de winter?', 'Is de zeearend zeldzaam?', 'Wat is het verschil tussen de matkop en de glanskop?',
    'Waarom heet de kievit zo?', 'Hoe heet een merel in het Engels?', 'Hoe breed zijn de vleugels van een zeearend?', 'Hoe diep duikt een aalscholver?'].concat(MEER_ALGEMEEN.filter((a, i) => i % 3 === 0).map(a => a.v));
  let vorige = null; // de laatste vogel, voor "en wat eet hij?"

  // Kinderwoorden: een bek is een snavel, een jongetje is een mannetje.
  const kindertaal = q => q.replace(/\bbekje\b/g, 'snaveltje').replace(/\bbek\b/g, 'snavel').replace(/\bzeemeeuw/g, 'meeuw').replace(/\bswaar\b/g, 'zwaar').replace(/\b(een )?(jongen|jongetje) of (een )?(meisje|meid)\b/g, 'mannetje of vrouwtje').replace(/\bmeisjes?\b/g, 'vrouwtje').replace(/\bjongetjes?\b/g, 'mannetje');
  const PLEKVRAAG = [['In de tuin', ' in de tuin'], ['In het bos', ' in het bos'], ['Bij het water', ' bij het water'], ['In een weiland', ' in het weiland'], ['Aan zee', ' aan zee']];
  const KLEURVRAAG = ['bruin', 'zwart', 'grijs', 'geel', 'rood', 'blauw', 'groen', 'wit'];

  // "Klein bruin vogeltje in de tuin": zoek op grootte, kleur en gedrag (js/herken.js).
  function omschrijving(q, vraag){
    const plek = zoekPlek(q), tijd = zoekTijd(q), maand = new Date().getMonth();
    const r = herkenVogel(q, { plek, opPlek: v => zitOpPlek(v, plek) !== 'nee', nuWeg: v => { const m = tijd ? tijd.maanden : [maand]; if (ZOMERGAST[v.id]) return !m.some(x => ZOMERGAST[v.id].includes(x)); const w = WINTERGAST.includes(v.id) ? [9, 10, 11, 0, 1, 2] : maandenVan(v); return !!w && !m.some(x => w.includes(x)); } });
    if (!r) return null;
    const kaal = vraag.replace(/[\s?!.]+$/, '');
    const vragen = !r.kleur ? KLEURVRAAG.map(k => [k.charAt(0).toUpperCase() + k.slice(1), kaal + ', ' + k]) : !plek ? PLEKVRAAG.map(([l, t]) => [l, kaal + t]) : [];
    const een = r.vogels.length === 1;
    return { t: `${r.precies ? een ? `Dat lijkt wel ${de(r.vogels[0])}!` : 'Het kan één van deze zijn. De beste gok staat vooraan.' : een ? `Precies zo ken ik hem niet, maar misschien is het ${de(r.vogels[0])}.` : 'Precies zo ken ik hem niet, maar misschien is het één van deze.'} Tik erop en kijk of hij het is.${vragen.length ? r.kleur ? ' Waar zag je hem?' : ' Welke kleur had hij het meest?' : ''}`, vogels: r.vogels, vragen };
  }

  // "Van Nederland": dan tellen gasten die hier bijna nooit komen niet mee.
  const vanHier = (l, q) => /\b(nederland|nederlandse|hier|ons land)\b/.test(q) ? l.filter(v => !(v.niveau > 1)) : l;

  function antwoord(vraag){
    const q = kindertaal(plat(vraag));
    if (!q) return { t: 'Typ een vraag over vogels, dan zoek ik het voor je op!' };
    // "Hoe hoor ik het verschil tussen fitis en tjiftjaf?": dan zijn dat namen, geen klanken.
    const tweeNamen = vindVogels(q).vogels.length > 1 && /\b(verschil|anders|of|en|dan)\b/.test(q);
    const zang = tweeNamen ? null : klankVraag(vraag);
    if (zang){ if (zang.over) vorige = zang.over; return zang; }
    const { vogels, groepen, rest, gegokt } = vindVogels(q);
    // Weet je zelf niet welke vogel het was?
    if (/\bweet( ik)? niet (meer )?(welke|wat voor|hoe)\b|\bwelke vogel (was|is) (dat|het|dit)$|^(weet ik niet|geen idee)$/.test(q) && (!vogels.length || gegokt) && !herkenVogel(q, { plek: null, opPlek: () => true, nuWeg: () => false }))
      return { t: 'Dan zoeken we het samen uit! Hoe zag hij eruit? Typ bijvoorbeeld: "een klein bruin vogeltje met een rode borst". Of tik eerst op een grootte.', vragen: [['Klein, als een mus', 'Ik zag een klein vogeltje'], ['Zo groot als een merel of duif', 'Ik zag een vogel zo groot als een merel'], ['Groot, als een eend', 'Ik zag een grote vogel']] };
    const klaar = r => { if (r.vogels && r.vogels.length === 1) vorige = r.vogels[0]; return r; };
    const over = (v, soort) => { vorige = v; const r = OVER[soort || 'alles'](v, rest); return Object.assign({ vogels: [v], over: v, soort: soort || 'alles' }, r, gegokt ? { t: `Ik denk dat je ${de(v)} bedoelt. ${r.t}` } : {}); };

    // "Zo groot als een merel": dat gaat niet over de merel zelf.
    if (/\bzo groot als (een |de )?(merel|duif|spreeuw)\b/.test(q)){
      const l = ['merel', 'spreeuw', 'zanglijster', 'houtduif', 'turkse-tortel', 'ekster', 'gaai', 'grote-bonte-specht', 'kauw'].map(id => ALLE_VOGELS.find(v => v.id === id));
      return { t: 'Dan is hij middelgroot. Deze zie je het vaakst. Staat hij erbij?', vogels: l, vragen: KLEURVRAAG.map(k => [k.charAt(0).toUpperCase() + k.slice(1), `Ik zag een ${k === 'wit' ? 'witte' : k === 'rood' ? 'rode' : k === 'geel' ? 'gele' : k === 'grijs' ? 'grijze' : k + 'e'} vogel`]) };
    }
    // Vragen over één vogel die hij precies weet, gaan voor een algemeen antwoord.
    const eigen = vogels.length === 1 && !gegokt && ({ engels: ENGELS, naam: NAAM_UITLEG, span: SPANWIJDTE, snel: Object.assign({}, KMU, SNELHEID), duikt: DUIKT, uitvliegen: UITVLIEGEN, eikleur: EI_KLEUR, paarnaam: ENGELS }[wat(rest)] || {})[vogels[0].id];
    // Twee vogels: vergelijken.
    const tweeling = MEER_ALGEMEEN.find(a => a.twee && a.re.test(q));
    if (vogels.length > 1 && !tweeling){ vorige = vogels[0]; return vergelijk(vogels[0], vogels[1], q); }

    // Vragen over alle vogels samen ("Waarom zingen vogels?") en gewoon praten.
    const extra = MEER_ALGEMEEN.find(a => a.re.test(q) && (!a.moet || a.moet.test(q)) && (!a.niet || !a.niet.test(q)) && (!a.alleen || !vogels.length || gegokt));
    const alg = !eigen && (extra || ALGEMEEN.find(a => a.re.test(q) && (!vogels.length || gegokt || a.altijd)));
    if (alg) return Object.assign(alg.vragen ? { vragen: alg.vragen } : {}, alg.kies ? { kies: alg.kies } : {}, alg.knop ? { knop: alg.knop } : {}, { t: alg.t, vogels: (alg.vogels || []).map(id => ALLE_VOGELS.find(v => v.id === id)).filter(Boolean) });

    // Geen naam, wel een omschrijving.
    if ((!vogels.length || gegokt) && !groepen.length && !/\b(eet|eten|legt|nest|waarom|hoeveel|zeldzaam|kleinste|grootste|zwaarste)\b/.test(q)){
      const o = omschrijving(q, vraag); if (o) return klaar(o);
    }

    if (vogels.length === 1){
      const v = vogels[0], soort = wat(rest);
      if (/\bbroedvogels?\b/.test(rest)){
        const z = ([v.weetje, GEKKE_WEETJES[v.id] || ''].join(' ').match(/[^.!?]+[.!?]+/g) || []).map(t => t.trim()).find(t => /\bbroed(t|en)\b/.test(t));
        vorige = v;
        if (WINTERGAST.includes(v.id)) return { t: `${OVER.wanneer(v, '').t} Broeden doet hij vooral ergens anders.`, vogels: [v], over: v };
        return { t: z ? `Dit weet ik erover: ${z}` : `Of ${de(v)} in Nederland broedt, staat niet in mijn boekje. ${OVER.waar(v, '').t}`, vogels: [v], over: v, weetniet: !z };
      }
      if (!soort && rest.split(' ').filter(x => x.length > 3 && !STOP.has(x)).length){
        // Er wordt iets gevraagd wat hij niet kent. Eerlijk zeggen, en vertellen wat er wel is.
        const r = OVER.alles(v); vorige = v;
        const tekst = [v.weetje, GEKKE_WEETJES[v.id] || '', UITERLIJK[v.id] || ''].find(t => rest.split(' ').some(x => x.length > 3 && !STOP.has(x) && (' ' + plat(t)).includes(' ' + stam(x))));
        if (tekst) return { t: zin(tekst), vogels: [v], over: v, soort: 'alles' };
        return { t: `Dat weet ik niet precies. Dit weet ik wel over ${de(v)}: ${r.t}`, vogels: [v], over: v, weetniet: true };
      }
      return over(v, soort);
    }

    const veel = /\b(welke|noem|alle|hoeveel soorten|wat voor|lijst|laat|soorten|zijn er)\b/.test(q);
    if (groepen.length){
      const g = groepen[0];
      const rec = record(q, vanHier(g.lijst, q), g.meer); if (rec) return klaar(rec);
      if (/\b(waarom|hoe komt|hoezo)\b|^(kunnen|kan|zijn|hebben|heeft|hoe|mogen|mag)\b/.test(q) && !wat(rest) && !/\bzijn er\b/.test(q) || /\bwaarom\b/.test(q)) return zoekTekst(q) || { t: `Dat weet ik niet precies. Wel kan ik je van alles vertellen over deze ${g.meer}. Tik er maar een aan!`, vogels: spreid(g.lijst, 6), weetniet: true, kies: null };
      if (veel || g.meervoud && !wat(rest)) return klaar(lijst(g.lijst, rest, g.meer));
      const soort = wat(rest);
      // "Ik zag een bruine meeuw": zoek binnen de groep verder op kleur.
      const kleur = uiterlijkZoeken(q), dan = kleur ? g.lijst.filter(v => kleur.lijst.includes(v)) : [];
      if (g.een === 'meeuw' && /\b(bruin|bruine|gevlekt|gevlekte)\b/.test(q)) return { t: 'Een bruin gevlekte meeuw is bijna altijd een jonge meeuw. Pas na een paar jaar wordt hij wit met grijs. Vaak is het een van deze.', vogels: ['zilvermeeuw', 'kleine-mantelmeeuw', 'stormmeeuw'].map(id => ALLE_VOGELS.find(v => v.id === id)) };
      if (g.een === 'meeuw' && /\b(vlekje|stipje|stip|vlek)\b.*\b(oog|ogen|oor|kop)\b/.test(q)) return klaar({ t: 'Dat lijkt de kokmeeuw wel! In de winter is zijn bruine kop weg, en houdt hij alleen een donker stipje achter zijn oog over.', vogels: [ALLE_VOGELS.find(v => v.id === 'kokmeeuw')] });
      if (dan.length && dan.length < 10) return klaar({ t: dan.length === 1 ? `Dat lijkt wel ${de(dan[0])}! Tik erop en kijk of hij het is.` : `Het kan één van deze ${g.meer} zijn. Tik erop en kijk of hij het is.`, vogels: dan });
      const kies = spreid(g.lijst, 9);
      return { t: `Er zijn ${g.lijst.length} soorten ${g.meer} op deze site. Welke bedoel je?`, vogels: kies, kies: soort };
    }
    const rec = record(q, vanHier(ALLE_VOGELS, q), 'vogels'); if (rec) return klaar(rec);
    if (/\bhoeveel\b/.test(q) && /\b(heb ik|zag ik|ik al|mijn)\b/.test(q)){
      const jr = zoekJaar(q);
      if (jr){
        const s = jaarStand(leesWaarnemingen().filter(w => ALLE_VOGELS.some(v => v.id === w.vogel)), jr.jaar), n = s.soorten.length;
        return { t: n ? `${hoofd(jr.in)} zag jij ${n} ${n === 1 ? 'soort' : 'soorten'}.${!s.nieuw ? '' : s.nieuw === n ? ' Allemaal nieuw voor je lijst!' : ` Daarvan ${s.nieuw === 1 ? 'was er 1' : `waren er ${s.nieuw}`} nieuw voor je lijst!`}` : `${hoofd(jr.in)} heb je nog geen vogels opgeschreven.`, knop: ['Naar Mijn vogels', 'mijn-vogels.html'] };
      }
      const n = gezieneSoorten().size;
      return { t: n ? `Jij zag al ${n} ${n === 1 ? 'soort' : 'soorten'}! Je rang is: ${rang(n).naam}.` : 'Nog geen! Zet je eerste vogel bij "Mijn vogels".', knop: ['Naar Mijn vogels', 'mijn-vogels.html'] };
    }

    // "En wat eet hij?" gaat over de vorige vogel.
    const soort = wat(q);
    if (vorige && soort && !veel && !/\bvogels?\b/.test(q) && (/\b(hij|hem|zij|ze|haar|die|deze|het|zijn|hun)\b/.test(q) || /^(en|waar|wanneer|hoe)\b/.test(q))) return over(vorige, soort);

    const geenLijst = /^(waarom|waarvoor|hoe(?!veel)|kunnen|hebben|mag|mogen|moet|wat (is|zijn|doe|doen|doet|moet|betekent|gebeurt))\b/.test(q) && !/\bwelke\b/.test(q);
    const l = geenLijst ? null : lijst(ALLE_VOGELS, q, 'vogels'); if (l) return klaar(l);
    const t = zoekTekst(q); if (t) return klaar(t);
    const lijkt = lijktOp(q);
    if (lijkt.length) return { t: 'Hmm, dat weet ik niet precies. Maar op deze vragen weet ik het antwoord wel:', weetniet: true, vragen: lijkt };
    return { t: 'Hmm, dat weet ik niet. Zet de naam van een vogel in je vraag, of vertel hoe hij eruitzag. Probeer bijvoorbeeld:', weetniet: true, vragen: [['Wat eet een merel?'], ['Klein bruin vogeltje', 'Ik zag een klein bruin vogeltje'], ['Hoe slapen vogels?']] };
  }

  return { antwoord, VOORBEELDEN, vergeet(){ vorige = null; }, de, NAMEN };
})();
