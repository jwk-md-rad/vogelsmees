// Hoe makkelijk vind je een vogel die niet bij de zeldzame vogels staat? Hoe meer vogeltjes, hoe zeldzamer.
// Zeldzame vogels hebben ruitjes (niveau in zeldzaam.js). Laad dit bestand na zeldzaam.js.
// Bron: aantal meldingen in Nederland en in hoeveel gemeenten, 2021-2025, van Observation.org (waarneming.nl) via GBIF,
// https://doi.org/10.15468/5nilie. Vanaf 150.000 meldingen (en 290 gemeenten) 1, vanaf 40.000 2, vanaf 12.000 (of 125 gemeenten) 3, anders 4.
// Zo'n dertig soorten zijn daarna met de hand verzet, omdat ze veel vaker of juist minder vaak gemeld worden dan ze voorkomen.
const VOGELTJES_NAMEN = {1: 'Heel gewoon', 2: 'Gewoon', 3: 'Minder gewoon', 4: 'Bijna zeldzaam'};
const HOE_VAAK = {
  1: 'aalscholver blauwe-reiger boerenzwaluw boomkruiper buizerd ekster fuut gaai gierzwaluw graspieper grauwe-gans groenling grote-bonte-specht grote-zilverreiger heggenmus houtduif huismus kauw kievit knobbelzwaan kokmeeuw koolmees krakeend kuifeend meerkoet merel nijlgans pimpelmees putter rietgors roodborst scholekster spreeuw staartmees stadsduif tjiftjaf torenvalk turkse-tortel vink waterhoen wilde-eend winterkoning wintertaling witte-kwikstaart zanglijster zwarte-kraai zwartkop',
  2: 'appelvink bergeend blauwborst bontbekplevier bonte-strandloper boomklever boomleeuwerik boompieper brandgans brilduiker bruine-kiekendief canadese-gans dodaars eider fazant fitis geelgors gekraagde-roodstaart gele-kwikstaart goudhaan goudvink grasmus groene-specht grote-lijster grote-zaagbek grutto halsbandparkiet holenduif huiszwaluw ijsvogel kleine-karekiet kleine-mantelmeeuw kleine-plevier kleine-zilverreiger kluut kneu koekoek kolgans koperwiek kramsvogel kuifmees lepelaar nachtegaal oeverloper oeverzwaluw ooievaar pijlstaart rietzanger roek roodborsttapuit rotgans sijs slobeend smient sperwer steenloper stormmeeuw tafeleend tapuit tuinfluiter tureluur veldleeuwerik visdief vuurgoudhaan watersnip witgat wulp zilvermeeuw zwarte-roodstaart',
  3: 'baardman barmsijs beflijster bonte-vliegenvanger boomvalk bosrietzanger bosruiter bosuil braamsluiper casarca drieteenstrandloper geelpootmeeuw geoorde-fuut glanskop goudplevier grauwe-vliegenvanger groenpootruiter grote-gele-kwikstaart grote-mantelmeeuw grote-stern havik houtsnip indische-gans jan-van-gent kanoet keep kemphaan kerkuil kleine-bonte-specht kleine-rietgans kleine-zwaan koereiger krombekstrandloper krooneend kruisbek mandarijneend matkop middelste-bonte-specht middelste-zaagbek nonnetje oeverpieper paapje paarse-strandloper pontische-meeuw raaf ransuil regenwulp ringmus roodkeelduiker rosse-grutto slechtvalk sneeuwgors spotvogel sprinkhaanzanger steenuil toendrarietgans waterpieper waterral wespendief wilde-zwaan zeekoet zilverplevier zomertaling zwarte-mees zwarte-ruiter zwarte-specht zwarte-stern zwarte-zee-eend zwarte-zwaan zwartkopmeeuw',
  4: 'alk bankivahoen bladkoning bokje bonte-kraai drieteenmeeuw dwergmeeuw dwergstern fluiter frater grauwe-kiekendief grote-burgemeester grote-jager grote-karekiet grote-zee-eend ijseend ijsgors kleine-jager kleine-strandloper kuifduiker kwak kwartel morinelplevier nachtzwaluw noordse-stern noordse-stormvogel orpheusspotvogel parelduiker porseleinhoen roodhalsfuut rouwkwikstaart ruigpootbuizerd smelleken snor strandleeuwerik strandplevier taigaboomkruiper taigarietgans temmincks-strandloper topper zomertortel zwarte-ibis',
};
Object.entries(HOE_VAAK).forEach(([n, ids]) => ids.split(' ').forEach(id => { const v = ALLE_VOGELS.find(x => x.id === id); if (v && !v.niveau) v.vogeltjes = +n; }));

