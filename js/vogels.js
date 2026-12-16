// Vogels en cartoon-tekeningen. Later uitbreiden naar veel meer soorten.
const VOGELS = [
  {id:'koolmees', naam:'Koolmees', waar:'Tuin, park, bos', weetje:'Heeft een zwarte "stropdas" op zijn gele buik.', kleur:{rug:'#7d9b3c',buik:'#ffd23f',kop:'#1b1b1b',wang:'#ffffff',snavel:'#333'}},
  {id:'pimpelmees', naam:'Pimpelmees', waar:'Tuin, park', weetje:'Kleiner dan de koolmees en heeft een blauw petje.', kleur:{rug:'#8aa84a',buik:'#ffe04a',kop:'#2b7bd6',wang:'#ffffff',snavel:'#333'}},
  {id:'roodborst', naam:'Roodborst', waar:'Tuin, bos', weetje:'Zingt ook in de winter, met een oranje borst.', kleur:{rug:'#8a6a4a',buik:'#ff7b2e',kop:'#8a6a4a',wang:'#ff7b2e',snavel:'#333'}},
  {id:'merel', naam:'Merel', waar:'Overal', weetje:'Het mannetje is zwart met een oranje snavel, het vrouwtje is bruin.', kleur:{rug:'#262626',buik:'#333333',kop:'#262626',wang:'#262626',snavel:'#ffa500'}},
  {id:'huismus', naam:'Huismus', waar:'Stad, tuin, boerderij', weetje:'Leeft graag in groepjes en tjilpt de hele dag.', kleur:{rug:'#9a6b3f',buik:'#d8d0c2',kop:'#7d7d7d',wang:'#ece6da',snavel:'#333'}},
  {id:'vink', naam:'Vink', waar:'Bos, park, tuin', weetje:'Het mannetje heeft een roze-oranje borst en een blauwgrijze kop.', kleur:{rug:'#8a5a3c',buik:'#e0866a',kop:'#6c8bb0',wang:'#e0866a',snavel:'#777'}},
  {id:'ekster', naam:'Ekster', waar:'Weiland, park, stad', weetje:'Zwart-wit met een hele lange staart.', kleur:{rug:'#1d1d1d',buik:'#ffffff',kop:'#1d1d1d',wang:'#1d1d1d',snavel:'#222'}},
  {id:'ijsvogel', naam:'IJsvogel', waar:'Sloot, beek, rivier', weetje:'Duikt in het water om visjes te vangen.', kleur:{rug:'#0aa3d8',buik:'#ff8a2a',kop:'#0a7fb0',wang:'#ff8a2a',snavel:'#222'}}
];

function vogelSVG(v, label){
  const k = v.kleur;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${label ?? v.naam}"><path d="M24 58 4 66l6 10 20-8z" fill="${k.rug}"/><ellipse cx="50" cy="60" rx="30" ry="23" fill="${k.rug}"/><ellipse cx="57" cy="66" rx="20" ry="16" fill="${k.buik}"/><ellipse cx="42" cy="58" rx="16" ry="10" fill="#000" opacity=".18"/><circle cx="70" cy="38" r="17" fill="${k.kop}"/><circle cx="73" cy="43" r="8" fill="${k.wang}"/><circle cx="76" cy="33" r="5.5" fill="#fff"/><circle cx="77.5" cy="33" r="3" fill="#111"/><path d="M85 35l13 4-13 5z" fill="${k.snavel}"/><path d="M46 81v9M56 81v9" stroke="#e0913a" stroke-width="3" stroke-linecap="round"/></svg>`;
}

// Waarnemingen staan (voor nu) in de browser zelf.
const OPSLAG = 'vogelspot-waarnemingen';
function leesWaarnemingen(){ try { return JSON.parse(localStorage.getItem(OPSLAG)) || []; } catch { return []; } }
function bewaarWaarnemingen(lijst){ try { localStorage.setItem(OPSLAG, JSON.stringify(lijst)); } catch {} }
function gezieneSoorten(){ return new Set(leesWaarnemingen().map(w => w.vogel)); }

function esc(t){ return String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

// Logo en praatvogel invullen
document.querySelectorAll('[data-vogel]').forEach(el => {
  const v = VOGELS.find(x => x.id === el.dataset.vogel);
  if (v) el.insertAdjacentHTML('afterbegin', vogelSVG(v, ''));
});

// Foto als die er is, anders de getekende vogel.
function plaatje(v){
  if (v.foto) return `<figure class="plaatje foto"><img src="${v.foto.src}" alt="${v.naam}" loading="lazy"><figcaption>Foto: ${v.foto.bron ? `<a href="${v.foto.bron}" target="_blank" rel="noopener">${esc(v.foto.door)}</a>` : esc(v.foto.door)}, ${esc(v.foto.licentie)}</figcaption></figure>`;
  return `<div class="plaatje">${vogelSVG(v)}</div>`;
}
