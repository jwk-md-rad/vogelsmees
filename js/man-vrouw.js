// Foto's van mannetje en vrouwtje, voor soorten waar die er anders uitzien.
// De gewone foto van een soort (soorten.js, meer.js, zeldzaam.js) is een van de twee; hier staat de ander.
// "vrouw" = de gewone foto is een mannetje en dit is het vrouwtje. "man" = andersom.
// Staan ze er allebei, dan is het mannetje ook de nieuwe gewone foto.
// De foto's staan in img/man-vrouw en komen van iNaturalist (CC0 of CC BY); makers staan op fotos.html.
// Laad dit bestand na js/zeldzaam.js. LET OP: kijk altijd zelf of de gewone foto een mannetje of een vrouwtje is.
const MAN_VROUW = {
  "barmsijs": {"vrouw": {"src": "img/man-vrouw/barmsijs-vrouw.jpg", "door": "Dave", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/263062899"}},
  "blauwborst": {"vrouw": {"src": "img/man-vrouw/blauwborst-vrouw.jpg", "door": "Morgan Caygill", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/410257174"}},
  "blauwe-kiekendief": {"vrouw": {"src": "img/man-vrouw/blauwe-kiekendief-vrouw.jpg", "door": "Марат Адиев", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/393309438"}},
  "brilduiker": {"vrouw": {"src": "img/man-vrouw/brilduiker-vrouw.jpg", "door": "uxbridgebirder", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/339793538"}},
  "eider": {"vrouw": {"src": "img/man-vrouw/eider-vrouw.jpg", "door": "Uroš", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/352295587"}},
  "europese-kanarie": {"vrouw": {"src": "img/man-vrouw/europese-kanarie-vrouw.jpg", "door": "Marco Mussita", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/112051608"}},
  "fazant": {"vrouw": {"src": "img/man-vrouw/fazant-vrouw.jpg", "door": "Petr Harant", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/333887473"}},
  "geelgors": {"vrouw": {"src": "img/man-vrouw/geelgors-vrouw.jpg", "door": "Сергей Неклюдов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/208312140"}},
  "gekraagde-roodstaart": {"vrouw": {"src": "img/man-vrouw/gekraagde-roodstaart-vrouw.jpg", "door": "Сергей Неклюдов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/375299471"}},
  "goudvink": {"vrouw": {"src": "img/man-vrouw/goudvink-vrouw.jpg", "door": "Вячеслав Шуплецов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/333162096"}},
  "grauwe-kiekendief": {"vrouw": {"src": "img/man-vrouw/grauwe-kiekendief-vrouw.jpg", "door": "Mikael Nyman", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/308630135"}},
  "grauwe-klauwier": {"vrouw": {"src": "img/man-vrouw/grauwe-klauwier-vrouw.jpg", "door": "Fyodor Pudovikov", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/367774556"}},
  "groene-specht": {"vrouw": {"src": "img/man-vrouw/groene-specht-vrouw.jpg", "door": "Simon shore", "licentie": "CC0", "bron": "https://www.inaturalist.org/observations/370411543"}},
  "groenling": {"vrouw": {"src": "img/man-vrouw/groenling-vrouw.jpg", "door": "euqirneto", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/277133989"}},
  "grote-bonte-specht": {"man": {"src": "img/man-vrouw/grote-bonte-specht-man.jpg", "door": "Михаил Голомысов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/333063307"}},
  "grote-zaagbek": {"vrouw": {"src": "img/man-vrouw/grote-zaagbek-vrouw.jpg", "door": "Dietmar K. L. Moser", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/334947434"}},
  "grote-zee-eend": {"vrouw": {"src": "img/man-vrouw/grote-zee-eend-vrouw.jpg", "door": "carnifex", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/18832569"}},
  "haakbek": {"vrouw": {"src": "img/man-vrouw/haakbek-vrouw.jpg", "door": "Михаил Голомысов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/335995364"}},
  "halsbandparkiet": {"vrouw": {"src": "img/man-vrouw/halsbandparkiet-vrouw.jpg", "door": "Andrew Skotnicki", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/269170016"}},
  "huismus": {"vrouw": {"src": "img/man-vrouw/huismus-vrouw.jpg", "door": "Сергей Неклюдов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/335238545"}},
  "ijseend": {"vrouw": {"src": "img/man-vrouw/ijseend-vrouw.jpg", "door": "Fyodor Pudovikov", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/328754885"}},
  "ijsvogel": {"vrouw": {"src": "img/man-vrouw/ijsvogel-vrouw.jpg", "door": "Andrew Cunnington", "licentie": "CC0", "bron": "https://www.inaturalist.org/observations/333010271"}},
  "keep": {"vrouw": {"src": "img/man-vrouw/keep-vrouw.jpg", "door": "John Lyden", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/324041304"}},
  "kemphaan": {"vrouw": {"src": "img/man-vrouw/kemphaan-vrouw.jpg", "door": "Christina s.l.", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/109662126"}},
  "kneu": {"vrouw": {"src": "img/man-vrouw/kneu-vrouw.jpg", "door": "Leon Haag-Fank", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/342245374"}},
  "krakeend": {"vrouw": {"src": "img/man-vrouw/krakeend-vrouw.jpg", "door": "Andrew Cunnington", "licentie": "CC0", "bron": "https://www.inaturalist.org/observations/340842319"}},
  "krooneend": {"vrouw": {"src": "img/man-vrouw/krooneend-vrouw.jpg", "door": "Fyodor Pudovikov", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/259351009"}},
  "kruisbek": {"vrouw": {"src": "img/man-vrouw/kruisbek-vrouw.jpg", "door": "agujaceratops", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/163461554"}},
  "kuifeend": {"vrouw": {"src": "img/man-vrouw/kuifeend-vrouw.jpg", "door": "Helen Bovill", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/333023642"}},
  "mandarijneend": {"vrouw": {"src": "img/man-vrouw/mandarijneend-vrouw.jpg", "door": "Caroline Quinn", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/385199796"}},
  "merel": {"vrouw": {"src": "img/man-vrouw/merel-vrouw.jpg", "door": "Вячеслав Шуплецов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/333009741"}},
  "middelste-zaagbek": {"vrouw": {"src": "img/man-vrouw/middelste-zaagbek-vrouw.jpg", "door": "ikelman", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/409270117"}},
  "nonnetje": {"vrouw": {"src": "img/man-vrouw/nonnetje-vrouw.jpg", "door": "ikelman", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/321101860"}},
  "pijlstaart": {"vrouw": {"src": "img/man-vrouw/pijlstaart-vrouw.jpg", "door": "allan5519", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/417349822"}},
  "rietgors": {"vrouw": {"src": "img/man-vrouw/rietgors-vrouw.jpg", "door": "Dave", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/339488738"}},
  "roodborsttapuit": {"vrouw": {"src": "img/man-vrouw/roodborsttapuit-vrouw.jpg", "door": "R Clarke", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/334509880"}},
  "roodpootvalk": {"vrouw": {"src": "img/man-vrouw/roodpootvalk-vrouw.jpg", "door": "Михаил Голомысов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/281588671"}},
  "sijs": {"man": {"src": "img/man-vrouw/sijs-man.jpg", "door": "Сергей Неклюдов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/338568071"}},
  "slobeend": {"man": {"src": "img/man-vrouw/slobeend-man.jpg", "door": "harry beaman", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/334368451"}, "vrouw": {"src": "img/man-vrouw/slobeend-vrouw.jpg", "door": "Paul Lewis", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/333306307"}},
  "smient": {"vrouw": {"src": "img/man-vrouw/smient-vrouw.jpg", "door": "Dave", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/260175931"}},
  "sperwer": {"vrouw": {"src": "img/man-vrouw/sperwer-vrouw.jpg", "door": "Alex Shepherd", "licentie": "CC0", "bron": "https://www.inaturalist.org/observations/382698929"}},
  "steppekiekendief": {"vrouw": {"src": "img/man-vrouw/steppekiekendief-vrouw.jpg", "door": "Tejas M", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/343960250"}},
  "tafeleend": {"man": {"src": "img/man-vrouw/tafeleend-man.jpg", "door": "Frank Sengpiel", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/335620433"}},
  "tapuit": {"vrouw": {"src": "img/man-vrouw/tapuit-vrouw.jpg", "door": "Daniel Seth Jackson", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/285119949"}},
  "topper": {"vrouw": {"src": "img/man-vrouw/topper-vrouw.jpg", "door": "Вячеслав Шуплецов", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/260600654"}},
  "torenvalk": {"man": {"src": "img/man-vrouw/torenvalk-man.jpg", "door": "euqirneto", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/342233101"}},
  "vink": {"vrouw": {"src": "img/man-vrouw/vink-vrouw.jpg", "door": "Vasileia Sef", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/334094207"}},
  "wielewaal": {"vrouw": {"src": "img/man-vrouw/wielewaal-vrouw.jpg", "door": "olrett", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/130138317"}},
  "wilde-eend": {"vrouw": {"src": "img/man-vrouw/wilde-eend-vrouw.jpg", "door": "Andrew Cunnington", "licentie": "CC0", "bron": "https://www.inaturalist.org/observations/333008312"}},
  "wintertaling": {"vrouw": {"src": "img/man-vrouw/wintertaling-vrouw.jpg", "door": "Caroline Quinn", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/393858234"}},
  "zomertaling": {"vrouw": {"src": "img/man-vrouw/zomertaling-vrouw.jpg", "door": "Morgan Caygill", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/279436017"}},
  "zwarte-roodstaart": {"man": {"src": "img/man-vrouw/zwarte-roodstaart-man.jpg", "door": "Olivier Morel", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/337204798"}},
  "zwarte-zee-eend": {"vrouw": {"src": "img/man-vrouw/zwarte-zee-eend-vrouw.jpg", "door": "Марат Адиев", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/367012127"}},
  "zwartkop": {"man": {"src": "img/man-vrouw/zwartkop-man.jpg", "door": "Matteo Martini", "licentie": "CC BY 4.0", "bron": "https://www.inaturalist.org/observations/340636974"}}
};
ALLE_VOGELS.forEach(v => {
  const p = MAN_VROUW[v.id]; if (!p) return;
  if (p.man && p.vrouw) v.foto = p.man;
  v.paar = p.vrouw ? { hoofd: 'mannetje', ander: 'vrouwtje', foto: p.vrouw } : { hoofd: 'vrouwtje', ander: 'mannetje', foto: p.man };
});
