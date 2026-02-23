import config from "./config.js"
export function laLouviere(map){
    fetch(config.apiLaLouviere)
    .then(response => response.json())
    .then(data => {
        data.results.forEach(results =>{
            L.marker([results.geopoint.lat, results.geopoint.lon]).addTo(map);
        })
        console.log(data)
    })
    .catch(error => {
        console.error('Erreur:', error);
    });
}