import config from "./config.js"
export function brussels(map){
    fetch(config.apibrussels)
    .then(response => response.json())
    .then(data => {
        data.results.forEach(fontaine => {
             L.marker([fontaine.geo_point_2d.lat, fontaine.geo_point_2d.lon]).addTo(map);
        })
     
    })
    .catch(error =>         
        {
        console.error('Erreur:', error);
    });
}