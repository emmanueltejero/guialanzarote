const places = [
 ['Timanfaya','Naturaleza','Oeste','En las Montañas del Fuego, recorre la Ruta de los Volcanes en el autobús del parque. Consulta las entradas antes de salir y respeta las zonas de acceso restringido.','volcanes fuego lava parque'],
 ['Playa de Papagayo','Playas','Sur','Una cala dorada entre acantilados en Los Ajaches. Lleva agua y protección solar. Comprueba el acceso por pista y el estado del mar antes de bañarte.','cala arena baño tranquila'],
 ['Teguise','Pueblos','Centro','Pasea desde la plaza de la Constitución hasta el palacio Spínola. El domingo suele haber mercadillo. Para ver sus calles con calma, elige otro día.','mercado mercadillo historia cultura'],
 ['Famara','Playas','Norte','Camina por la arena al pie del risco y contempla el atardecer. Hay oleaje y corrientes fuertes. Para iniciarte en el surf, busca una escuela local.','surf olas atardecer puesta sol'],
 ['La Geria','Gastronomía','Centro','Descubre las vides protegidas por muros de piedra en el picón negro. Reserva una visita a una bodega y, si vas a catar malvasía, organiza la vuelta sin conducir.','vino bodega viñedos comer'],
 ['El Golfo','Pueblos','Oeste','Acércate al mirador del Charco de los Clicos para ver la laguna verde. Después prueba pescado del día con papas arrugadas y mojo en el pueblo.','pescado marisco comer'],
 ['Jameos del Agua','Cultura','Norte','Descubre cómo César Manrique integró jardines y arquitectura en un tubo volcánico. Observa los pequeños cangrejos blancos sin tocar el agua ni lanzar monedas.','manrique arte cueva'],
 ['Playa Dorada','Playas','Sur','Junto al paseo de Playa Blanca, sus diques suelen suavizar el oleaje. Es una opción para familias con niños. Sigue siempre las banderas de baño.','tranquila niños familiar blanca'],
 ['Arrieta','Gastronomía','Norte','Pasea hasta la Casa Juanita y busca una terraza junto al mar para probar lapas con mojo o pescado a la plancha. Termina en la playa de La Garita.','restaurante comer cena pescado'],
 ["Cueva de los Verdes", "Cultura", "Norte", "Recorre con guía el tubo volcánico de La Corona. La luz destaca los pliegues de la lava y los cambios de color en las paredes. Lleva calzado cerrado y comprueba la hora de acceso antes de salir.", "cueva verdes corona tunel haria"],
 ["Mirador del Río", "Cultura", "Norte", "Desde lo alto del risco de Famara se ven La Graciosa y el estrecho de El Río. Asómate primero a los ventanales curvos y después a las terrazas. Si hay nubes bajas, la vista puede quedar cubierta.", "mirador vistas graciosa risco manrique"],
 ["Jardín de Cactus", "Cultura", "Norte", "En Guatiza, César Manrique convirtió una antigua cantera de picón en un jardín escalonado. Recorre los senderos entre los cactus y sube hacia el molino para ver el conjunto desde arriba.", "jardin cactus guatiza molino manrique"],
 ["Casa Museo del Campesino", "Cultura", "Centro", "En Mozaga, busca el Monumento a la Fecundidad junto a las casas blancas. Los patios y talleres muestran cómo se trabajaba en el campo y qué oficios tradicionales se conservan. Consulta la programación si quieres participar en un taller.", "campesino monumento artesania mozaga talleres manrique"],
 ["Castillo de San José", "Cultura", "Este", "El Museo Internacional de Arte Contemporáneo (MIAC) ocupa una fortaleza del siglo XVIII en Arrecife. Recorre las salas de piedra y fíjate en cómo los ventanales enmarcan el puerto de los Mármoles.", "miac castillo museo arte contemporaneo arrecife fortaleza"]
]
if(descriptions)places.forEach((place,i)=>place[3]=descriptions[i])
const $ = id => document.getElementById(id)
const fav = new Set(guideStore.list('favoritos').filter(i=>Number.isInteger(i)&&i>=0&&i<places.length+islandPlaces.length))
let expanded=false, onlySaved=false, category='Todo'
const photos = ["timanfaya", "papagayo", "teguise", "famara", "geria", "golfo", "jameos", "dorada", "arrieta", "cueva", "mirador", "cactus", "campesino", "castillo"]
const cact = {
 timanfaya:'montanas-del-fuego',
 jameos:'jameos-del-agua',
 cueva:'cueva-de-los-verdes',
 mirador:'mirador-del-rio',
 cactus:'jardin-de-cactus',
 campesino:'casa-museo-del-campesino',
 castillo:'castillo-de-san-jose'
}
const centreIds = Object.keys(cact).map(slug=>photos.indexOf(slug))
const isCentre = i => centreIds.includes(i)
function photo(i){
 return `<img class="art" src="fotos/${photos[i]}.webp" alt="${places[i][0]}" loading="lazy">`
}
function toggleFavorite(i){
 if(!fav.delete(i))fav.add(i)
 guideStore.setItem('favoritos',JSON.stringify([...fav]))
 render()
}
const beachPlans=[
 [tr('Con niños','With children','Mit Kindern',"Avec enfants","Con bambini"),['grande','pocillos','dorada','flamingo','reducto','bastian']],
 [tr('Paseo marítimo','Promenade','Strandpromenade',"Promenade","Passeggiata"),['grande','pocillos','matagorda','dorada','flamingo','reducto','honda','cucharas','bastian','jablillo']],
 [tr('Esnórquel','Snorkelling','Schnorcheln',"Randonnée palmée","Snorkeling"),['chica','papagayo','jablillo']],
 [tr('Paisaje y fotografía','Scenery and photos','Landschaft und Fotos',"Paysages et photos","Paesaggi e foto"),['canteria','janubiobeach','famara','papagayo','bajorisco','quemada','blanco']],
 [tr('Comer junto al mar','Seaside dining','Essen am Meer',"Manger face à la mer","Mangiare sul mare"),['garita','quemada','honda','grande','cucharas','reducto']]
]
const beachTools=document.createElement('div')
beachTools.id='beachTools'
beachTools.innerHTML=`
 <label>${tr('Zona','Area','Region',"Zone","Zona")}<select id="beachZone">
 <option value="">${tr('Toda la isla','Whole island','Ganze Insel',"Toute l’île","Tutta l’isola")}</option>
 ${['Puerto','Sur','Norte','Este','Oeste'].map(z=>`<option value="${z}">${labels[z]}</option>`).join('')}</select></label>
 <label>${tr('Plan','Activity','Aktivität',"Activité","Attività")}<select id="beachPlan">
 <option value="">${tr('Cualquier plan','All activities','Alle Aktivitäten',"Toutes les activités","Tutte le attività")}</option>
 ${beachPlans.map(([name],i)=>`<option value="${i}">${name}</option>`).join('')}</select></label>
 <label>${tr('Ordenar por','Sort by','Sortieren nach',"Trier par","Ordina per")}<select id="beachOrder">
 <option value="near">${tr('Cercanía a Gacomar','Nearest Gacomar','Nähe zu Gacomar',"Près de Gacomar","Vicino a Gacomar")}</option>
 <option value="name">A – Z</option></select></label>
 <button type="button">${tr('Limpiar filtros','Clear filters','Filter löschen',"Effacer les filtres","Azzera filtri")}</button>
 <small role="status"></small>`
