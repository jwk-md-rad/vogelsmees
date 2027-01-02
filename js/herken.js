// "Ik zag een klein bruin vogeltje, welke is het?" Vogels herkennen aan grootte, kleur en gedrag (voor js/vraagbaak.js).
// HERKEN: hoe een beginner de vogel zou omschrijven. Eerst de kleuren van het hele lijf, dan per deel, en na + wat hij doet of heeft.
// De volgorde telt mee: bij gelijke stand komt de bekendste vogel eerst. De grootte komt uit FEITEN (js/vraagfeiten.js).
const HERKEN = {
  'winterkoning': 'bruin + staartop rond hard struik grond',
  'huismus': 'bruin grijs; kop grijs bruin; borst zwart; buik grijs + groep struik grond',
  'heggenmus': 'bruin grijs; kop grijs; borst grijs + struik grond',
  'roodborst': 'bruin wit; borst oranje; kop oranje; buik wit + rond tam grond struik',
  'koolmees': 'geel zwart wit groen; kop zwart wit; buik geel; borst geel; rug groen + ondersteboven groep',
  'pimpelmees': 'blauw geel wit; kop blauw wit; buik geel; borst geel; vleugels blauw; staart blauw + ondersteboven groep',
  'merel': 'zwart bruin; snavel oranje geel; ogen geel; kop zwart + grond hard',
  'ekster': 'zwart wit; kop zwart; buik wit; vleugels blauw wit; staart groen zwart + langestaart krijst grond',
  'houtduif': 'grijs; borst roze; vleugels wit; nek wit + grond',
  'turkse-tortel': 'beige grijs; nek zwart; ogen rood + grond',
  'spreeuw': 'zwart paars groen bruin; snavel geel; poten roze + stippen groep grond',
  'vink': 'roze bruin oranje; borst roze oranje; buik roze; kop blauw grijs; vleugels wit + grond',
  'staartmees': 'zwart wit roze; kop wit; buik wit roze + langestaart rond groep',
  'putter': 'bruin geel rood; kop rood wit zwart; vleugels geel zwart + groep',
  'groenling': 'groen geel; vleugels geel; borst groen; snavel roze',
  'ringmus': 'bruin; kop bruin wit; nek wit + groep',
  'zanglijster': 'bruin wit; borst wit; buik wit + stippen grond hard',
  'boomkruiper': 'bruin wit; buik wit + stam',
  'boomklever': 'blauw grijs oranje; rug blauw grijs; buik oranje; kop blauw zwart + stam ondersteboven klopt',
  'grote-bonte-specht': 'zwart wit rood; kop rood zwart; buik rood wit; staart rood zwart + klopt stam',
  'groene-specht': 'groen; kop rood; staart geel; rug groen + klopt stam grond',
  'gaai': 'bruin roze; vleugels blauw; staart zwart + krijst',
  'kauw': 'zwart grijs; nek grijs; ogen wit blauw + groep',
  'zwarte-kraai': 'zwart; snavel zwart; kop zwart + grond',
  'roek': 'zwart; snavel grijs wit + groep grond',
  'stadsduif': 'grijs; nek groen paars; ogen oranje; poten rood + groep grond tam',
  'halsbandparkiet': 'groen; snavel rood; nek roze zwart + langestaart krijst groep',
  'witte-kwikstaart': 'zwart wit grijs; kop wit zwart; rug grijs; borst zwart + wipt langestaart grond',
  'zwarte-roodstaart': 'zwart grijs; staart oranje; borst zwart + wipt',
  'gekraagde-roodstaart': 'oranje zwart grijs; staart oranje; borst oranje; buik oranje; kop zwart wit',
  'goudvink': 'roze zwart grijs; buik roze rood; borst roze rood; kop zwart',
  'zwartkop': 'grijs; kop zwart bruin',
  'tjiftjaf': 'groen bruin geel; poten zwart + ',
  'fitis': 'groen geel; poten beige',
  'goudhaan': 'groen; kop geel + rond',
  'vuurgoudhaan': 'groen; kop oranje wit',
  'zwarte-mees': 'zwart wit grijs; kop zwart wit; nek wit',
  'glanskop': 'bruin; kop zwart',
  'kuifmees': 'bruin; kop wit zwart + kuif',
  'keep': 'oranje zwart wit; borst oranje; kop zwart; staart wit + groep',
  'sijs': 'geel groen zwart; kop zwart; borst geel; vleugels geel zwart + groep ondersteboven',
  'appelvink': 'bruin oranje; snavel grijs',
  'koperwiek': 'bruin; vleugels rood; kop wit + stippen groep grond',
  'kramsvogel': 'bruin grijs; kop grijs; rug bruin + stippen groep grond',
  'grote-lijster': 'bruin grijs + stippen grond',
  'grauwe-vliegenvanger': 'grijs bruin',
  'boerenzwaluw': 'blauw zwart wit; kop rood; borst rood; buik wit + langestaart snelvliegen',
  'huiszwaluw': 'zwart wit blauw; buik wit + snelvliegen groep',
  'gierzwaluw': 'zwart bruin + snelvliegen krijst groep',
  'koekoek': 'grijs; buik wit; borst grijs + langestaart strepen',
  'ijsvogel': 'blauw oranje; rug blauw; buik oranje; borst oranje + duikt snelvliegen',
  'wilde-eend': 'bruin grijs; kop groen; snavel geel; poten oranje; vleugels blauw + zwemt groep',
  'meerkoet': 'zwart; snavel wit; kop zwart wit + zwemt duikt',
  'waterhoen': 'zwart bruin; snavel rood geel; poten groen geel; kop rood + zwemt wipt',
  'blauwe-reiger': 'grijs; kop wit zwart; snavel geel + langepoten langenek stil',
  'knobbelzwaan': 'wit; snavel oranje + langenek zwemt',
  'fuut': 'bruin wit; borst wit; kop oranje zwart + kuif duikt zwemt langenek',
  'dodaars': 'bruin; nek rood + duikt zwemt rond',
  'kuifeend': 'zwart wit; buik wit; ogen geel; kop zwart + kuif duikt zwemt',
  'tafeleend': 'grijs; kop rood bruin; borst zwart + duikt zwemt',
  'nijlgans': 'bruin; kop bruin; vleugels wit; poten roze + zwemt krijst',
  'grauwe-gans': 'grijs bruin; snavel oranje; poten roze + groep langenek',
  'canadese-gans': 'bruin zwart; kop zwart wit + groep langenek zwemt',
  'brandgans': 'zwart wit grijs; kop wit zwart; nek zwart + groep',
  'krakeend': 'grijs; vleugels wit + zwemt', 'smient': 'grijs roze; kop bruin geel; borst roze + zwemt groep',
  'slobeend': 'wit bruin groen; kop groen; buik bruin + zwemt', 'wintertaling': 'grijs; kop bruin groen + zwemt', 'bergeend': 'wit zwart oranje; snavel rood; kop groen zwart; borst oranje + zwemt',
  'aalscholver': 'zwart; kop zwart; snavel geel + duikt zwemt langenek stil',
  'grote-zilverreiger': 'wit; poten zwart; snavel geel + langepoten langenek stil',
  'kleine-zilverreiger': 'wit; poten zwart geel; snavel zwart + langepoten langenek',
  'ooievaar': 'wit zwart; snavel rood; poten rood; vleugels zwart + langepoten langenek langesnavel',
  'lepelaar': 'wit; poten zwart; snavel zwart + langepoten langenek langesnavel',
  'kokmeeuw': 'wit grijs; kop bruin wit; snavel rood; poten rood + groep krijst',
  'zilvermeeuw': 'wit grijs; snavel geel; poten roze + krijst groep', 'kleine-mantelmeeuw': 'wit zwart; rug zwart grijs; poten geel; snavel geel + krijst', 'stormmeeuw': 'wit grijs; poten geel groen; snavel geel',
  'visdief': 'wit; kop zwart; snavel rood; poten rood + duikt krijst',
  'kievit': 'zwart wit groen; kop zwart; buik wit; borst zwart; rug groen + kuif groep',
  'scholekster': 'zwart wit; snavel oranje rood; ogen rood; poten roze; kop zwart + langesnavel krijst groep',
  'grutto': 'bruin oranje; borst oranje; kop oranje + langesnavel langepoten', 'tureluur': 'bruin; poten oranje rood; snavel oranje rood + langepoten krijst',
  'wulp': 'bruin + langesnavel langepoten strepen', 'bonte-strandloper': 'bruin grijs; buik zwart wit + groep',
  'gele-kwikstaart': 'geel; buik geel; borst geel; rug groen + wipt langestaart', 'grote-gele-kwikstaart': 'geel grijs; buik geel; rug grijs + wipt langestaart',
  'veldleeuwerik': 'bruin + kuif strepen hard', 'graspieper': 'bruin + strepen stippen',
  'rietgors': 'bruin; kop zwart; nek wit', 'blauwborst': 'bruin; borst blauw', 'kleine-karekiet': 'bruin; borst wit beige', 'roodborsttapuit': 'bruin oranje zwart; kop zwart; borst oranje; nek wit',
  'kneu': 'bruin rood; borst rood roze; kop rood grijs + groep', 'geelgors': 'geel bruin; kop geel; borst geel; buik geel', 'nachtegaal': 'bruin; staart rood bruin + hard nacht struik', 'grasmus': 'bruin; borst wit; kop grijs + struik',
  'fazant': 'bruin rood; kop rood groen; nek wit + langestaart grond', 'patrijs': 'bruin grijs; kop oranje + rond grond groep',
  'buizerd': 'bruin wit; poten geel + roof stil', 'torenvalk': 'bruin oranje; kop grijs; rug bruin; staart grijs + roof bidt', 'sperwer': 'grijs bruin; poten geel; ogen geel; buik oranje + roof strepen snelvliegen',
  'slechtvalk': 'grijs; kop zwart + roof snelvliegen strepen', 'bruine-kiekendief': 'bruin; kop geel beige + roof', 'havik': 'grijs bruin; ogen geel oranje + roof strepen', 'zeearend': 'bruin; snavel geel; staart wit + roof',
  'bosuil': 'bruin; ogen zwart + uil nacht', 'kerkuil': 'wit oranje; kop wit; ogen zwart + uil nacht krijst', 'ransuil': 'bruin; ogen oranje + uil nacht kuif', 'steenuil': 'bruin; ogen geel + uil stippen nacht',
  'zwarte-specht': 'zwart; kop rood + klopt stam', 'kleine-bonte-specht': 'zwart wit rood; kop rood; rug zwart wit + klopt stam strepen', 'middelste-bonte-specht': 'zwart wit rood; kop rood; buik roze + klopt stam',
  'raaf': 'zwart; snavel zwart', 'bonte-kraai': 'grijs zwart; kop zwart; vleugels zwart', 'holenduif': 'grijs; nek groen', 'bonte-vliegenvanger': 'zwart wit; buik wit', 'mandarijneend': 'oranje paars groen wit; snavel rood + zwemt',
  'bankivahoen': 'oranje rood zwart bruin; kop rood; nek oranje geel; staart zwart groen + langestaart grond groep hard'
};

