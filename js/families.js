// Vogelfamilies: bij elke soort staat "Dit is een soort van de mezen" (20 dec 2026).
// De familie komt uit het eerste woord van de Latijnse naam (het geslacht).
// Nieuwe soort met een nieuw geslacht? Zet dat geslacht hieronder bij de goede familie.
const FAMILIES = {
  Paridae: {naam: 'mezen', geslachten: ['Parus', 'Cyanistes', 'Periparus', 'Poecile']},
  Aegithalidae: {naam: 'staartmezen', geslachten: ['Aegithalos'], let: 'Een staartmees is geen echte mees!'},
  Accipitridae: {naam: 'haviken en arenden', geslachten: ['Accipiter', 'Buteo', 'Circus', 'Milvus', 'Haliaeetus', 'Gypaetus']},
  Pandionidae: {naam: 'visarenden', geslachten: ['Pandion']},
  Falconidae: {naam: 'valken', geslachten: ['Falco']},
  Strigidae: {naam: 'uilen', geslachten: ['Asio', 'Athene', 'Bubo', 'Strix']},
  Tytonidae: {naam: 'kerkuilen', geslachten: ['Tyto']},
  Anatidae: {naam: 'eenden, ganzen en zwanen', geslachten: ['Alopochen', 'Anas', 'Anser', 'Aythya', 'Branta', 'Cygnus', 'Mareca', 'Spatula', 'Tadorna']},
  Ardeidae: {naam: 'reigers', geslachten: ['Ardea', 'Botaurus', 'Egretta']},
  Ciconiidae: {naam: 'ooievaars', geslachten: ['Ciconia']},
  Threskiornithidae: {naam: 'ibissen en lepelaars', geslachten: ['Platalea']},
  Phalacrocoracidae: {naam: 'aalscholvers', geslachten: ['Phalacrocorax']},
  Podicipedidae: {naam: 'futen', geslachten: ['Podiceps', 'Tachybaptus']},
  Rallidae: {naam: 'rallen', geslachten: ['Crex', 'Fulica', 'Gallinula', 'Rallus']},
  Gruidae: {naam: 'kraanvogels', geslachten: ['Grus']},
  Laridae: {naam: 'meeuwen en sterns', geslachten: ['Chroicocephalus', 'Larus', 'Sterna']},
  Scolopacidae: {naam: 'snippen en strandlopers', geslachten: ['Calidris', 'Limosa', 'Numenius', 'Tringa']},
  Charadriidae: {naam: 'plevieren', geslachten: ['Vanellus']},
  Haematopodidae: {naam: 'scholeksters', geslachten: ['Haematopus']},
  Recurvirostridae: {naam: 'kluten', geslachten: ['Himantopus', 'Recurvirostra']},
  Columbidae: {naam: 'duiven', geslachten: ['Columba', 'Streptopelia']},
  Cuculidae: {naam: 'koekoeken', geslachten: ['Cuculus']},
  Apodidae: {naam: 'gierzwaluwen', geslachten: ['Apus'], let: 'Een gierzwaluw is geen echte zwaluw!'},
  Hirundinidae: {naam: 'zwaluwen', geslachten: ['Delichon', 'Hirundo']},
  Alcedinidae: {naam: 'ijsvogels', geslachten: ['Alcedo']},
  Meropidae: {naam: 'bijeneters', geslachten: ['Merops']},
  Upupidae: {naam: 'hoppen', geslachten: ['Upupa']},
  Picidae: {naam: 'spechten', geslachten: ['Dendrocopos', 'Jynx', 'Picus']},
  Phasianidae: {naam: 'fazanten en hoenders', geslachten: ['Lyrurus', 'Perdix', 'Phasianus']},
  Corvidae: {naam: 'kraaien', geslachten: ['Coloeus', 'Corvus', 'Garrulus', 'Pica']},
  Laniidae: {naam: 'klauwieren', geslachten: ['Lanius']},
  Oriolidae: {naam: 'wielewalen', geslachten: ['Oriolus']},
  Bombycillidae: {naam: 'pestvogels', geslachten: ['Bombycilla']},
  Alaudidae: {naam: 'leeuweriken', geslachten: ['Alauda']},
  Motacillidae: {naam: 'piepers en kwikstaarten', geslachten: ['Anthus', 'Motacilla']},
  Acrocephalidae: {naam: 'rietzangers', geslachten: ['Acrocephalus']},
  Cettiidae: {naam: "Cetti's zangers", geslachten: ['Cettia']},
  Phylloscopidae: {naam: 'boszangers', geslachten: ['Phylloscopus']},
  Sylviidae: {naam: 'grasmussen', geslachten: ['Curruca', 'Sylvia']},
  Regulidae: {naam: 'goudhanen', geslachten: ['Regulus']},
  Troglodytidae: {naam: 'winterkoningen', geslachten: ['Troglodytes']},
  Sittidae: {naam: 'boomklevers', geslachten: ['Sitta']},
  Certhiidae: {naam: 'boomkruipers', geslachten: ['Certhia']},
  Sturnidae: {naam: 'spreeuwen', geslachten: ['Pastor', 'Sturnus']},
  Turdidae: {naam: 'lijsters', geslachten: ['Turdus']},
  Muscicapidae: {naam: 'vliegenvangers', geslachten: ['Erithacus', 'Luscinia', 'Muscicapa', 'Oenanthe', 'Phoenicurus', 'Saxicola']},
  Prunellidae: {naam: 'heggenmussen', geslachten: ['Prunella'], let: 'Een heggenmus is geen echte mus!'},
  Passeridae: {naam: 'mussen', geslachten: ['Passer']},
  Fringillidae: {naam: 'vinken', geslachten: ['Carduelis', 'Chloris', 'Coccothraustes', 'Fringilla', 'Linaria', 'Pyrrhula', 'Serinus', 'Spinus']},
  Emberizidae: {naam: 'gorzen', geslachten: ['Emberiza']}
};

function familieVan(v){
  const geslacht = String(v.latijn || '').split(' ')[0];
  for (const latijn in FAMILIES) if (FAMILIES[latijn].geslachten.includes(geslacht)) return Object.assign({latijn}, FAMILIES[latijn]);
  return null;
}

// "Dit is een soort van de mezen." (zonder lijstje familieleden, wens Jakob 20 dec)
function familieRegel(v){
  const f = familieVan(v);
  if (!f) return '';
  return `<p class="familie"><b>Familie:</b> dit is een soort van de ${esc(f.naam)}.${f.let ? ' ' + esc(f.let) : ''}</p>`;
}
