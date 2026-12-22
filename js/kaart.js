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