$('filters').after(beachTools)
beachTools.onchange=()=>render()
function resetBeachFilters(){
 for(const select of beachTools.querySelectorAll('select'))select.selectedIndex=0
}
beachTools.querySelector('button').onclick=()=>{
 resetBeachFilters()
 $('find').value=''
 render()
}
function matchingBeaches(){
 const zone=$('beachZone').value
 const plan=beachPlans[$('beachPlan').value]?.[1]
 return atlasItems.filter(({place:i})=>places[i]?.[1]==='Playas'&&
  (!zone||places[i][2]===zone)&&(!plan||plan.includes(photos[i])))
 .sort((a,b)=>$('beachOrder').value==='near'?a.metres-b.metres:a.name.localeCompare(b.name,lang))
}
function render(){
 if(document.getElementById("myTrips"))refreshTrips()
 const query=normalize($('find').value.trim())
 const limit=category==='Todo'&&!onlySaved&&!query?6:Infinity
 let count=0
 updateSavedCount()
 const extraCount=renderExtras(query)
 $('planner').hidden=!onlySaved
 if(onlySaved)renderPlanner()
 $('placesLabel').textContent=onlySaved?'GACOMAR':tr('Guía de lugares','Place guide','Ortsführer',"Guide des lieux","Guida ai luoghi")
 $('saved').classList.toggle('active',onlySaved)
 document.querySelector('#places h2').textContent=document.body.dataset.page==='playas'?tr('Todas las playas','All beaches','Alle Strände',"Toutes les plages","Tutte le spiagge"):onlySaved?tr('Mis guardados','Saved places','Favoriten',"Lieux enregistrés","Luoghi salvati"):tr('Explora la isla','Explore the island','Entdeckt die Insel',"Explorez l’île","Esplora l’isola")
 $('filters').replaceChildren()
 for(const c of new Set(['Todo','Puerto','CACT','Especiales',...places.map(p=>p[1])])){
  const button=document.createElement('button')
  button.textContent=labels[c]
  button.setAttribute('aria-pressed',category===c);if(category===c) button.className='on'
  button.onclick=()=>{
   if(!onlySaved&&c==='Playas')return visitPage('playas')
   category=c;expanded=false;render()
  }
  $('filters').append(button)
 }
 $('grid').replaceChildren()
 const beaches=category==='Playas'
 beachTools.hidden=!beaches
 const rows=beaches?matchingBeaches():places.map((_,place)=>({place}))
 rows.forEach(item=>{
  const i=item.place
  const [name,type,zone]=places[i]
  if((onlySaved&&!fav.has(i))||(category!=='Todo'&&(category==='Especiales'?!specialSlugs.includes(photos[i]):category==='Puerto'?zone!=='Puerto':category==='CACT'?!isCentre(i):category!==type)))return
  if(query&&!normalize([...places[i],labels[type],labels[zone],isCentre(i)?'CACT':''].join(' ')).includes(query))return
  count++
  if(count>limit&&!expanded)return
  const card=document.createElement('article')
  card.innerHTML=`<button class="card">${photo(i)}<b>${isCentre(i)?"CACT · ":""}${labels[type].toUpperCase()} · ${labels[zone].toUpperCase()}</b><h3>${name}</h3></button><button class="heart ${fav.has(i)?'active':''}" aria-label="${tr('Guardar','Save','Speichern',"Enregistrer","Salva")} ${name}" aria-pressed="${fav.has(i)}">${icon('heart')}</button>`
  if(beaches)card.firstChild.insertAdjacentHTML('beforeend',`<small class="beachKm">Gacomar · ${atlasDistance(item)}</small>`)
  card.firstChild.insertAdjacentHTML('beforeend',`<p>${places[i][3]}</p>`)
  card.firstChild.onclick=()=>openPlace(i)
  card.lastChild.onclick=()=>toggleFavorite(i)
  $('grid').append(card)
 })
 $('more').hidden=count<=limit
 $('more').textContent=expanded?tr('Ver menos','Show fewer','Weniger anzeigen',"Voir moins","Mostra meno"):tr('Ver los ','Show all ','Alle ',"Afficher les ","Mostra tutti i ")+count+tr(' lugares',' places',' Orte anzeigen'," lieux"," luoghi")
 if(beaches){
  beachTools.querySelector('small').textContent=labels.Playas+' · '+count+' · '+tr('Distancias en línea recta. Consulta las banderas antes del baño.','Straight-line distances. Check flags before swimming.','Luftlinie. Vor dem Baden Flaggen beachten.',"Distances à vol d’oiseau. Vérifiez les drapeaux avant la baignade.","Distanze in linea d’aria. Controllate le bandiere prima del bagno.")
  if(!count)$('grid').textContent=tr('Ninguna playa coincide. Prueba otra zona o limpia los filtros.','No beaches match. Try another area or clear filters.','Keine passenden Strände. Andere Region wählen oder Filter löschen.',"Aucune plage. Changez de zone ou effacez les filtres.","Nessuna spiaggia. Cambiate zona o azzerate i filtri.")
 }else if(!count&&!extraCount)$('grid').textContent=query?tr('Sin resultados. Prueba otra búsqueda o categoría.','No results. Try a different search or category.','Keine Treffer. Andere Suche oder Kategorie wählen.',"Aucun résultat. Essayez une autre recherche ou catégorie.","Nessun risultato. Provate un’altra ricerca o categoria."):tr('Sin lugares guardados aquí. Pulsa ♡ para añadirlos.','Tap ♡ to save a place here.','Tippt auf ♡, um Orte zu speichern.',"Touchez ♡ pour enregistrer un lieu ici.","Tocca ♡ per salvare qui un luogo.")
}
const officialPhotos = [
  "https://turismolanzarote.com/wp-content/uploads/2020/04/Timanfaya_PaisajeVolca%CC%81nico_10_LR_%C2%A9-Turismo-Lanzarote.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2017/03/Papagayo_Jeziel_8-1.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2022/06/Iglesia-Villa-de-Teguise-_-Turismo-Lanzarote.png",
  "https://turismolanzarote.com/wp-content/uploads/2017/03/Famara_Jeziel_3.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2018/08/LaGeria_05_LR_%C2%A9-Turismo-Lanzarote.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2024/10/CostaGolfo_01_LR_%C2%A9-Turismo-Lanzarote-scaled.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2020/05/Jameos-piscina-07_LR_%C2%A9-CACT-Lanzarote.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2017/03/Playas-PlayaBlanca-PlayaDorada-LR-2-1.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2017/03/MG_6826-Panor%C3%A1mica.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2026/05/Lanzarote.-Cueva-de-los-Verdes.-10LZ.PH8066.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2019/06/Haria-MiradorDelRio-01_LR_%C2%A9Turismo-Lanzarote.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2019/12/Jardin-de-Cactus-3.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2022/06/Casa-Museo-del-Campesino-_-Turismo-Lanzarote.png",
  "https://turismolanzarote.com/wp-content/uploads/2021/07/Castillo-de-San-Jose%CC%81-Turismo-Lanzarote.jpeg"
]

