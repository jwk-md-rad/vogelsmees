// Gekke weetjes: bij elke vogel een knop "Gek weetje!" die een extra weetje laat zien.
// Elk weetje is nagekeken op Wikipedia (meestal de Engelse pagina van de soort).
const GEKKE_WEETJES = {
  // Tuin en stad
  'koolmees': 'In Hongarije zagen onderzoekers koolmezen die in de winter slapende vleermuizen aanvielen en hun hersentjes opaten!',
  'pimpelmees': 'Rond 1920 leerden pimpelmezen in Engeland het zilverpapiertje van melkflessen open te pikken. Zo dronken ze de room bovenin de fles. Andere pimpelmezen keken het af.',
  'roodborst': 'Roodborsten in de stad zingen soms midden in de nacht, onder een lantaarnpaal. Overdag is het daar te lawaaierig. Sommige vallen zelfs hun eigen spiegelbeeld aan.',
  'merel': 'Een merel kan geluiden nadoen, zoals het lied van andere vogels, fluiten en zelfs een autoalarm!',
  'huismus': 'Huismussen nemen graag een stofbad: ze rollen samen door droog zand om hun veren schoon te houden.',
  'vink': 'Vinken hebben dialecten! Een vink uit de ene streek zingt een beetje anders dan een vink uit een andere streek.',
  'ekster': 'De ekster herkent zichzelf in de spiegel. Dat kunnen maar heel weinig dieren.',
  'ijsvogel': 'De neus van een supersnelle Japanse trein (de Shinkansen) is nagemaakt van de snavel van de ijsvogel. Zo glijdt de trein makkelijker door de lucht.',
  'houtduif': 'Duiven maken melk! De ouders maken in hun krop een soort papje, "kropmelk", om hun jongen mee te voeren.',
  'turkse-tortel': 'Rond 1900 woonde de Turkse tortel nog alleen in Zuidoost-Europa en Azië. Daarna veroverde hij heel snel Europa: in 1945 was hij in Duitsland en in 1952 al in Engeland.',
  'stadsduif': 'Postduiven kunnen de weg naar huis vinden van wel 1800 kilometer ver. Ze gebruiken de zon als kompas.',
  'spreeuw': 'In 1890 liet een man in New York 60 spreeuwen vrij in het Central Park. Nu leven er in Noord-Amerika ongeveer 150 miljoen!',
  'winterkoning': 'Het mannetje bouwt een heleboel nestjes. Het vrouwtje komt kijken en kiest er één uit. Hoe meer nestjes, hoe beter ze hem vindt.',
  'heggenmus': 'Een heggenmus-vrouwtje heeft vaak twee mannetjes tegelijk. Dat is heel zeldzaam bij vogels. Ze helpen dan allebei met het voeren van de jongen.',
  'staartmees': 'Zijn nestje is een bal van mos en spinrag, met wel 6000 stukjes. Van binnen zitten er meer dan 2000 zachte veertjes in, als een donzen dekbed.',
  'groenling': 'In het voorjaar doet het mannetje een "vlindervlucht": hij fladdert langzaam rondjes, net een vlinder, en zingt erbij.',
  'putter': 'In het Mauritshuis in Den Haag hangt een beroemd schilderij van een putter, "Het puttertje", uit 1654. Het vogeltje zit met een dun kettinkje vast aan zijn voerbakje.',
  'keep': 'In de winter vliegen kepen soms in zwermen van duizenden, en heel af en toe van miljoenen vogels! Vooral als er veel beukennootjes zijn.',
  'ringmus': 'Bij de ringmus zien het mannetje en het vrouwtje er precies hetzelfde uit. Bij de huismus kun je ze wel uit elkaar houden.',
  'kauw': 'Kauwen bouwen hun nest graag in een schoorsteen. Ze laten er zo veel takjes in vallen dat de schoorsteen soms helemaal verstopt raakt. Een kauwenpaar blijft zijn hele leven samen.',
  'zwarte-kraai': 'Kraaien zijn rekenwonders: ze kunnen aantallen tot wel 30 uit elkaar houden.',
  'roek': 'In een proef gooiden roeken steentjes in een buis met water, zodat het water steeg en een wormpje omhoog dreef. Ze konden ook een ijzerdraadje tot een haakje buigen!',
  // Bos en park
  'gaai': 'De gaai is een nadoe-kampioen. Hij kan klinken als een buizerd of een havik. Soms gaat hij op een mierenhoop liggen en laat hij de mieren zuur op zijn veren spuiten.',
  'grote-bonte-specht': 'Hij roffelt 10 tot 16 keer per seconde! En hij heeft een "aambeeld": een vaste plek waar hij harde dennenappels op openhakt.',
  'groene-specht': 'Zijn tong is 10 centimeter lang en ligt in zijn kop opgerold om zijn schedel heen. Zeven jonge groene spechten aten samen ongeveer 1,5 miljoen mieren voordat ze uitvlogen!',
  'boomklever': 'Is de ingang van zijn nestholte te groot? Dan plakt het vrouwtje hem kleiner met modder, tot zij er precies doorheen past.',
  'boomkruiper': 'Hij klimt altijd omhoog, nooit omlaag. Boven aangekomen vliegt hij naar de voet van de volgende boom en begint hij opnieuw.',
  'zwartkop': 'Sommige zwartkoppen vliegen in de herfst niet naar het warme zuiden, maar juist naar Engeland om daar te overwinteren.',
  'tjiftjaf': 'Hij weegt maar 6 tot 8 gram, net zoveel als twee suikerklontjes. Toch is hij een van de eerste trekvogels die in het voorjaar terugkomt.',
  'fitis': 'Bijna alle fitissen overwinteren in Afrika, onder de Sahara. Fitissen uit Siberië vliegen zelfs 12.000 kilometer naar het zuiden van Afrika!',
  'zanglijster': 'Een zanglijster zingt elk stukje liedje 2 tot 4 keer achter elkaar. Een mannetje kent meer dan 100 verschillende stukjes.',
  'grote-lijster': 'In de winter kiest hij een eigen boom of struik vol bessen, zoals een hulst of maretak, en jaagt hij alle andere vogels weg.',
  'kramsvogel': 'Kramsvogels verdedigen hun nest op een vieze manier: ze poepen op de vijand!',
  'koperwiek': 'Koperwieken trekken vaak \'s nachts. Hun roepje "tsiiep" is van heel ver te horen.',
  'zwarte-roodstaart': 'Vroeger woonde hij op rotsen in de bergen. Nu broedt hij op fabrieken en gebouwen, en na de Tweede Wereldoorlog zelfs in kapotgebombardeerde huizen.',
  'gekraagde-roodstaart': 'Soms legt een koekoek een ei in zijn nest. De jonge roodstaartjes hebben daar geen last van: het koekoeksjong houdt ze misschien zelfs warm!',
  'goudhaan': 'Op een koude winternacht kruipen goudhaantjes tegen elkaar aan. Met z\'n tweeën verliezen ze een kwart minder warmte, met z\'n drieën een derde.',
  'vuurgoudhaan': 'In 1928 broedde de vuurgoudhaan voor het eerst in Nederland. Heel lang dachten mensen dat hij gewoon een soort goudhaan was.',
  'glanskop': 'Hij lijkt zo veel op de matkop dat je ze bijna alleen aan hun roep uit elkaar kunt houden. Hij verstopt zaadjes en weet nog precies waar.',
  'appelvink': 'Zijn snavel knijpt zo hard alsof er 30 tot 48 kilo op drukt. Daarmee kraakt hij zelfs olijfpitten!',
  'goudvink': 'Vroeger leerden mensen tamme goudvinken hele melodietjes na te zingen.',
  'sijs': 'De sijs is een acrobaat: hij hangt ondersteboven aan dunne takjes, net als een mees, en komt ook op de voedertafel.',
  'koekoek': 'Een pasgeboren koekoeksjong duwt de andere eieren met zijn rug over de rand van het nest. Dan krijgt hij al het eten voor zichzelf.',
  // Water en riet
  'wilde-eend': 'Het harde "kwak kwak" komt van het vrouwtje. Het mannetje kwaakt veel zachter en lager.',
  'meerkoet': 'Meerkoetkuikens zijn zwart met een knaloranje-rood kopje, een beetje als een punker.',
  'knobbelzwaan': 'In Engeland zijn alle wilde knobbelzwanen zonder ring officieel van de koning!',
  'grauwe-gans': 'Met grauwe ganzen ontdekte Konrad Lorenz de "inprenting": jonge gansjes volgen het eerste wat ze zien alsof het hun moeder is, zelfs als dat een mens is.',
  'canadese-gans': 'In 2009 vloog een vliegtuig in New York tegen een groep Canadese ganzen. De piloot landde het toestel op de rivier de Hudson, en iedereen overleefde het.',
  'brandgans': 'Brandganzen broeden hoog op rotsen, soms wel 200 tot 300 meter hoog. De kuikens kunnen nog niet vliegen en springen gewoon naar beneden!',
  'nijlgans': 'De nijlgans staat al op schilderingen uit het oude Egypte, van duizenden jaren geleden.',
  'kuifeend': 'Hij zoekt zijn eten op de bodem van het water, en duikt soms ook \'s nachts.',
  'tafeleend': 'De tafeleend zoekt het meeste eten in het donker: hij duikt vooral \'s nachts.',
  'krakeend': 'Een krakeend is soms een dief: hij pikt waterplantjes af van meerkoeten die net boven komen van een duik.',
  'smient': 'Smienten grazen graag gras op het land, bijna zoals ganzen dat doen.',
  'wintertaling': 'Een wintertaling weegt ongeveer 350 gram, net zoveel als een blikje frisdrank.',
  'slobeend': 'Aan de rand van zijn snavel zitten kleine kammetjes, een soort zeef. Daarmee schept hij piepkleine diertjes uit het water.',
  'bergeend': 'Bergeenden broeden vaak in oude konijnenholen. De jongen gaan daarna samen naar een soort crèche, waar maar een of twee volwassen eenden op ze passen.',
  'fuut': 'Fuutkuikens rijden mee op de rug van hun ouders, zelfs als die duiken! In Engeland werden futen vroeger bijna uitgeroeid voor de veren op hun kop.',
  'dodaars': 'Als de dodaars van zijn nest weggaat, bedekt hij de eitjes met waterplantjes. Zo zien vijanden ze niet.',
  'aalscholver': 'In Japan vissen mensen al 1300 jaar samen met aalscholvers. Een touwtje om de hals zorgt dat de vogel grote vissen niet doorslikt.',
  'blauwe-reiger': 'Hij eet niet alleen vis, maar ook ratten, jonge konijnen en zelfs eendenkuikens. Al in februari zit hij op zijn nest hoog in een boom.',
  'grote-zilverreiger': 'Rond 1900 werden er heel veel grote zilverreigers gedood, omdat mensen hun mooie veren op hoeden droegen.',
  'kleine-zilverreiger': 'Met zijn gele voetjes schuifelt hij door het water, zodat visjes opschrikken. In 1979 broedde hij voor het eerst in Nederland.',
  'lepelaar': 'In 1968 waren er in Nederland nog minder dan 150 paartjes lepelaars. In 2015 waren het er bijna 3000!',
  'ooievaar': 'In 1822 vonden mensen in Duitsland een ooievaar met een Afrikaanse pijl in zijn lijf. Zo werd duidelijk dat ooievaars \'s winters naar Afrika vliegen.',
  'rietgors': 'Zijn eitjes zien eruit alsof iemand er met een dun pennetje kriebels op heeft getekend.',
  'kleine-karekiet': 'Een koekoek legt vaak een ei in zijn nest. Het kleine karekietje voert dan een koekoeksjong dat veel groter wordt dan hijzelf.',
  'blauwborst': 'Onze blauwborsten hebben een witte stip in hun blauwe slabbetje. Blauwborsten uit het hoge noorden hebben een rode stip!',
  'boerenzwaluw': 'Een boerenzwaluw kan per jaar wel 11.660 kilometer trekken, helemaal naar het zuiden van Afrika en terug.',
  'huiszwaluw': 'Mannetje en vrouwtje bouwen samen hun nest van modderbolletjes. Elk bolletje brengen ze in hun snavel.',
  'gierzwaluw': 'Een gierzwaluw kan 10 maanden achter elkaar in de lucht blijven, zonder één keer te landen. Hij eet, drinkt en slaapt zelfs in de lucht.',
  // Weiland en akker
  'kievit': 'Een kievit trappelt met één poot op het gras tot er wormen naar boven komen. Dat heet "wormen lokken".',
  'grutto': 'Onze grutto\'s vliegen in de winter via Marokko naar Senegal en Guinee-Bissau in West-Afrika.',
  'scholekster': 'Een scholekster die in 1982 een ring kreeg, werd in 2025 teruggevonden: hij was minstens 46 jaar oud! En ondanks zijn Engelse naam "oystercatcher" eet hij bijna geen oesters.',
  'wulp': 'Bij de wulp heeft het vrouwtje de langste snavel. Hij is de grootste steltloper in zijn gebied.',
  'bonte-strandloper': 'Het puntje van zijn snavel is extra gevoelig. Zo voelt hij wormpjes in de modder zonder ze te zien.',
  'zilvermeeuw': 'Zilvermeeuwen laten schelpen van grote hoogte vallen tot ze breken. Ze trappelen op het gras om wormen te lokken, en in de stad pakken ze zelfs eten uit je hand!',
  'kokmeeuw': 'Een kokmeeuw kan meer dan 32 jaar oud worden. In de winter is zijn bruine kop weg en heeft hij alleen twee donkere vlekjes achter zijn oog.',
  'stormmeeuw': 'Het woord "meeuw" komt waarschijnlijk van het geluid dat meeuwen maken.',
  'kleine-mantelmeeuw': 'In de winter vliegen kleine mantelmeeuwen soms helemaal naar West-Afrika. In sommige steden broeden ze gewoon tussen de huizen.',
  'visdief': 'Visdieven herkennen mensen! Iemand die vaak bij hun nesten komt, vallen ze feller aan dan een vreemde. Het mannetje geeft het vrouwtje een visje als cadeau.',
  'graspieper': 'De graspieper is een van de vogels waar de koekoek het vaakst een ei bij legt.',
  'veldleeuwerik': 'Een veldleeuwerik zingt 50 tot 100 meter hoog in de lucht, soms wel 20 minuten achter elkaar.',
  'witte-kwikstaart': 'De witte kwikstaart is de nationale vogel van Letland.',
  'gele-kwikstaart': 'Er zijn veel soorten gele kwikstaarten met een andere kop: geelgroen, blauwgrijs, of zelfs met een gitzwart petje.',
  'roodborsttapuit': 'Een roodborsttapuit-paar kan in één zomer twee of drie keer jongen krijgen.',
  'fazant': 'De fazant komt eigenlijk uit Azië. De Romeinen brachten hem naar Europa. Als hij achterna gezeten wordt, vliegt hij wel 90 kilometer per uur.',
  // Roofvogels en uilen
  'buizerd': 'De buizerd roept "pieeuw", een beetje als een kat. Hij eet ook regenwormen die hij op het land zoekt.',
  'torenvalk': 'Een torenvalk kan ultraviolet licht zien. Daardoor ziet hij de plassporen van muizen oplichten, en weet hij waar ze wonen!',
  'sperwer': 'Het vrouwtje sperwer kan twee keer zo zwaar zijn als het mannetje. Het oude geweer "musket" is genoemd naar het sperwer-mannetje.',
  'slechtvalk': 'Slechtvalken broeden in steden graag op hoge gebouwen en kerken. Na het verbod op het gif DDT kwamen ze weer terug.',
  'ransuil': 'Als hij schrikt, maakt hij zich lang en dun, knijpt hij zijn ogen tot spleetjes en zet hij zijn oorpluimen rechtop. Zo lijkt hij net een stuk boomschors.',
  'kerkuil': 'Een kerkuil kan in het pikkedonker jagen op geluid. Zijn oren zitten scheef, het ene hoger dan het andere, zodat hij precies hoort waar een muis zit. Hij vliegt zonder geluid.',
  'bosuil': 'Het bekende "hoe-hoe" is eigenlijk een duet: het vrouwtje roept "kie-wiek" en het mannetje antwoordt "hoe-oe".',
  'steenuil': 'Een steenuil staat op de Griekse munt van 1 euro! Al 2500 jaar geleden stond hij op munten in Athene.',
  // Zeldzame vogels
  'velduil': 'De velduil leeft op alle werelddelen, behalve Antarctica en Australië. In een jaar met veel muizen legt hij wel 12 eieren.',
};

function weetjeKnop(v){
  const w = GEKKE_WEETJES[v.id];
  if (!w) return '';
  const id = 'gek-' + v.id + '-' + (weetjeKnop.n = (weetjeKnop.n || 0) + 1);
  return `<div class="gek"><button type="button" class="gek-knop" aria-expanded="false" aria-controls="${id}">`
    + `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="lamp" d="M12 2.5a6.5 6.5 0 0 0-3.9 11.7c.6.5.9 1.1.9 1.8v.5h6V16c0-.7.3-1.3.9-1.8A6.5 6.5 0 0 0 12 2.5z"/><path class="voet" d="M9.5 19h5M10.5 21.5h3"/></svg>`
    + `Gek weetje!</button><div class="gek-wolk" id="${id}" hidden><b>Wist je dat?</b> ${esc(w)}</div></div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('.gek-knop'); if (!b) return;
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', open);
  document.getElementById(b.getAttribute('aria-controls')).hidden = !open;
});
