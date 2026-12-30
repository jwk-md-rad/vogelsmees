// Kaart van Mijn vogels. Leaflet + OpenStreetMap.
// De plekken (lat/lng) staan alleen in localStorage van deze browser, net als de rest van Mijn vogels.
// Er wordt niets naar een server gestuurd: de kaart haalt alleen kaarttegels op.
const NL = { midden: [52.2, 5.3], zoom: 7 };

function maakKaart(el, opties = {}){
  const kaart = L.map(el, { scrollWheelZoom: false, ...opties });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: 'Kaart: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
  }).addTo(kaart);
  kaart.attributionControl.setPrefix(false);
  kaart.setView(NL.midden, NL.zoom);
  return kaart;
}

// 5 decimalen is zo'n 1 meter: het speldje staat dan precies waar je tikt.
function rondAf(getal){ return Math.round(getal * 100000) / 100000; }

// Sticker-speldje met de foto (of getekende vogel) erin.
function vogelPin(v, aantal = 1){
  const binnen = v && v.foto ? `<img src="${fotoMaat(v, 250)}" data-vol="${v.foto.src}" data-soort="${v.id}" alt="">` : (v ? vogelSVG(v, '') : '');
  return L.divIcon({ className: 'pin', html: `<div class="pin-rondje">${binnen}${aantal > 1 ? `<b class="pin-aantal">${aantal}</b>` : ''}</div>`, iconSize: [52, 62], iconAnchor: [26, 60], popupAnchor: [0, -56] });
}
function legePin(){
  return L.divIcon({ className: 'pin', html: '<div class="pin-rondje pin-leeg">?</div>', iconSize: [52, 62], iconAnchor: [26, 60] });
}

// Zelfde naam is dezelfde plek ("Kromslootpark" en "kromslootpark " ook).
const plekSleutel = plek => schoon(plek).trim().replace(/\s+/g, ' ');

// Zet alle vogels met dezelfde plaatsnaam op dezelfde plek op de kaart, ook als ze nog geen speldje hadden.
// Met `voorbeeld` (id van een waarneming) gaat iedereen naar dat speldje; anders wint de plek waar de meeste vogels staan, en bij gelijk de nieuwste.
// Verandert de lijst zelf en geeft terug hoeveel vogels er verhuisd zijn.
function zelfdePlek(lijst, voorbeeld){
  const groepen = new Map(); let verhuisd = 0;
  lijst.forEach(w => { const s = plekSleutel(w.plek); if (s){ if (!groepen.has(s)) groepen.set(s, []); groepen.get(s).push(w); } });
  groepen.forEach(ws => {
    const met = ws.filter(w => typeof w.lat === 'number'); if (!met.length) return;
    let doel = met.find(w => w.id === voorbeeld);
    if (!doel){
      const plek = w => w.lat + ',' + w.lng, aantal = new Map();
      met.forEach(w => aantal.set(plek(w), (aantal.get(plek(w)) || 0) + 1));
      doel = met.reduce((a, b) => { const n = aantal.get(plek(b)) - aantal.get(plek(a)); return n > 0 || (n === 0 && (b.beter || 0) >= (a.beter || 0)) ? b : a; });
    }
    ws.forEach(w => { if (w.lat !== doel.lat || w.lng !== doel.lng){ w.lat = doel.lat; w.lng = doel.lng; w.beter = Date.now(); verhuisd++; } });
  });
  return verhuisd;
}
// Hetzelfde voor de bewaarde lijst. De eerste keer blijft er een kopie van de oude lijst op dit apparaat staan.
function maakPlekkenGelijk(){
  const lijst = leesWaarnemingen(), oud = JSON.stringify(lijst);
  if (!zelfdePlek(lijst)) return;
  try { if (!localStorage.getItem('vogelspot-voor-zelfde-plek')) localStorage.setItem('vogelspot-voor-zelfde-plek', oud); } catch {}
  bewaarWaarnemingen(lijst);
}

// Laatste plek met coördinaten, om de kaart daar te beginnen.
function laatstePlek(){
  const met = leesWaarnemingen().filter(w => typeof w.lat === 'number');
  return met.length ? met[met.length - 1] : null;
}

// Waar ben ik nu? Alleen in de browser, niet opgeslagen tot je op Opslaan drukt.
function waarBenIk(klaar, fout){
  if (!navigator.geolocation) return fout('Dit apparaat weet niet waar je bent. Tik zelf op de kaart.');
  navigator.geolocation.getCurrentPosition(
    p => klaar(rondAf(p.coords.latitude), rondAf(p.coords.longitude)),
    () => fout('Dat lukte niet. Tik zelf op de kaart.'),
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
  );
}
