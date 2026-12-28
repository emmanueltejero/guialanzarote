const places = [
 ['Timanfaya','Naturaleza','Oeste','En las Montañas del Fuego, recorre la Ruta de los Volcanes en el autobús del parque. Consulta las entradas antes de salir y respeta las zonas de acceso restringido.','volcanes fuego lava parque'],
 ['Playa de Papagayo','Playas','Sur','Una cala dorada entre acantilados en Los Ajaches. Lleva agua y protección solar. Comprueba el acceso por pista y el estado del mar antes de bañarte.','cala arena baño tranquila'],
 ['Teguise','Pueblos','Centro','Pasea desde la plaza de la Constitución hasta el palacio Spínola. El domingo suele haber mercadillo. Para ver sus calles con calma, elige otro día.','mercado mercadillo historia cultura'],
 ['Famara','Playas','Norte','Camina por la arena al pie del risco y contempla el atardecer. Hay oleaje y corrientes fuertes. Para iniciarte en el surf, busca una escuela local.','surf olas atardecer puesta sol'],
 ['La Geria','Gastronomía','Centro','Descubre las vides protegidas por muros de piedra en el picón negro. Reserva una visita a una bodega y, si vas a catar malvasía, organiza la vuelta sin conducir.','vino bodega viñedos comer'],
 ['El Golfo','Pueblos','Oeste','Acércate al mirador del Charco de los Clicos para ver la laguna verde. Después prueba pescado del día con papas arrugadas y mojo en el pueblo.','pescado marisco comer lago verde'],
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
const fav = new Set(JSON.parse(localStorage.getItem('favoritos') || '[]'))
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
 localStorage.setItem('favoritos',JSON.stringify([...fav]))
 render()
}
function render(){
 const query=normalize($('find').value.trim())
 const limit=category==='Todo'&&!onlySaved&&!query?6:Infinity
 let count=0
 $('saved').setAttribute('aria-label',tr('Guardados','Saved places','Favoriten')+' ('+fav.size+')')
 $('saved').dataset.count=fav.size||''
 $('planner').hidden=!onlySaved
 if(onlySaved)renderPlanner()
 $('placesLabel').textContent=onlySaved?'GACOMAR':tr('Guía de lugares','Place guide','Ortsführer')
 $('saved').classList.toggle('active',onlySaved)
 document.querySelector('#places h2').textContent=onlySaved?tr('Mis guardados','Saved places','Favoriten'):tr('Explora la isla','Explore the island','Entdeckt die Insel')
 $('filters').replaceChildren()
 for(const c of new Set(['Todo','Puerto','CACT',...places.map(p=>p[1])])){
  const button=document.createElement('button')
  button.textContent=labels[c]
  button.setAttribute('aria-pressed',category===c);if(category===c) button.className='on'
  button.onclick=()=>{category=c;expanded=false;render()}
  $('filters').append(button)
 }
 $('grid').replaceChildren()
 places.forEach(([name,type,zone],i)=>{
  if((onlySaved&&!fav.has(i))||(category!=='Todo'&&(category==='Puerto'?zone!=='Puerto':category==='CACT'?!isCentre(i):category!==type)))return
  if(query&&!normalize([...places[i],labels[type],labels[zone],isCentre(i)?'CACT':''].join(' ')).includes(query))return
  count++
  if(count>limit&&!expanded)return
  const card=document.createElement('article')
  card.innerHTML=`<button class="card">${photo(i)}<b>${isCentre(i)?"CACT · ":""}${labels[type].toUpperCase()} · ${labels[zone].toUpperCase()}</b><h3>${name}</h3></button><button class="heart ${fav.has(i)?'active':''}" aria-label="${tr('Guardar','Save','Speichern')} ${name}" aria-pressed="${fav.has(i)}">${icon('heart')}</button>`
  card.firstChild.insertAdjacentHTML('beforeend',`<p>${places[i][3]}</p>`)
  card.firstChild.onclick=()=>openPlace(i)
  card.lastChild.onclick=()=>toggleFavorite(i)
  $('grid').append(card)
 })
 $('more').hidden=count<=limit
 $('more').textContent=expanded?tr('Ver menos','Show fewer','Weniger anzeigen'):tr('Ver los ','Show all ','Alle ')+count+tr(' lugares',' places',' Orte anzeigen')
 if(!count)$('grid').textContent=query?tr('Sin resultados. Prueba otra búsqueda o categoría.','No results. Try a different search or category.','Keine Treffer. Andere Suche oder Kategorie wählen.'):tr('Sin lugares guardados aquí. Pulsa ♡ para añadirlos.','Tap ♡ to save a place here.','Tippt auf ♡, um Orte zu speichern.')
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
 const visit=isCentre(i)?`<a class="visit" target="_blank" rel="noopener" href="https://www.cactlanzarote.com/es/visita/${cact[photos[i]]}">${tr('Planifica tu visita en CACT','Plan your CACT visit','CACT-Besuch planen')} ↗</a>`:''
 $('detail').scrollTop=0
 $('detail').innerHTML=`<button class="close" aria-label="${closeLabel}">×</button>${photo(i)}<b>${labels[zone]} · ${labels[type]}</b><h3>${name}</h3><a class="photo" href="${officialPhotos[i]}" target="_blank" rel="noopener noreferrer">${tr('Fuente','Source','Quelle')} · Turismo de Lanzarote${i===6?" / CACT Lanzarote":[1,3].includes(i)?" / Jeziel":""} ↗</a><p>${description}</p><a class="dark" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapLabel(i))}">Google Maps ↗</a>${visit}`
 $('detail').querySelector('button').onclick=()=>$('detail').close()
 const save=document.createElement('button')
 save.className='savePlace'
 function updateSave(){
  save.setAttribute('aria-pressed',fav.has(i))
  save.innerHTML=icon('heart')+(fav.has(i)?tr('Guardado','Saved','Gespeichert'):tr('Guardar','Save','Speichern'))
 }
 updateSave()
 save.onclick=()=>{toggleFavorite(i);updateSave()}
 $('detail').querySelector('.dark').after(save)
 $('detail').showModal()
}
function showPlaces(filter='Todo',saved=false){
 onlySaved=saved;category=filter;expanded=false;$('find').value='';render();$('places').scrollIntoView()
}
$('saved').onclick=()=>showPlaces('Todo',true)
$('explore').onclick=()=>showPlaces()
$('find').oninput=()=>{expanded=false;render()}
$('more').onclick=()=>{expanded=!expanded;render();if(!expanded)$('places').scrollIntoView()}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
render()
function answer(question){
 const q=normalize(question)
 const alias = /montanas? del fuego|islote de hilario/.test(q)?'timanfaya':/miac/.test(q)?'castillo':null
 const direct=alias?photos.indexOf(alias):places.findIndex(([name])=>q.includes(normalize(name.replace('Playa de ',''))))
 const centres=/\bcacts?\b|centros (turisticos|de arte|de turismo)/.test(q)
 if(/guagua|autobus|airport|flughafen|aeropuerto|\bbus\b/.test(q))return [practical[0][2]]
 if(/mercadillo|market|markt/.test(q))return [tr('Haría suele celebrar su mercado los sábados y Teguise los domingos. Id por la mañana y confirmad las fechas antes de salir.','Usually on Saturday mornings in Haría and Sunday mornings in Teguise. Check dates before you go.','Meist samstagvormittags in Haría und sonntagvormittags in Teguise. Prüft vorher die Termine.'),[photos.indexOf('haria'),2]]
 if(/graciosa/.test(q)&&direct<0)return [places[photos.indexOf('graciosa')][3],[photos.indexOf('graciosa')]]
 if(direct>=14)return [places[direct][3],[direct]]
 if(/sin coche|a pie|without a car|on foot|ohne auto|zu fuss|zu fuß/.test(q))return [tr('Empezad en la avenida de las Playas, bajad a Playa Grande y seguid al oeste hasta Playa Chica.','Start on Avenida de las Playas, head to Playa Grande and walk west to Playa Chica.','Beginnt auf der Avenida de las Playas, geht zur Playa Grande und weiter nach Westen zur Playa Chica.'),[16,14,15]]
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
 const words=['uno one ein','dos two zwei','tres three drei','cuatro four vier','cinco five funf','seis six sechs','siete seven sieben']
 const duration=q.match(/\b(\d+|[a-z]+)[ -]+(?:dias?|days?|tage?n?)\b/)
 const days=duration?(Number(duration[1])||words.findIndex(group=>group.split(' ').includes(duration[1]))+1):0
 const planning=/itinerar|itinerary|reiseplan|recorrido|road trip|planific|organiza|recomiend|recommend|empfiehl|\brutas?\b|\btour\b|\btrip\b|que (ver|hacer)|what to do/.test(q)
 const mixed=planning&&/ruta|trip|tour|recorrido|planific|organiza|que hacer|what to do/.test(q)&&/atardecer|sunset|sonnenuntergang|puesta de(l)? sol|lluvia|viento|rain|wind|playa|beach|strand|gastronom/.test(q)
 return {days,priority:mixed||/itinerar|itinerary|reiseplan/.test(q)||days>1&&(planning||!isWeather(q)&&!/dentro de|in \d+ days|faltan/.test(q))}
}
function longerTrip(days){
 const stops=[
  [['chica','grande'],tr('Playa Chica temprano, paseo por Playa Grande y tapas en Taberna de Nino.','Start early at Playa Chica, walk along Playa Grande and try tapas at Taberna de Nino.','Früh zur Playa Chica, dann an der Playa Grande entlang und Tapas in der Taberna de Nino.')],
  [['cueva','jameos','arrieta'],tr('Reservad la Cueva de los Verdes, visitad Jameos del Agua y probad pescado en Arrieta.','Book Cueva de los Verdes, visit Jameos del Agua and try fish in Arrieta.','Cueva de los Verdes reservieren, Jameos del Agua besuchen und Fisch in Arrieta probieren.')],
  [['timanfaya','janubio','golfo'],tr('Timanfaya por la mañana, Salinas de Janubio y atardecer con cena en El Golfo.','Timanfaya in the morning, Salinas de Janubio, then sunset and dinner in El Golfo.','Vormittags Timanfaya, dann Salinas de Janubio und Abendessen zum Sonnenuntergang in El Golfo.')],
  [['papagayo','dorada'],tr('Papagayo a primera hora para evitar aglomeraciones. Comed en Playa Blanca y pasead por Playa Dorada.','Beat the crowds at Papagayo, have lunch in Playa Blanca and stroll along Playa Dorada.','Früh nach Papagayo, Mittagessen in Playa Blanca und Spaziergang an der Playa Dorada.')],
  [['teguise','famara'],tr('Brunch en Esquina Teguise y paseo por la villa. Termina el día viendo el atardecer en Famara.','Brunch at Esquina Teguise and a walk through town. Catch sunset at Famara.','Brunch im Esquina Teguise und Altstadtbummel. Sonnenuntergang in Famara.')],
  [['fundacion','castillo','charco'],'Fundación César Manrique → Castillo de San José → Charco de San Ginés · Katu Taberna'],
  [['haria','mirador','blanco'],'Haría → Mirador del Río → Caletón Blanco']
 ].slice(0,days)
 return [tr('Desde Gacomar · con coche desde el segundo día','From Gacomar · car from day two','Ab Gacomar · Auto ab Tag zwei')+'\n\n'+stops.map(([,text],i)=>tr('Día','Day','Tag')+' '+(i+1)+' · '+text).join('\n\n'),stops.map(([slugs])=>photos.indexOf(slugs[0]))]
}
function guideReply(q){
 const {days,priority}=tripRequest(q)
 if(priority&&days>=4&&days<=7)return message(...longerTrip(days))
 if(priority&&days>=1&&days<=3)return message(...islandTrip(days))
 if(!showAtlasAnswer(q)&&!showDiningAnswer(q))message(...answer(q))
}
function ask(q){
 if(luaBusy)return
 if(!$('chat').open)$('chat').showModal()
 if(q){
  message(q,[],true)
  if(tripRequest(q).priority){
   if(luaEnabled())askLua(q)
   else guideReply(q)
  }
  else if(/atardecer|puesta (de|del) sol|pone el sol|ocaso|sunset|sun go down|sonnenuntergang|sonne unter/.test(normalize(q)))return sunsetAnswer(q)
  else if(/que (hacemos|hacer|puedo hacer) hoy|plan(es)? (de |para )?hoy|what.*do today|today.s plan|heute (machen|unternehmen)|was machen wir heute/.test(normalize(q)))suggestToday()
  else if(isWeather(q)) showWeather(q)
  else if(luaEnabled())askLua(q)
  else guideReply(q)
 }
 $('chat').querySelector('input').focus()
}
message(tr('¡Hola! Soy Lúa. Pregúntame por Gacomar, las playas, las rutas o el tiempo.','Hi, I’m Lúa. Ask me about Gacomar, beaches, trips or the weather.','Hallo, ich bin Lúa. Fragt mich nach Gacomar, Stränden, Ausflügen oder dem Wetter.'))
$('talk').onclick=()=>ask()
$('chat').querySelector('button').onclick=()=>$('chat').close()
for(const button of $('ideas').children)button.onclick=()=>ask(button.textContent)
for(const form of document.forms)form.onsubmit=e=>{
 e.preventDefault()
 const input=form.querySelector('input')
 ask(input.value.trim())
 input.value=''
}
