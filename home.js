const homeLinks=[
 ['sun',tr('Plan de hoy','Today','Heute'),()=>visitPage('inicio',{hash:'hoy'})],
 ['map-pin',tr('Mapa','Map','Karte'),()=>openAtlas('near')],
 ['shopping-basket',tr('Servicios','Services','Service'),()=>visitPage('mapa',{hash:'servicios'})],
 ['house',tr('Mi estancia','My stay','Aufenthalt'),()=>visitPage('estancia')]
]
for(const [symbol,title,action] of homeLinks){
 const button=document.createElement('button')
 button.innerHTML=icon(symbol)+title
 button.onclick=action
 $('shortcuts').append(button)
}
const beachCount=places.filter(p=>p[1]==='Playas').length
const collections=[
 ['papagayo',labels.Playas,beachCount+tr(' playas',' beaches',' Strände'),()=>visitPage('playas')],
 ['geria',routesTitle,tours.length+tr(' itinerarios',' routes',' Routen'),()=>visitPage('rutas')],
 ['pescado',foodTitle,venues.length+tr(' locales',' places',' Lokale'),()=>visitPage('gastronomia')],
 ['jameos',tr('Arte y cultura','Art & culture','Kunst & Kultur'),tr('Los 7 CACT','7 CACT sites','7 CACT-Ziele'),()=>showPlaces('CACT')],
 ['cuervo',tr('Volcanes','Volcanoes','Vulkane'),tr('Cráteres y lava','Craters & lava','Krater & Lava'),()=>showPlaces('Naturaleza')],
 ['excursiones',tr('Experiencias','Experiences','Erlebnisse'),tr('Mar y tierra','Land & sea','Land & Meer'),()=>visitPage('experiencias')]
]
const homeExplore=$('descubrir')
homeExplore.innerHTML=`<div class="homeHeading"><h2>${tr('Descubre la isla','Discover the island','Die Insel entdecken')}</h2>
<button>${tr('Ver todo','View all','Alle Orte')} ${icon('arrow-right')}</button></div>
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
 [tr("Cómo moverse","Getting around","Unterwegs auf Lanzarote"),()=>visitPage("estancia",{hash:"movilidad"})],
 [experienceLabels.mercados,()=>renderExperiences('mercados')],
 [experienceLabels.bodegas,()=>renderExperiences('bodegas')],
 [experienceLabels.excursiones,()=>renderExperiences('excursiones')],
 [labels.Especiales,()=>showPlaces('Especiales')],
 [tr('Atardeceres','Sunsets','Sonnenuntergänge'),()=>visitPage('atardeceres')]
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