labels.Especiales=tr('Rincones especiales','Hidden gems','Besondere Orte',"Coins secrets","Angoli nascosti")
for(const [slug,name,type,zone,tags,...texts] of islandPlaces){
 places.push([name,type,zone,tr(...texts),tags])
 photos.push(slug)
 officialPhotos.push(sources[slug])
}
function mapLabel(i){
 return (localNames[photos[i]]||places[i][0])+', Lanzarote'
}
function openPlace(i){
 const [name,type,zone,description]=places[i]
 const visit=isCentre(i)?`<a class="visit" target="_blank" rel="noopener" href="https://www.cactlanzarote.com/es/visita/${cact[photos[i]]}">${tr('Planifica tu visita en CACT','Plan your CACT visit','CACT-Besuch planen',"Préparer la visite des CACT","Pianifica la visita ai CACT")} ↗</a>`:''
 $('detail').scrollTop=0
 $('detail').innerHTML=`<button class="close" aria-label="${closeLabel}">×</button>${photo(i)}<b>${labels[zone]} · ${labels[type]}</b><h3>${name}</h3><a class="photo" href="${officialPhotos[i]}" target="_blank" rel="noopener noreferrer">${photos[i]==='grietas'?'Montaña Blanca · ':''}${['grietas','malpaso'].includes(photos[i])?'Turismo de Islas Canarias':'Turismo de Lanzarote'}${i===6?" / CACT Lanzarote":[1,3].includes(i)?" / Jeziel":""} ↗</a><p>${description}</p><a class="dark" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(photos[i]==='clicos'?name+', El Golfo, Lanzarote':mapLabel(i))}">Google Maps ↗</a>${visit}`
 $('detail').querySelector('button').onclick=()=>$('detail').close()
 const save=document.createElement('button')
 save.className='savePlace'
 function updateSave(){
  save.setAttribute('aria-pressed',fav.has(i))
  save.innerHTML=icon('heart')+(fav.has(i)?tr('Guardado','Saved','Gespeichert',"Favoris","Preferiti"):tr('Guardar','Save','Speichern',"Enregistrer","Salva"))
 }
 updateSave()
 save.onclick=()=>{toggleFavorite(i);updateSave()}
 $('detail').querySelector('.dark').after(save)
 save.insertAdjacentHTML('afterend',shareWhatsApp(places[i][0],'place-'+photos[i]))
 $('detail').showModal()
}
function showPlaces(filter='Todo',saved=false){
 visitPage(saved?'favoritos':filter==='Playas'?'playas':'descubrir',{
  filter,catalog:filter!=='Todo',hash:({Especiales:'rincones',CACT:'cact',Naturaleza:'naturaleza',Puerto:'puerto'})[filter]||''
 })
}
$('saved').onclick=()=>showPlaces('Todo',true)
$('explore').onclick=()=>showPlaces()
$('find').oninput=()=>{expanded=false;render()}
$('more').onclick=()=>{expanded=!expanded;render();if(!expanded)$('places').scrollIntoView()}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
render()
function answer(question){
 const q=normalize(question)
 if(/rincones especiales|hidden gems|besondere orte/.test(q))return [labels.Especiales,specialSlugs.map(slug=>photos.indexOf(slug))]
 const aliases=[
  [/playa de janubio/,'janubiobeach'],[/jablillo/,'jablillo'],[/bastian/,'bastian'],[/reducto/,'reducto'],
  [/garita/,'garita'],[/canteria/,'canteria'],[/cucharas/,'cucharas'],[/flamingo/,'flamingo'],
  [/grietas/,'grietas'],[/malpaso|mirador de haria/,'malpaso'],
  [/bajo (el )?risco|gracioseros|playa del risco/,'bajorisco'],
  [/charcones/,'charcones'],[/lagomar/,'lagomar'],[/la corona/,'corona'],[/caldera blanca/,'caldera'],
  [/clicos|lago verde|charco verde|laguna verde|green lagoon|gruner see|mirador de el golfo/,'clicos'],
  [/montanas? del fuego|islote de hilario/,'timanfaya'],[/miac/,'castillo']
 ]
 const alias=aliases.find(([pattern])=>pattern.test(q))?.[1]
 const direct=alias?photos.indexOf(alias):places.findIndex(([name])=>q.includes(normalize(name.replace('Playa de ',''))))
 const centres=/\bcacts?\b|centros (turisticos|de arte|de turismo)/.test(q)
 if(/guagua|autobus|airport|flughafen|aeropuerto|\bbus\b/.test(q))return [practical[0][2]]
 if(/mercadillo|market|markt/.test(q))return [tr('Haría suele celebrar su mercado los sábados y Teguise los domingos. Id por la mañana y confirmad las fechas antes de salir.','Usually on Saturday mornings in Haría and Sunday mornings in Teguise. Check dates before you go.','Meist samstagvormittags in Haría und sonntagvormittags in Teguise. Prüft vorher die Termine.',"En général le samedi matin à Haría et le dimanche matin à Teguise. Vérifiez les dates.","Di solito il sabato mattina a Haría e la domenica mattina a Teguise. Verificate le date."),[photos.indexOf('haria'),2]]
 if(/graciosa/.test(q)&&direct<0)return [places[photos.indexOf('graciosa')][3],[photos.indexOf('graciosa')]]
 if(direct>=14)return [places[direct][3],[direct]]
 if(/sin coche|a pie|without a car|on foot|ohne auto|zu fuss|zu fuß/.test(q))return [tr('Empezad en la avenida de las Playas, bajad a Playa Grande y seguid al oeste hasta Playa Chica.','Start on Avenida de las Playas, head to Playa Grande and walk west to Playa Chica.','Beginnt auf der Avenida de las Playas, geht zur Playa Grande und weiter nach Westen zur Playa Chica.',"De l’Avenida de las Playas, rejoignez Playa Grande puis marchez vers l’ouest jusqu’à Playa Chica.","Dall’Avenida de las Playas raggiungete Playa Grande e proseguite a ovest fino a Playa Chica."),[16,14,15]]
 if(/ruta|tour|route|trip|itinerario|itinerary|ausflug|que ver/.test(q)&&/cueva|norte|north|norden/.test(q)){
  const ids=getStops(northTour)
  return [ids.map((id,i)=>northTour.stops[i][1]+' · '+places[id][0]).join('\n')+'\n\n'+northTour.tip,ids]
 }
 const reply=visitorAnswer(q,direct,centres)
 if(reply)return reply
 if(/horario|precio|abierto|entrada|tarifa/.test(q)&&(isCentre(direct)||centres)){
  return ['Abre la ficha y pulsa «Planifica tu visita en CACT» para consultar los horarios, tarifas y condiciones de acceso actualizados.',isCentre(direct)?[direct]:centreIds]
 }
 if(centres && direct<0){
  const zone=['norte','centro','este','oeste'].find(z=>q.includes('del '+z)||q.includes('en el '+z))
  const ids=centreIds.filter(i=>!zone||normalize(places[i][2])===zone)
  return [zone?'Centros de la zona '+zone: 'Los siete Centros de Arte, Cultura y Turismo de Lanzarote son Timanfaya (Montañas del Fuego), Jameos del Agua, Cueva de los Verdes, Mirador del Río, Jardín de Cactus, Casa Museo del Campesino y Castillo de San José (MIAC).',ids]
 }
 if(/horario|precio|tiempo|clima|abierto/.test(q))return ['No tengo datos en directo. Consulta la web oficial del lugar o AEMET para el tiempo.']
 if(direct>=0)return [places[direct][3],[direct]]
 if(/ruta|dia\b|dias|itinerario|que ver|que hacer|visitar/.test(q)&&! /playa|nino|comer|norte|sur/.test(q)){
  const days=/3|tres/.test(q)?3:/2|dos/.test(q)?2:1
  return islandTrip(days)
 }
 if(/nino|familia|tranquil/.test(q))return [places[7][3],[7,1]]
 const words=q.split(/\W+/).filter(w=>w.length>=4||w==='sur'||w==='sol')
 const hits=places.flatMap(([n,t,z,d,k],i)=>words.some(w=>normalize([n,t,z,k].join(' ')).includes(w.replace(/s$/,'')))?[i]:[])
 return hits.length?[places[hits[0]][0]+' · '+places[hits[0]][3],hits]:['Puedo ayudarte con los lugares de esta guía. Prueba «ruta de 2 días», «playas», «surf» o «pueblos».']
}
function message(text,links=[],user=false){
 const p=document.createElement('p')
 p.textContent=text
 if(user)p.className='user'
 $('log').append(p)
 for(const i of links){
  const button=document.createElement('button')
  button.textContent=places[i][0]+' ↗'
  button.onclick=()=>openPlace(i)
  $('log').append(button)
 }
 $('log').scrollTop=$('log').scrollHeight
}
// A mention of sunset or wind can be a preference within a longer trip.
function tripRequest(question){
 const q=normalize(question)
 const words=['uno un one ein einen une una','dos two zwei deux due','tres three drei trois tre','cuatro four vier quatre quattro','cinco five funf cinq cinque','seis six sechs sei','siete seven sieben sept sette']
 const duration=q.match(/\b(\d+|[a-z]+)[ -]+(?:dias?|days?|tage?n?|jours?|giorn[oi])\b/)
 const days=/\b(una semana|one week|eine woche|une semaine|una settimana)\b/.test(q)?7:duration?(Number(duration[1])||words.findIndex(group=>group.split(' ').includes(duration[1]))+1):0
 const planning=/itinerar|itineraire|circuit|giro|itinerary|reiseplan|recorrido|road trip|planific|organiza|recomiend|recommend|empfiehl|\brutas?\b|\btour\b|\btrip\b|que (ver|hacer)|what to do/.test(q)
 const mixed=planning&&/ruta|trip|tour|recorrido|planific|organiza|que hacer|what to do/.test(q)&&/atardecer|sunset|sonnenuntergang|puesta de(l)? sol|lluvia|viento|rain|wind|playa|beach|strand|gastronom/.test(q)
 return {days,priority:mixed||/itinerar|itineraire|circuit|giro|itinerary|reiseplan/.test(q)||days>=1&&(planning||!isWeather(q)&&!/dentro de|in \d+ days|faltan/.test(q))}
}
function guideReply(q){
 if(!showAtlasAnswer(q)&&!showDiningAnswer(q))message(...answer(q))
}
// Match local intents without changing the message shown or sent to Workers AI.
function guideKeywords(text){
 if(lang!=='fr'&&lang!=='it')return text
 return normalize(text)
  .replace(/\b(favoris|preferiti)\b/g,'favorites')
  .replace(/mes voyages|i miei viaggi/g,'my trips')
  .replace(/autour de moi|pres de moi|vicino a me/g,'near me')
  .replace(/evenements?|eventi/g,'events')
  .replace(/du jour|aujourd.hui|oggi/g,'today')
  .replace(/demain|domani/g,'tomorrow')
  .replace(/que faire today|cosa fare today/g,'what to do today')
  .replace(/plages?|spiagg(?:ia|e)/g,'beach')
  .replace(/coucher (du|de) soleil|tramont[oi]/g,'sunset')
  .replace(/\b(vent|vento)\b/g,'wind')
  .replace(/pluie|pleut|pioggia|piove/g,'rain')
  .replace(/sans voiture|senza (auto|macchina)/g,'sin coche')
  .replace(/petit[ -]dejeuner|colazione/g,'breakfast')
  .replace(/manger|mangiare|ristorant[ei]|gastronomie/g,'restaurant')
  .replace(/enfants?|bambin[io]/g,'children')
  .replace(/parcs? aquatiques?|parch?i? acquatici|parco acquatico/g,'water parks')
  .replace(/pharmacie|farmacie/g,'pharmacy')
  .replace(/marche(s)?\b|mercat[oi]/g,'market')
  .replace(/arrivee|arrivo/g,'arrival')
  .replace(/depart\b|partenza/g,'departure')
  .replace(/piscine/g,'pool')
  .replace(/cuisine|cucina/g,'kitchen')
  .replace(/lavatrice|lave-linge/g,'washing machine')
  .replace(/parcheggi[o]?|stationnement/g,'parking')
  .replace(/billets?|bigliett[oi]|horaires?|orari/g,'tickets')
}
function ask(q){
 if(luaBusy)return
 if(!$('chat').open)$('chat').showModal()
 if(q){
  message(q,[],true)
  if(bookingQuestion(normalize(q)))return
  const original=q
  q=guideKeywords(q)
  if(localLua(q))return
  const trip=tripRequest(q)
  if(trip.priority&&trip.days>=1&&trip.days<=7)showTrip(q,trip.days)
  else if(!trip.days&&personalAnswer(q))return
  else if(!trip.priority&&(arrivalAnswer(q)||serviceAnswer(q)||experienceQuestion(q)))return
  else if(trip.priority){
   if(luaEnabled())askLua(original)
   else guideReply(q)
  }
  else if(/atardecer|puesta (de|del) sol|pone el sol|ocaso|sunset|sun go down|sonnenuntergang|sonne unter/.test(normalize(q)))return sunsetAnswer(q)
  else if(/que (hacemos|hacer|puedo hacer) hoy|plan(es)? (de |para )?hoy|what.*do today|today.s plan|heute (machen|unternehmen)|was machen wir heute/.test(normalize(q)))suggestToday()
  else if(/(que playa|playas? (para )?hoy|which beach|beach today|welcher strand|strand heute)/.test(normalize(q))){
   $('chat').close()
   visitPage('playas')
   loadCoast()
   return
  }
  else if(isWeather(q)) showWeather(q)
  else if(luaEnabled())askLua(original)
  else guideReply(q)
 }
 $('chat').querySelector('input').focus()
}
message(tr('¡Hola! Soy Lúa. Pregúntame por Gacomar, las playas, las rutas o el tiempo.','Hi, I’m Lúa. Ask me about Gacomar, beaches, trips or the weather.','Hallo, ich bin Lúa. Fragt mich nach Gacomar, Stränden, Ausflügen oder dem Wetter.',"Bonjour, je suis Lúa. Posez-moi vos questions sur Gacomar, les plages, les excursions ou la météo.","Ciao, sono Lúa. Chiedimi di Gacomar, delle spiagge, degli itinerari o del meteo."))
$('talk').onclick=()=>ask()
$('chat').querySelector('button').onclick=()=>$('chat').close()
for(const button of $('ideas').children)button.onclick=()=>ask(button.textContent)
for(const form of document.forms)form.onsubmit=e=>{
 e.preventDefault()
 const input=form.querySelector('input')
 ask(input.value.trim())
 input.value=''
}

function openGuideLink(){
 if(location.hash==='#clicos')openPlace(photos.indexOf('clicos'))
}
window.addEventListener('hashchange',openGuideLink)
$('detail').addEventListener('close',()=>{
 if(!$('detail').open&&(location.hash==='#clicos'||location.hash.startsWith('#ficha=place-')))history.replaceState(null,'',location.pathname+location.search)
})
openGuideLink()
