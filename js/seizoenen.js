// Seizoenstips: welke vogels zie je in Nederland in welke maand?
// Elke maand: een korte uitleg, een doe-tip en vogels uit ALLE_VOGELS (op id).
// Soorten tips: winter = wintergast, terug = net terug uit het zuiden, trek = op doortocht,
// nest = druk met nestjes of jongen, extra = valt nu extra op.
const SEIZOEN_SOORTEN = {
  winter: 'Wintergast',
  terug: 'Net terug',
  trek: 'Op doortocht',
  nest: 'Druk met jongen',
  extra: 'Nu extra goed te zien'
};
const MAANDNAMEN = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const SEIZOENEN = [
  { // januari
    seizoen: 'winter',
    intro: 'Het is koud en er is weinig eten. Veel vogels komen naar tuinen en voederplanken. Uit het noorden zijn wintergasten gekomen, want hier is het minder koud dan bij hen thuis.',
    tip: 'Eind januari is de Nationale Tuinvogeltelling. Tel een half uur lang welke vogels er in je tuin komen en geef het door!',
    vogels: [
      ['kramsvogel','winter','Komt uit Scandinavië. Zoekt in groepen naar bessen en appels.'],
      ['koperwiek','winter','Een kleine lijster met een witte wenkbrauw en roestrode flanken.'],
      ['keep','winter','Lijkt op een vink, maar met een oranje borst. Zit vaak tussen de vinken.'],
      ['brandgans','winter','Grote groepen grazen in weilanden bij de kust en de rivieren.'],
      ['smient','winter','Deze eend fluit! Je hoort ze van ver: "wieuw".'],
      ['sijs','winter','Kleine gele vink die in elzen en berken hangt om zaadjes te pikken.'],
      ['koolmees','extra','Komt graag naar pindasnoeren en vetbollen.'],
      ['klapekster','winter','Een zeldzame grijze rover met een zwart masker. Zit bovenin een boompje op de heide.']
    ]
  },
  { // februari
    seizoen: 'winter',
    intro: 'Het is nog winter, maar de vogels merken dat de dagen langer worden. Sommige beginnen al te zingen en te roffelen. De eerste terugkeerders zijn er al!',
    tip: 'Hang nu een nestkastje op, dan hebben mezen tijd om het te ontdekken voordat ze gaan broeden.',
    vogels: [
      ['grote-bonte-specht','extra','Roffelt met zijn snavel op een dode tak. Zo laat hij weten: dit is mijn plek!'],
      ['koolmees','extra','Zingt "tie-tuu, tie-tuu", alsof hij een fietspomp is.'],
      ['blauwe-reiger','nest','Begint al met nestjes bouwen, hoog in de bomen, vaak met veel reigers bij elkaar.'],
      ['kievit','terug','De eerste kieviten zijn terug in de weilanden. Hoor je "kie-wiet"?'],
      ['kraanvogel','trek','Grote groepen vliegen trompetterend over, op weg naar het noorden.'],
      ['ransuil','winter','Zit overdag met een groepje stil in een dichte boom, soms midden in een dorp. Blijf op een afstandje en fluister, want hij slaapt.'],
      ['putter','extra','Pikt zaadjes uit uitgebloeide distels en kaardebollen.'],
      ['patrijs','extra','De groepjes uit de winter worden nu paartjes. In de schemering roept het mannetje "kirr-ik" over de akker, als een krakend hekje.']
    ]
  },
  { // maart
    seizoen: 'lente',
    intro: 'De lente begint! Elke week komen er vogels terug uit Afrika en Zuid-Europa. In het weiland, de tuin en het bos wordt het steeds drukker.',
    tip: 'Ga vroeg in de ochtend naar buiten en luister. Hoeveel verschillende vogels hoor je zingen?',
    vogels: [
      ['tjiftjaf','terug','Een van de eersten die terug is. Hij zingt zijn eigen naam: "tjif-tjaf".'],
      ['grutto','terug','Komt uit West-Afrika naar onze weilanden. Roept "grutto-grutto".'],
      ['ooievaar','terug','Komt terug naar zijn oude nest en klappert met zijn snavel.'],
      ['zwarte-roodstaart','terug','Zit op daken en schuren en trilt met zijn oranje staart.'],
      ['scholekster','nest','Zoekt een nestplek, soms zelfs op een plat dak!'],
      ['kluut','terug','Komt terug naar het ondiepe water aan de kust en zwaait zijn omhoog gebogen snavel heen en weer.'],
      ['fuut','extra','Futen dansen: ze schudden met hun kop en bieden elkaar waterplantjes aan.'],
      ['roerdomp','extra','Je ziet hem bijna nooit, maar je hoort hem "boemen" in het riet, als iemand die over een fles blaast.'],
      ['geelgors','extra','Het gele mannetje gaat weer zingen, bovenin een heg of struik langs de akker.'],
      ['rouwkwikstaart','trek','Lijkt op een witte kwikstaart, maar het mannetje heeft een pikzwarte rug. Kijk eind maart langs de kust.']
    ]
  },
  { // april
    seizoen: 'lente',
    intro: 'In april komen de meeste zangvogels terug. Overal wordt gezongen, nestjes gebouwd en eieren gelegd.',
    tip: 'Luister in het bos of aan de bosrand naar de koekoek. Wie hoort hem als eerste? Speel buiten zelf geen vogelgeluid af, daar worden vogels bang van.',
    vogels: [
      ['boerenzwaluw','terug','Komt uit Afrika terug naar dezelfde schuur of stal als vorig jaar.'],
      ['koekoek','terug','Legt zijn ei in het nest van een andere vogel. Hij roept zijn eigen naam.'],
      ['zwartkop','terug','Het mannetje heeft een zwart petje en zingt heel mooi.'],
      ['fitis','terug','Lijkt op de tjiftjaf, maar zingt een zacht, dalend liedje.'],
      ['gele-kwikstaart','terug','Felgeel vogeltje dat tussen koeien naar vliegjes zoekt.'],
      ['lepelaar','terug','Zwaait met zijn lepelsnavel heen en weer door het ondiepe water.'],
      ['merel','nest','Is al met het eerste nestje bezig. Merels kunnen wel drie keer per jaar jongen krijgen.'],
      ['hop','trek','Heel zeldzaam! Een paar broeden er weer in Nederland. Hij kan zijn oranje kuif openzetten als een waaier.'],
      ['cettis-zanger','extra','Zeldzaam en hij verstopt zich goed. Maar in april knalt zijn liedje ineens uit de struiken langs de sloot.'],
      ['gekraagde-roodstaart','terug','Net terug uit Afrika. Zoek in oud bos naar een trillend oranje staartje.'],
      ['tapuit','trek','Op weg naar het noorden. Zoek op dijken en kale akkers naar een vogeltje met een witte plek boven zijn staart dat steeds met zijn staart wipt.'],
      ['rouwkwikstaart','trek','Begin april trekt hij nog langs de kust. Zoek tussen de witte kwikstaarten naar eentje met een zwarte rug.']
    ]
  },
  { // mei
    seizoen: 'lente',
    intro: 'Mei is de drukste maand voor vogels. Alle vogels zijn terug, en ze hebben het druk met eieren uitbroeden en jongen voeren.',
    tip: 'Kijk bij een nestkastje maar kom niet te dichtbij. Zie je de ouders in en uit vliegen met rupsen?',
    vogels: [
      ['gierzwaluw','terug','Komt begin mei terug en vliegt gillend in groepjes rond de huizen.'],
      ['wielewaal','terug','Felgeel, maar zit verstopt hoog in de bomen. Hij fluit "dudeljo".'],
      ['grauwe-vliegenvanger','terug','Komt als een van de laatsten terug. Vangt vliegjes in de lucht.'],
      ['kleine-karekiet','terug','Zingt een kletsend liedje in het riet: "kerre-kerre-kiet".'],
      ['koolmees','nest','De ouders vliegen honderden keren per dag met rupsen naar hun jongen.'],
      ['kievit','nest','Kuikens lopen al rond in het weiland. De ouders duiken op kraaien af.'],
      ['kwartelkoning','extra','Zeldzaam en je ziet hem bijna nooit. \'s Nachts roept hij "krrr-krrr" in hoog gras.'],
      ['zomertortel','terug','Is nu terug uit Afrika. Luister in boerenland naar zijn zachte "toerr toerr".'],
      ['grasmus','terug','Het mannetje zingt een kort, krassend liedje en fladdert daarbij even omhoog boven de struik.']
    ]
  },
  { // juni
    seizoen: 'zomer',
    intro: 'Overal zijn jonge vogels. Ze zijn het nest uit, maar kunnen nog niet goed vliegen. Hun ouders voeren ze nog.',
    tip: 'Zie je een jong vogeltje op de grond? Laat hem zitten! Zijn ouders zijn vaak vlakbij en komen hem voeren.',
    vogels: [
      ['spreeuw','nest','Groepen bruine jonge spreeuwen trekken samen door de tuinen.'],
      ['ooievaar','nest','De jongen staan op het nest en oefenen met hun vleugels.'],
      ['visdief','nest','Duikt in het water voor visjes en brengt ze naar zijn jong.'],
      ['gierzwaluw','extra','Gierzwaluwen slapen zelfs in de lucht! Op warme avonden vliegen ze laag en gillend rond.'],
      ['huiszwaluw','nest','Bouwt een nestje van modder onder de dakrand.'],
      ['steltkluut','extra','Zeldzaam, met hele lange roze poten. Soms broedt hij in natte weilanden.']
    ]
  },
  { // juli
    seizoen: 'zomer',
    intro: 'Het wordt stiller, want veel vogels zingen niet meer. Ze verliezen hun oude veren en krijgen nieuwe. Dat heet de rui. Op het wad komen de eerste trekvogels al terug uit het hoge noorden.',
    tip: 'Zet bij warm weer een ondiep bakje water buiten. Vogels drinken en badderen graag.',
    vogels: [
      ['ijsvogel','nest','De jongen vliegen uit. Kijk bij een beek of sloot naar een blauw flitsje.'],
      ['grote-zilverreiger','extra','Groot en spierwit. Je ziet er steeds meer in de weilanden.'],
      ['wulp','trek','De eersten komen al terug van het broeden. Ze roepen "tuu-wie" op het wad.'],
      ['gierzwaluw','trek','Eind juli vertrekken de gierzwaluwen alweer naar Afrika.'],
      ['zilvermeeuw','extra','Jonge meeuwen zijn bruin gevlekt. Pas na een paar jaar worden ze grijs-wit.'],
      ['boerenzwaluw','nest','Heeft vaak een tweede nestje met jongen.']
    ]
  },
  { // augustus
    seizoen: 'zomer',
    intro: 'De grote reis begint. Veel vogels eten zich vol voor de lange tocht naar het zuiden. Op het wad zie je duizenden vogels met lange poten.',
    tip: 'Kijk naar elektriciteitsdraden: zwaluwen zitten daar op een rij voordat ze vertrekken.',
    vogels: [
      ['bonte-strandloper','trek','Rust op het wad met duizenden tegelijk. Samen vliegen ze als een wolk.'],
      ['boerenzwaluw','trek','Verzamelt zich op draden en in het riet voor de reis naar Afrika.'],
      ['ooievaar','trek','Jonge ooievaars vertrekken naar Afrika, de ouders gaan iets later.'],
      ['visarend','trek','Vliegt over op weg naar Afrika en vist soms een paar dagen in een meer.'],
      ['grauwe-vliegenvanger','trek','Zit op een tak en vliegt steeds even op om een vliegje te vangen.'],
      ['zwarte-ooievaar','trek','Zeldzaam en verlegen. Soms rust hij even in een natte bosrand.']
    ]
  },
  { // september
    seizoen: 'herfst',
    intro: 'De zomergasten vertrekken en de eerste wintergasten komen er al aan. Er is veel eten in de natuur: bessen, zaden en noten.',
    tip: 'Kijk naar gaaien in het bos. Ze verstoppen eikels voor de winter. Vergeten eikels worden later nieuwe bomen!',
    vogels: [
      ['gaai','extra','Vliegt heen en weer met zijn krop vol eikels om ze te verstoppen.'],
      ['roodborst','extra','Zingt weer, ook in de herfst en winter. Zo verdedigt hij zijn plekje.'],
      ['tjiftjaf','trek','Trekt weg, maar een paar blijven hier de hele winter.'],
      ['graspieper','trek','Vliegt in kleine groepjes over en roept "iest-iest".'],
      ['huiszwaluw','trek','De laatste zwaluwen vertrekken naar Afrika.'],
      ['visarend','trek','Soms nog te zien boven grote meren, voordat hij doorvliegt.']
    ]
  },
  { // oktober
    seizoen: 'herfst',
    intro: 'Oktober is de topmaand van de vogeltrek. Miljoenen vogels uit het noorden vliegen over Nederland. Sommige blijven hier, andere vliegen verder naar het zuiden.',
    tip: 'Begin oktober is EuroBirdwatch: dan tellen vogelaars in heel Europa trekvogels. Kijk \'s ochtends vroeg omhoog!',
    vogels: [
      ['vink','trek','Op een goede ochtend vliegen er tienduizenden over. Hoor je ze "pink" roepen?'],
      ['spreeuw','extra','Enorme zwermen maken samen wolken die van vorm veranderen.'],
      ['koperwiek','winter','Je hoort ze \'s nachts overvliegen: een hoog "srie".'],
      ['brandgans','winter','Komt uit het hoge noorden om hier te overwinteren.'],
      ['kraanvogel','trek','Grote V\'s vliegen trompetterend over, op weg naar Spanje.'],
      ['goudhaan','winter','Het kleinste vogeltje van Europa. Er komen er nu veel uit het noorden.'],
      ['keep','winter','Komt aan uit Scandinavië, vaak samen met vinken.'],
      ['kneu','extra','Kneuen zoeken nu in groepjes zaadjes op stoppelvelden en in de duinen. Ze vliegen twitterend op als je dichterbij komt.']
    ]
  },
  { // november
    seizoen: 'herfst',
    intro: 'De bomen zijn bijna kaal, dus je ziet vogels nu beter. Op het water zitten heel veel eenden en ganzen uit het noorden.',
    tip: 'Begin met voeren: zonnebloempitten, pinda\'s en vetbollen zonder netje. Zet ook wat water neer.',
    vogels: [
      ['smient','winter','Grote groepen fluitende eenden in natte weilanden.'],
      ['wintertaling','winter','Het kleinste eendje. Het mannetje heeft een groen streepje op zijn kop.'],
      ['kramsvogel','winter','Zit in groepen in bomen vol bessen, zoals meidoorn en lijsterbes.'],
      ['zeearend','extra','De grootste roofvogel van Nederland. In de winter zie je hem het makkelijkst.'],
      ['goudvink','extra','Het mannetje heeft een prachtige roze borst en een zwart petje.'],
      ['ransuil','winter','Zoekt een slaapboom en komt daar elke dag terug. Vind je er een? Blijf op een afstandje, dan durft hij te blijven.'],
      ['blauwe-kiekendief','winter','Zweeft laag over grasland bij zee en akkers op zoek naar muizen. Let op de witte plek boven zijn staart!']
    ]
  },
  { // december
    seizoen: 'winter',
    intro: 'In december zijn alle wintergasten er. Ze komen uit het noorden, waar het nu nog veel kouder is. Tuinvogels komen graag naar je voederplank.',
    tip: 'Hang vetbollen op zonder netje (daar kunnen pootjes in vast komen) en zet schoon water neer, ook als het vriest.',
    vogels: [
      ['koperwiek','winter','Eet bessen en wormen. Herken hem aan zijn witte wenkbrauw.'],
      ['kramsvogel','winter','Een grote lijster met een grijze kop. Komt in groepen.'],
      ['keep','winter','Zoekt beukennootjes onder beukenbomen, samen met vinken.'],
      ['brandgans','winter','Zwart-witte ganzen met een wit gezicht. Er zijn er nu honderdduizenden.'],
      ['roodborst','extra','Zingt zelfs in de kou, en komt dichtbij als je in de tuin aan het werk bent.'],
      ['winterkoning','extra','Piepklein, maar zingt superhard. Kruipt als een muisje door de struiken.'],
      ['velduil','winter','Zeldzaam. Jaagt soms overdag laag boven ruige graslanden bij de kust.'],
      ['pestvogel','winter','Zeldzaam! Sommige winters komen er groepen uit het noorden om bessen te eten.'],
      ['waterral','extra','Hij verstopt zich in het riet. Maar als de sloten bevriezen, loopt hij soms ineens over het ijs.'],
      ['matkop','extra','Zwerft in de winter met groepjes andere mezen door het bos. Luister naar zijn zeurende "tsjè tsjè tsjè".']
    ]
  }
];

// Klein blokje "Nu te zien" op de voorpagina (als er een #nu-te-zien is).
(function(){
  const el = document.getElementById('nu-te-zien');
  if (!el) return;
  const m = new Date().getMonth();
  if (typeof SEIZOEN_VAN_MAAND !== 'undefined') el.classList.add(SEIZOEN_VAN_MAAND[m]);
  const vogels = SEIZOENEN[m].vogels.map(([id]) => ALLE_VOGELS.find(v => v.id === id)).filter(Boolean).slice(0, 6);
  el.innerHTML = `
    <h2>Nu te zien in ${MAANDNAMEN[m]}</h2>
    <div class="nu-rij">${vogels.map(v => `<a class="nu-vogel" href="seizoenen.html?maand=${m + 1}#v-${v.id}">${miniFoto(v)}<span>${v.naam}</span></a>`).join('')}</div>
    <a class="knop klein blauw" href="seizoenen.html?maand=${m + 1}">Alle tips voor ${MAANDNAMEN[m]}</a>`;
})();
