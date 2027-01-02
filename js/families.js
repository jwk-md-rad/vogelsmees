// Vogelfamilies: bij elke soort staat "Dit is een soort van de mezen" (20 dec 2026).
// De familie komt uit het eerste woord van de Latijnse naam (het geslacht).
// Nieuwe soort met een nieuw geslacht? Zet dat geslacht hieronder bij de goede familie.
const FAMILIES = {
  Paridae: {naam: 'mezen', geslachten: ['Cyanistes', 'Lophophanes', 'Parus', 'Periparus', 'Poecile']},
  Aegithalidae: {naam: 'staartmezen', geslachten: ['Aegithalos'], let: 'Een staartmees is geen echte mees!'},
  Accipitridae: {naam: 'haviken en arenden', geslachten: ['Accipiter', 'Aegypius', 'Aquila', 'Astur', 'Buteo', 'Circaetus', 'Circus', 'Gypaetus', 'Gyps', 'Haliaeetus', 'Milvus', 'Pernis']},
  Pandionidae: {naam: 'visarenden', geslachten: ['Pandion']},
  Falconidae: {naam: 'valken', geslachten: ['Falco']},
  Strigidae: {naam: 'uilen', geslachten: ['Asio', 'Athene', 'Bubo', 'Glaucidium', 'Strix', 'Surnia']},
  Tytonidae: {naam: 'kerkuilen', geslachten: ['Tyto']},
  Anatidae: {naam: 'eenden, ganzen en zwanen', geslachten: ['Aix', 'Alopochen', 'Anas', 'Anser', 'Aythya', 'Branta', 'Bucephala', 'Clangula', 'Cygnus', 'Mareca', 'Melanitta', 'Mergellus', 'Mergus', 'Netta', 'Somateria', 'Spatula', 'Tadorna']},
  Ardeidae: {naam: 'reigers', geslachten: ['Ardea', 'Botaurus', 'Egretta', 'Nycticorax']},
  Ciconiidae: {naam: 'ooievaars', geslachten: ['Ciconia']},
  Threskiornithidae: {naam: 'ibissen en lepelaars', geslachten: ['Platalea', 'Plegadis']},
  Phalacrocoracidae: {naam: 'aalscholvers', geslachten: ['Gulosus', 'Phalacrocorax']},
  Podicipedidae: {naam: 'futen', geslachten: ['Podiceps', 'Tachybaptus']},
  Rallidae: {naam: 'rallen', geslachten: ['Crex', 'Fulica', 'Gallinula', 'Porzana', 'Rallus']},
  Gruidae: {naam: 'kraanvogels', geslachten: ['Grus']},
  Laridae: {naam: 'meeuwen en sterns', geslachten: ['Chlidonias', 'Chroicocephalus', 'Hydrocoloeus', 'Hydroprogne', 'Ichthyaetus', 'Larus', 'Pagophila', 'Rhodostethia', 'Rissa', 'Sterna', 'Sternula', 'Thalasseus']},
  Scolopacidae: {naam: 'snippen en strandlopers', geslachten: ['Actitis', 'Arenaria', 'Calidris', 'Gallinago', 'Limosa', 'Lymnocryptes', 'Numenius', 'Phalaropus', 'Scolopax', 'Tringa']},
  Charadriidae: {naam: 'plevieren', geslachten: ['Anarhynchus', 'Charadrius', 'Eudromias', 'Pluvialis', 'Thinornis', 'Vanellus']},
  Haematopodidae: {naam: 'scholeksters', geslachten: ['Haematopus']},
  Recurvirostridae: {naam: 'kluten', geslachten: ['Himantopus', 'Recurvirostra']},
  Columbidae: {naam: 'duiven', geslachten: ['Columba', 'Streptopelia']},
  Cuculidae: {naam: 'koekoeken', geslachten: ['Clamator', 'Cuculus']},
  Apodidae: {naam: 'gierzwaluwen', geslachten: ['Apus'], let: 'Een gierzwaluw is geen echte zwaluw!'},
  Hirundinidae: {naam: 'zwaluwen', geslachten: ['Delichon', 'Hirundo', 'Riparia']},
  Alcedinidae: {naam: 'ijsvogels', geslachten: ['Alcedo']},
  Meropidae: {naam: 'bijeneters', geslachten: ['Merops']},
  Upupidae: {naam: 'hoppen', geslachten: ['Upupa']},
  Picidae: {naam: 'spechten', geslachten: ['Dendrocopos', 'Dendrocoptes', 'Dryobates', 'Dryocopus', 'Jynx', 'Picus']},
  Phasianidae: {naam: 'fazanten en hoenders', geslachten: ['Coturnix', 'Gallus', 'Lyrurus', 'Perdix', 'Phasianus']},
  Corvidae: {naam: 'kraaien', geslachten: ['Coloeus', 'Corvus', 'Garrulus', 'Nucifraga', 'Pica']},
  Laniidae: {naam: 'klauwieren', geslachten: ['Lanius']},
  Oriolidae: {naam: 'wielewalen', geslachten: ['Oriolus']},
  Bombycillidae: {naam: 'pestvogels', geslachten: ['Bombycilla']},
  Alaudidae: {naam: 'leeuweriken', geslachten: ['Alauda', 'Eremophila', 'Lullula']},
  Motacillidae: {naam: 'piepers en kwikstaarten', geslachten: ['Anthus', 'Motacilla']},
  Acrocephalidae: {naam: 'rietzangers', geslachten: ['Acrocephalus', 'Hippolais']},
  Cettiidae: {naam: "Cetti's zangers", geslachten: ['Cettia']},
  Phylloscopidae: {naam: 'boszangers', geslachten: ['Phylloscopus']},
  Sylviidae: {naam: 'grasmussen', geslachten: ['Curruca', 'Sylvia']},
  Regulidae: {naam: 'goudhanen', geslachten: ['Regulus']},
  Troglodytidae: {naam: 'winterkoningen', geslachten: ['Troglodytes']},
  Sittidae: {naam: 'boomklevers', geslachten: ['Sitta']},
  Certhiidae: {naam: 'boomkruipers', geslachten: ['Certhia']},
  Sturnidae: {naam: 'spreeuwen', geslachten: ['Pastor', 'Sturnus']},
  Turdidae: {naam: 'lijsters', geslachten: ['Turdus']},
  Muscicapidae: {naam: 'vliegenvangers', geslachten: ['Calliope', 'Erithacus', 'Ficedula', 'Luscinia', 'Monticola', 'Muscicapa', 'Oenanthe', 'Phoenicurus', 'Saxicola', 'Tarsiger']},
  Prunellidae: {naam: 'heggenmussen', geslachten: ['Prunella'], let: 'Een heggenmus is geen echte mus!'},
  Passeridae: {naam: 'mussen', geslachten: ['Passer']},
  Fringillidae: {naam: 'vinken', geslachten: ['Acanthis', 'Carduelis', 'Chloris', 'Coccothraustes', 'Fringilla', 'Linaria', 'Loxia', 'Pinicola', 'Pyrrhula', 'Serinus', 'Spinus']},
  Gaviidae: {naam: 'duikers', geslachten: ['Gavia']},
  Sulidae: {naam: 'genten', geslachten: ['Morus']},
  Procellariidae: {naam: 'stormvogels', geslachten: ['Fulmarus']},
  Stercorariidae: {naam: 'jagers', geslachten: ['Stercorarius']},
  Alcidae: {naam: 'alken', geslachten: ['Alca', 'Alle', 'Uria']},
  Psittaculidae: {naam: 'papegaaien', geslachten: ['Psittacula']},
  Caprimulgidae: {naam: 'nachtzwaluwen', geslachten: ['Caprimulgus'], let: 'Een nachtzwaluw is geen echte zwaluw!'},
  Locustellidae: {naam: 'krekelzangers', geslachten: ['Locustella']},
  Panuridae: {naam: 'baardmannen', geslachten: ['Panurus']},
  Cisticolidae: {naam: 'graszangers', geslachten: ['Cisticola']},
  Remizidae: {naam: 'buidelmezen', geslachten: ['Remiz'], let: 'Een buidelmees is geen echte mees!'},
  Calcariidae: {naam: 'ijsgorzen', geslachten: ['Plectrophenax', 'Calcarius']},
  Coraciidae: {naam: 'scharrelaars', geslachten: ['Coracias']},
  Tichodromidae: {naam: 'rotskruipers', geslachten: ['Tichodroma']},
  Otididae: {naam: 'trappen', geslachten: ['Otis']},
  Pelecanidae: {naam: 'pelikanen', geslachten: ['Pelecanus']},
  Glareolidae: {naam: 'renvogels en vorkstaartplevieren', geslachten: ['Cursorius']},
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
