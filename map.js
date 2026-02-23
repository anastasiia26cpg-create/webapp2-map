import config from "./config.js"
import travaux from "./travaux.js"
import { laLouviere }  from "./la-louviere.js"
import { brussels } from "./brussels.js"
import { getDeviceLocation } from "./geo.js"


async function init() {
    const location =  (await getDeviceLocation())
    console.log(location)
    if(location.lat){
        config.lat = location.lat
        config.lng = location.lng
    }
    initMap()
}
init()


function initMap () {

    const { lat, lng } = config

    console.log(lat, lng)

// Coordonnées


// ===  position (basic fit) ===
const basicLat = 50.451834201853465;
const basicLng = 4.434127245994654;

// Initialisation de la carte
const map = L.map('map', {
    center: [lat, lng],
    zoom: 10,
    zoomControl: true
});

// Ajout du fond OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Ajout du marqueur
const marker = L.marker([lat, lng]).addTo(map);

// Popup au clic
marker.on('click', function() {
    marker.bindPopup("Je suis ici").openPopup();
});

// ==============================

const basicMarker = L.marker([basicLat, basicLng]).addTo(map);
basicMarker.bindPopup("Position basique");

//================================

map.on('click', function(e){
    console.log("Latitude: " +e.latlng.lat);
    console.log("Longitude: " +e.latlng.lng);
});

map.on('click', function(e){
    L.marker([e.latlng.lat, e.latlng.lng])
    .addTo(map)
    .bindPopup(
        "Coordonnées :" +
        e.latlng.lat.toFixed(5) + "," +
        e.latlng.lng.toFixed(5))
        .openPopup();
    
});

//======================================

laLouviere(map)
brussels(map)
}
