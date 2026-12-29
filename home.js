const homeLinks=[
 ['sun',tr('Plan de hoy','Today','Heute',"Aujourd’hui","Oggi"),()=>visitPage('inicio',{hash:'hoy'})],
 ['map-pin',tr('Mapa','Map','Karte',"Carte","Mappa"),()=>openAtlas('near')],
 ['shopping-basket',tr('Servicios','Services','Service',"Services","Servizi"),()=>visitPage('mapa',{hash:'servicios'})],
 ['house',tr('Mi estancia','My stay','Aufenthalt',"Mon séjour","Soggiorno"),()=>visitPage('estancia')]
]
for(const [symbol,title,action] of homeLinks){
 const button=document.createElement('button')
 button.innerHTML=icon(symbol)+title
 button.onclick=action
 $('shortcuts').append(button)
}
const beachCount=places.filter(p=>p[1]==='Playas').length
const collections=[
 ['papagayo',labels.Playas,beachCount+tr(' playas',' beaches',' Strände'," plages"," spiagge"),()=>visitPage('playas')],
 ['geria',routesTitle,tours.length+tr(' itinerarios',' routes',' Routen'," circuits"," itinerari"),()=>visitPage('rutas')],
 ['pescado',foodTitle,venues.length+tr(' locales',' places',' Lokale'," lieux"," luoghi"),()=>visitPage('gastronomia')],
 ['jameos',tr('Arte y cultura','Art & culture','Kunst & Kultur',"Art et culture","Arte e cultura"),tr('Los 7 CACT','7 CACT sites','7 CACT-Ziele',"7 sites CACT","7 siti CACT"),()=>showPlaces('CACT')],
 ['cuervo',tr('Volcanes','Volcanoes','Vulkane',"Volcans","Vulcani"),tr('Cráteres y lava','Craters & lava','Krater & Lava',"Cratères et lave","Crateri e lava"),()=>showPlaces('Naturaleza')],
 ['excursiones',tr('Experiencias','Experiences','Erlebnisse',"Expériences","Esperienze"),tr('Mar y tierra','Land & sea','Land & Meer',"Terre et mer","Terra e mare"),()=>visitPage('experiencias')]
]
const homeExplore=$('descubrir')
homeExplore.innerHTML=`<div class="homeHeading"><h2>${tr('Descubre la isla','Discover the island','Die Insel entdecken',"Découvrir l’île","Scopri l’isola")}</h2>
<button>${tr('Ver todo','View all','Alle Orte',"Tout voir","Vedi tutto")} ${icon('arrow-right')}</button></div>
<div class="homeGrid"></div><div class="homeMore"></div>`
homeExplore.querySelector('button').onclick=()=>visitPage('descubrir',{catalog:true})
for(const [slug,title,info,action] of collections){
 const button=document.createElement('button')
 button.innerHTML=`<img src="fotos/${slug}.webp" alt="" loading="lazy"><small>${info}</small><strong>${title}</strong>${icon('arrow-right')}`
 button.onclick=action
 homeExplore.querySelector('.homeGrid').append(button)
}
for(const [label,action] of [
 [agendaTitle,()=>visitPage("agenda")],
 [tr("Cómo moverse","Getting around","Unterwegs auf Lanzarote","Se déplacer","Come muoversi"),()=>visitPage("estancia",{hash:"movilidad"})],
 [experienceLabels.mercados,()=>renderExperiences('mercados')],
 [experienceLabels.bodegas,()=>renderExperiences('bodegas')],
 [experienceLabels.excursiones,()=>renderExperiences('excursiones')],
 [labels.Especiales,()=>showPlaces('Especiales')],
 [tr('Atardeceres','Sunsets','Sonnenuntergänge',"Couchers de soleil","Tramonti"),()=>visitPage('atardeceres')]
]){
 const button=document.createElement('button')
 button.textContent=label
 button.onclick=()=>{
  action()
  const panel=Object.keys(experienceLabels).find(k=>experienceLabels[k]===label)
  if(panel)visitPage('experiencias',{hash:panel})
 }
 homeExplore.querySelector('.homeMore').append(button)
}