const herkenVogel = (function () {
  const KLEUR = { zwart: 'zwarte?|donkere?', wit: 'witte|wit|spierwitte?', grijs: 'grijze|grijs|grijsachtige?', bruin: 'bruine?|bruinige?|lichtbruine?|donkerbruine?|bruinachtige?', rood: 'rode|rood|rodige?|knalrode?|donkerrode?|felrode?',
    oranje: 'oranje|oranjerode?|oranjerood|knaloranje|oranjeachtige?', geel: 'gele|geel|felgele?|knalgele?|lichtgele?|geelachtige?', groen: 'groene?|felgroene?|knalgroene?|lichtgroene?|donkergroene?', blauw: 'blauwe?|felblauwe?|knalblauwe?|lichtblauwe?|donkerblauwe?', roze: 'roze', paars: 'paarse?', beige: 'beige|lichtbruine?|creme' };
  const LIJKT = { rood: ['oranje', 'roze'], oranje: ['rood'], roze: ['rood'], beige: ['bruin'], paars: ['roze'] };
  const DEEL = { kop: 'kop|kopje|hoofd|hoofdje|koppetje|gezicht|gezichtje|petje|wangen?', borst: 'borst|borstje|keel|keeltje', buik: 'buik|buikje|onderkant', snavel: 'snavel|snaveltje|bek|bekje', poten: 'poten|pootjes|poot|benen', staart: 'staart|staartje', ogen: 'ogen|oog|oogjes', rug: 'rug|rugje|bovenkant', vleugels: 'vleugels?|vleugeltjes', nek: 'nek|hals' };
  const DOET = {
    staartop: /\bstaart(je)?( \w+){0,2} (omhoog|rechtop|recht)\b|\b(omhoog|rechtop)( \w+){0,2} staart(je)?\b|\bwipstaart/, langestaart: /\blange? (\w+ )?staart(je)?\b|\bstaart(je)? (is|was) (heel |erg )?lang/,
    klopt: /\b(klopt?|klopte|kloppen|hakt|hakte|hameren|hamert|timmert|timmerde|roffelt?|roffelde|pikt|pikte|tikt|tikte)\b.*\b(boom|stam|hout|tak|bomen)\b|\b(boom|stam|hout|tak)\b.*\b(klopt?|klopte|hakt|hakte|hamert|timmert|roffelt|roffelde|pikt|pikte|tikt|tikte)\b/,
    stam: /\b(stam|boomstam|boom)\b.*\b(klimt|klom|loopt|liep|kruipt|kroop|klimmen|lopen)\b|\b(klimt|klom|loopt|liep|kruipt|kroop)\b.*\b(stam|boomstam|boom)\b/, ondersteboven: /\bondersteboven\b|\b(hangt|hing|loopt|liep) op zijn kop\b|\bkop naar beneden\b/,
    bidt: /\b(stil|hangt|hing|hangen)\b.*\blucht\b|\bbidt\b/, krijst: /\b(krijst?|krijste|krijsen|schreeuwt|schreeuwde|gilt|gilde|herrie|lawaai)\b/, langepoten: /\blange (\w+ )?(poten|benen)\b/, langenek: /\blange (\w+ )?(nek|hals)\b/, langesnavel: /\blange (\w+ )?(snavel|bek)\b/,
    kuif: /\b(kuif|kuifje)\b/, wipt: /\b(wipt|wipte|wippen|kwispelt|trilt)\b/, duikt: /\b(duikt|dook|duiken|onder water)\b/, zwemt: /\b(zwemt|zwom|zwemmen|dobbert)\b/, groep: /\b(groepje|groep|zwerm|heel veel tegelijk)\b/, stippen: /\b(stippen|stipjes|stippels|vlekjes|vlekken|spikkels|gestippelde?|gespikkelde?|gevlekte?)\b/,
    strepen: /\b(strepen|streepjes|gestreepte?)\b/, rond: /\b(rond|ronde|bolletje|dik|dikke|dikkig|mollig)\b/, hard: /\b(zingt|zong) (heel |erg )?(hard|luid|mooi)\b/, roof: /\b(roofvogel|klauwen|kromme snavel|haaksnavel)\b/, nacht: /\b(nachts|in het donker)\b/, snelvliegen: /\bvliegt (heel |super|erg )?snel\b|\bvloog (heel |super|erg )?snel\b/, tam: /\b(tam|niet bang)\b/, grond: /\bop de grond\b/, struik: /\b(struik|struiken|heg|haag)\b/
  };
  const kaarten = new Map();
  function kaart(id){
    if (!kaarten.has(id)){
      const [kl, doet] = HERKEN[id].split('+'), delen = kl.split(';').map(t => t.trim()), k = { alg: delen[0].split(' ').filter(Boolean), doet: (doet || '').trim().split(' '), deel: {} };
      delen.slice(1).forEach(d => { const [naam, ...kleuren] = d.split(' '); k.deel[naam] = kleuren; });
      kaarten.set(id, k);
    }
    return kaarten.get(id);
  }
  const RE = {}; Object.keys(KLEUR).forEach(k => { RE[k] = new RegExp('\\b(' + KLEUR[k] + ')\\b'); });

  // Wat staat er allemaal in de vraag?
  function lees(q){
    const w = { delen: [], kleuren: [], doet: Object.keys(DOET).filter(d => DOET[d].test(q)), maat: null };
    let rest = q;
    Object.keys(DEEL).forEach(d => Object.keys(KLEUR).forEach(k => {
      const voor = new RegExp('\\b(' + KLEUR[k] + ')( en \\w+)?( (?!met|en|de|het|een)\\w+)? (' + DEEL[d] + ')\\b'), na = new RegExp('\\b(' + DEEL[d] + ') (is|was|zijn|waren) (\\w+ )?(' + KLEUR[k] + ')\\b'), op = new RegExp('\\b(' + KLEUR[k] + ') (op|aan|onder|rond|bij) (zijn|de|het|haar) (' + DEEL[d] + ')\\b');
      if (voor.test(q) || na.test(q) || op.test(q)){ w.delen.push([d, k]); rest = rest.replace(RE[k], ' '); }
    }));
    Object.keys(KLEUR).forEach(k => { if (RE[k].test(rest) && !(k === 'beige' && w.kleuren.includes('bruin'))) w.kleuren.push(k); });
    if (/\bzwart ?wit(te)?\b/.test(q)) ['zwart', 'wit'].forEach(k => { if (!w.kleuren.includes(k)) w.kleuren.push(k); });
    if (/\b(piepklein|piepkleine|heel klein|heel kleine|superklein|superkleine|mini)\b/.test(q)) w.maat = [0, 13];
    else if (/\b(klein|kleine|kleintje)\b/.test(q) || !/\bgrote?\b/.test(q) && /\b(vogeltje|beestje)\b/.test(q)) w.maat = [0, 18];
    else if (/\b(heel|super|erg) grote?\b|\b(reuze|enorme?|hele grote)\b/.test(q)) w.maat = [55, 300];
    else if (/\bgrote?\b/.test(q)) w.maat = [30, 300];
    return w;
  }
  const ja = (lijst, k) => !!lijst && (lijst.includes(k) ? 1 : (LIJKT[k] || []).some(x => lijst.includes(x)) ? .8 : 0);

  // Geeft null als dit geen omschrijving van een vogel is. hulp: { plek, opPlek(v), nuWeg(v) }.
  return function (q, hulp){
    if (/\bvogels\b/.test(q) || !/\b(vogel|vogeltje|beestje|iets|dier|een|hij|welke)\b/.test(q)) return null;
    const w = lees(q), n = w.delen.length + w.kleuren.length + w.doet.length + (w.maat ? 1 : 0);
    if (!n) return null;
    const vol = w.delen.length * 2 + w.kleuren.length + w.doet.length * 1.6 + (w.maat ? 1 : 0) + (hulp.plek ? 1 : 0);
    const uit = Object.keys(HERKEN).map((id, i) => {
      const v = ALLE_VOGELS.find(x => x.id === id); if (!v) return null;
      const k = kaart(id), cm = (FEITEN[id] || {}).cm || 0, alles = k.alg.concat(...Object.values(k.deel));
      let s = 0;
      w.delen.forEach(([d, kl]) => { const p = ja(k.deel[d], kl); s += p ? p * 2 : d === 'borst' && ja(k.deel.buik, kl) || d === 'buik' && ja(k.deel.borst, kl) ? 1.5 : ja(alles, kl) ? .4 : -1; });
      w.kleuren.forEach(kl => { s += k.alg[0] === kl ? 1 : ja(k.alg, kl) ? .85 : ja(alles, kl) ? .5 : -1; });
      w.doet.forEach(d => { s += k.doet.includes(d) ? 1.6 : -.4; });
      if (w.maat) s += cm >= w.maat[0] && cm <= w.maat[1] ? 1 : -2;
      if (hulp.plek) s += hulp.opPlek(v) ? 1 : -1;
      if (hulp.nuWeg(v)) s -= .6;
      return { v, s, i };
    }).filter(Boolean).sort((a, b) => b.s - a.s || a.i - b.i);
    const top = uit[0].s; if (top < vol * .35) return null;
    const goed = uit.filter(x => x.s >= Math.max(top - (n > 2 ? 1 : .5), vol * .35)).slice(0, 6);
    return { vogels: goed.map(x => x.v), precies: top >= vol * .8, kleur: w.delen.length + w.kleuren.length > 0, maat: !!w.maat };
  };
})();