// Het labeltje op het kaartje: ruitjes voor een zeldzame vogel, vogeltjes voor alle andere.
function zeldzaamLabel(v){
  if (v.niveau) return `<span class="label-zeldzaam"><span class="ruitjes" aria-hidden="true">${'◆'.repeat(v.niveau)}</span> ${NIVEAUS[v.niveau]}</span>`;
  if (!v.vogeltjes) return '';
  return `<span class="label-vogeltjes"><span class="vogeltjes" aria-hidden="true">${vogeltjesRij(v.vogeltjes)}</span> ${VOGELTJES_NAMEN[v.vogeltjes]}</span>`;
}
// De naam van het labeltje: "Heel gewoon" t/m "Mega zeldzaam".
function hoeGewoon(v){ return v.niveau ? NIVEAUS[v.niveau] : VOGELTJES_NAMEN[v.vogeltjes] || ''; }
function vogeltjesRij(n){ return '<svg viewBox="0 0 24 20"><path d="M1 11.500c1.500 5.500 6.500 7.500 11 6 4.300-1.500 6-5 6-9.500l5-1.800-4.700-1.700C17.300 2.200 15.500 1 13.500 1.200c-2.700.3-4 2.300-4.500 4.600C8.300 9 5 10.500 1 11.500z"/><circle cx="14.300" cy="5.300" r="1.200" fill="#fff"/></svg>'.repeat(n); }
// Sorteren van makkelijk naar moeilijk: 1 t/m 4 vogeltjes, dan 1 t/m 4 ruitjes.
function hoeMoeilijk(v){ return v.niveau ? 4 + v.niveau : v.vogeltjes || 4; }
document.querySelectorAll('.uitleg-vogeltjes').forEach(p => { p.innerHTML = `<span class="vogeltjes" aria-hidden="true">${vogeltjesRij(4)}</span> Hoe meer vogeltjes, hoe zeldzamer!`; });

// De knoppen "Hoe gewoon?", op elke pagina waar je vogels kunt kiezen. Nog een keer op dezelfde knop tikken zet hem weer uit.
// const gewoon = gewoonKnoppen(el, () => teken()); gewoon.nu is 0 (alles) of 1 t/m 4, gewoon.past(v) zegt of een vogel mag blijven.
const GEWOON_KOP = {1: 'Heel gewone vogels', 2: 'Gewone vogels', 3: 'Minder gewone vogels', 4: 'Bijna zeldzame vogels'};
function gewoonKnoppen(el, bij){
  let nu = 0;
  el.classList.add('groepen', 'gewoon-kies');
  el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Hoe gewoon?');
  el.innerHTML = '<b>Hoe gewoon?</b>' + Object.keys(GEWOON_KOP).map(n =>
    `<button type="button" class="chip" data-gewoon="${n}" aria-pressed="false"><span class="vogeltjes" aria-hidden="true">${vogeltjesRij(+n)}</span>${VOGELTJES_NAMEN[n]}</button>`).join('');
  const knoppen = [...el.querySelectorAll('.chip')];
  function zet(n){ nu = GEWOON_KOP[n] ? +n : 0; knoppen.forEach(k => k.setAttribute('aria-pressed', +k.dataset.gewoon === nu)); }
  el.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b){ zet(+b.dataset.gewoon === nu ? 0 : +b.dataset.gewoon); bij(nu); } });
  return { get nu(){ return nu; }, zet, past: v => !nu || !!v && v.vogeltjes === nu };
}
