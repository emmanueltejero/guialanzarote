const routesTitle=tr('Rutas','Day trips','Touren')
const foodTitle=tr('Dónde comer','Where to eat','Essen gehen')
$('routesNav').textContent=routesTitle
$('foodNav').textContent=foodTitle
$('find').placeholder=tr('Buscar lugar o actividad','Find a place or activity','Ort oder Aktivität suchen')
$('find').setAttribute('aria-label',$('find').placeholder)
$('find').before(document.createRange().createContextualFragment(icon('search')))
const hero=document.querySelector('.hero')
hero.querySelector('h1').innerHTML=tr('Vive','Explore','Erlebt')+' <i>Lanzarote</i>'
hero.querySelector('b').innerHTML=icon('map-pin')+' Puerto del Carmen · Gacomar'
hero.querySelector('form span').innerHTML=icon('sparkles')
hero.querySelector('form button').innerHTML=icon('arrow-right')
hero.querySelector('input').placeholder=tr('Pregunta a Lúa qué hacer hoy…','Ask Lúa what to do today…','Frag Lúa nach Tipps für heute …')
$('forecast').querySelector('span').innerHTML=icon('sun')
const slides=[
 ['avenida','Puerto del Carmen'],
 ['risco','Risco de Famara'],
 ['olas','Playa de Famara'],
 ['pool',tr('Piscina de Gacomar','Gacomar pool','Pool im Gacomar')]
]
let position=0
function slide(delta){
 position=(position+delta+slides.length)%slides.length
 const [slug,label]=slides[position]
 hero.style.setProperty('--photo',`url("${slug==='pool'?'gacomar/30':'fotos/'+slug}.webp")`)
 $('location').innerHTML=icon('camera')+label
 $('location').href=sources[slug]||'https://www.airbnb.es/rooms/39251557'
 $('location').title=sources[slug]?'Turismo de Lanzarote':'Airbnb'
 $('counter').textContent='0'+(position+1)+' / 04'
}
for(const [id,delta,label] of [['prev',-1,tr('Anterior','Previous','Zurück')],['next',1,tr('Siguiente','Next','Weiter')]]){
 $(id).onclick=()=>slide(delta)
 $(id).innerHTML=icon(delta>0?'arrow-right':'arrow-left')
 $(id).setAttribute('aria-label',label)
}
slide(0)

const jumps=[
 ['house',tr('Mi estancia','My stay','Aufenthalt'),()=>$('guest').scrollIntoView()],
 ['footprints',tr('Cerca de aquí','Nearby','In der Nähe'),()=>showPlaces('Puerto')],
 ['waves',labels.Playas,()=>showPlaces('Playas')],
 ['mountain',tr('Volcanes','Volcanoes','Vulkane'),()=>showPlaces('Naturaleza')],
 ['utensils',foodTitle,()=>$('food').scrollIntoView()],
 ['map',tr('Los 7 CACT','7 CACT sites','7 CACT-Ziele'),()=>showPlaces('CACT')]
]
for(const [symbol,title,action] of jumps){
 const button=document.createElement('button')
 button.innerHTML=icon(symbol)+title
 button.onclick=action
 $('shortcuts').append(button)
}
const modes={
 walk:tr('A pie','On foot','Zu Fuß'),
 drive:tr('En coche','By car','Mit Auto')
}
const northTour={
 title:tr('Cueva de los Verdes y el norte','Cueva de los Verdes and the north','Cueva de los Verdes und der Norden'),
 mode:'drive',duration:'9–10 h',fullDay:true,image:'cueva',
 tip:tr('Salid de Puerto del Carmen sobre las 09:00. Reservad la Cueva online y llegad 15 minutos antes del turno. La visita guiada dura unos 50 minutos. Después, Jameos del Agua, almuerzo en Arrieta y vistas desde el Mirador del Río. Pasead por Haría antes de volver sobre las 18:30.',
 'Leave Puerto del Carmen around 09:00. Book the cave online and arrive 15 minutes before your slot. The guided tour lasts about 50 minutes. Continue to Jameos del Agua, lunch in Arrieta and views from Mirador del Río. Walk around Haría before returning around 18:30.',
 'Fahrt gegen 09:00 Uhr in Puerto del Carmen los. Bucht die Höhle online und seid 15 Minuten vor dem Termin da. Die Führung dauert etwa 50 Minuten. Danach folgen Jameos del Agua, Mittagessen in Arrieta und der Mirador del Río. Spaziert durch Haría und plant die Rückkehr gegen 18:30 Uhr.'),
 stops:[['cueva','10:00'],['jameos','11:30'],['arrieta','13:30'],['mirador','15:30'],['haria','17:00']]
}
const tours=[
 {title:tr('Del volcán al océano','From volcano to ocean','Vom Vulkan zum Meer'),mode:'drive',duration:'6–8 h',fullDay:true,image:'timanfaya',
 tip:tr('Consultad las entradas a Timanfaya antes de salir. Dejad tiempo para comer en El Golfo y reservad la luz de la tarde para las salinas.','Check Timanfaya admission first. Allow time for lunch in El Golfo and save the afternoon light for the salt pans.','Prüft vorher den Eintritt für Timanfaya. Plant ein Mittagessen in El Golfo ein und besucht die Salinen im Nachmittagslicht.'),
 stops:[['timanfaya','09:30'],['golfo','12:30'],['hervideros','14:30'],['janubio','16:00']]},
 {title:tr('La costa de Puerto del Carmen','Puerto del Carmen on foot','Puerto del Carmen zu Fuß'),mode:'walk',duration:'2–3 h',image:'grande',
 tip:tr('Empezad en la avenida, a la altura del número 51, con un café. Caminad hacia el oeste. Para volver, deshaced el camino por el paseo.','Start with coffee near number 51 on the seafront. Walk west and return along the promenade.','Startet mit einem Kaffee bei Hausnummer 51 an der Promenade. Geht nach Westen und auf demselben Weg zurück.'),
 stops:[['avenida','09:00'],['grande','09:30'],['chica','11:00']]},
 northTour,
 {title:tr('El norte de César Manrique','Manrique’s northern coast','Manriques Norden'),mode:'drive',duration:'6–8 h',fullDay:true,image:'jameos',
 tip:tr('Ajustad los horarios a las entradas. Si el risco está cubierto, cambiad el mirador por un paseo por Punta Mujeres.','Plan around admission times. If clouds hide the cliffs, swap the viewpoint for a walk through Punta Mujeres.','Richtet euch nach den Einlasszeiten. Bei tiefen Wolken ist Punta Mujeres eine Alternative zum Aussichtspunkt.'),
 stops:[['cactus','10:00'],['jameos','11:45'],['arrieta','13:30'],['mirador','16:00']]},
 {title:tr('Entre cráteres y viñedos','Craters and vineyards','Krater und Weinberge'),mode:'drive',duration:'3–4 h',image:'geria',
 tip:tr('Salid antes del calor y llevad agua. Reservad la bodega para después del paseo. Quien conduce no debe beber.','Start before the heat and bring water. Book a winery after the walk. The driver should skip the tasting.','Startet vor der Mittagshitze mit Wasser im Gepäck. Reserviert danach ein Weingut. Wer fährt, trinkt keinen Alkohol.'),
 stops:[['cuervo','09:00'],['geria','11:00'],['yaiza','12:30']]},
 {title:tr('Un paseo hasta Matagorda','A walk to Matagorda','Spaziergang nach Matagorda'),mode:'walk',duration:'2–3 h',image:'matagorda',
 tip:tr('Id hacia el este por el paseo marítimo. Si empieza a soplar el viento, acortad la vuelta en Los Pocillos.','Follow the promenade east. If the wind picks up, turn back at Los Pocillos.','Folgt der Promenade nach Osten. Bei starkem Wind kehrt schon in Los Pocillos um.'),
 stops:[['grande','16:00'],['pocillos','17:00'],['matagorda','18:00']]},
 {title:tr('Pueblos y atardecer en Famara','Villages and a Famara sunset','Dörfer und Abendlicht in Famara'),mode:'drive',duration:'6–8 h',fullDay:true,image:'olas',
 tip:tr('El domingo podéis empezar antes para el mercadillo de Teguise. Adaptad la última parada a la puesta de sol y llevad una chaqueta.','On Sunday start early for Teguise market. Time your last stop for sunset and take a jacket.','Sonntags lohnt ein früher Start zum Markt in Teguise. Plant Famara zum Sonnenuntergang ein und nehmt eine Jacke mit.'),
 stops:[['teguise','11:00'],['haria','13:30'],['famara','17:00']]}
]
const routeFilters=[tr('Todas','All','Alle'),tr('Sin coche','No car','Ohne Auto'),tr('Medio día','Half day','Halber Tag'),tr('Día completo','Full day','Ganzer Tag')]
const getStops=tour=>tour.stops.map(([slug])=>photos.indexOf(slug))
const shortTour=tour=>!tour.fullDay
$('plans').innerHTML=`<div class="titleRow"><div><b>${tr('Desde Gacomar','From Gacomar','Ab Gacomar')}</b>
<h2>${tr('¿Qué hacemos hoy?','What shall we do today?','Was machen wir heute?')}</h2></div><div id="routeFilters"></div></div>
<div id="tourList"></div><button class="outline" id="allTours"></button>`
let activeFilter=0,allTours=false
function renderTours(){
 const shown=tours.filter(t=>[true,t.mode==='walk',shortTour(t),!shortTour(t)][activeFilter])
 $('routeFilters').replaceChildren()
 routeFilters.forEach((text,i)=>{
  const button=document.createElement('button')
  button.textContent=text
  button.setAttribute('aria-pressed',activeFilter===i)
  button.onclick=()=>{activeFilter=i;allTours=false;renderTours()}
  $('routeFilters').append(button)
 })
 $('tourList').replaceChildren()
 for(const tour of shown.slice(0,allTours?shown.length:3)){
  const card=document.createElement('button')
  card.className='tour'
  card.innerHTML=`<img loading="lazy" src="fotos/${tour.image}.webp" alt="">
  <small>${icon('clock')}${tour.duration}</small>
  <div><b>${icon(tour.mode==='walk'?'footprints':'car')}${modes[tour.mode]} · ${tour.stops.length} ${tr('paradas','stops','Stopps')}</b>
  <h3>${tour.title}</h3></div>${icon('arrow-right')}`
  card.onclick=()=>openTour(tour)
  $('tourList').append(card)
 }
 $('allTours').hidden=shown.length<=3
 $('allTours').innerHTML=(allTours?tr('Ver menos','Show fewer','Weniger anzeigen'):tr(`Ver las ${shown.length} rutas`,`See all ${shown.length} routes`,`Alle ${shown.length} Touren`))+icon(allTours?'arrow-up':'chevron-down')
}
$('allTours').onclick=()=>{allTours=!allTours;renderTours();if(!allTours)$('plans').scrollIntoView()}
function openTour(tour){
 const panel=$('journey')
 const stops=getStops(tour)
 const home='Puerto del Carmen, Lanzarote'
 const points=stops.map(mapLabel)
 if(tour.mode==='drive')points.unshift(home)
 // Split at lunch to keep each leg within the mobile Maps waypoint limit.
 const legs=tour===northTour?[points.slice(0,4),[...points.slice(3),home]]:[points]
 const maps=legs.map((leg,i)=>{
  const route=new URLSearchParams({api:1,origin:leg[0],destination:leg.at(-1),waypoints:leg.slice(1,-1).join('|'),travelmode:tour.mode==='drive'?'driving':'walking'})
  const label=legs.length===1?tr('Abrir ruta','Open route','Route öffnen'):i===0?tr('Hasta Arrieta','To Arrieta','Bis Arrieta'):tr('Desde Arrieta y vuelta','From Arrieta and back','Ab Arrieta und zurück')
  return `<a class="dark" href="https://www.google.com/maps/dir/?${route}" target="_blank" rel="noopener">${label} · Google Maps ↗</a>`
 }).join('')
 panel.innerHTML=`<button class="close" aria-label="${closeLabel}">×</button>
 <b>${modes[tour.mode]} · ${tour.duration}</b><h3>${tour.title}</h3><p>${tour.tip}</p>
 ${tour===northTour?`<p><a href="https://www.cactlanzarote.com/es/visita/cueva-de-los-verdes" target="_blank" rel="noopener">${tr('Entradas para la Cueva','Cave tickets','Tickets für die Höhle')} ↗</a></p>`:''}
 <small>${tr('Horario orientativo · Pulsa cada parada para ver su ficha','Suggested times · Tap a stop to see details','Zeitvorschlag · Für Details auf den Stopp tippen')}</small>
 <div class="schedule">${stops.map((id,j)=>`<button><time>${tour.stops[j][1]}</time>${photo(id)}${places[id][0]}${icon('chevron-right')}</button>`).join('')}</div>
 ${maps}`
 panel.querySelector('.close').onclick=()=>panel.close()
 panel.querySelectorAll('.schedule button').forEach((b,j)=>b.onclick=()=>openPlace(stops[j]))
 panel.showModal()
 panel.scrollTop=0
}
renderTours()
function openNorthLink(){
 if(location.hash==='#cueva')openTour(northTour)
}
window.addEventListener('hashchange',openNorthLink)
$('journey').addEventListener('close',()=>{
 if(location.hash==='#cueva')history.replaceState(null,'',location.pathname+location.search)
})
openNorthLink()

function islandTrip(days){
 const north=getStops(northTour)
 const trips=[[0,5],north,[1,7]].slice(0,days)
 const text=tr('Día','Day','Tag')
 return [trips.map((ids,i)=>text+' '+(i+1)+' · '+ids.map(id=>places[id][0]).join(' → ')).join('\n')+(days>1?'\n\n'+northTour.tip:''),trips.flat()]
}

const foodCards=[
 ['desayuno','El Kiosko','Avenida de las Playas, 51',tr('Una pausa en el paseo','A seafront break','Pause am Meer'),tr('Una parada para tomar algo entre la avenida y la playa. Preguntad por el café con leche y leche, con un toque de leche condensada.','Stop for a drink by the beach. Ask about a café con leche y leche, a coffee sweetened with condensed milk.','Eine Pause am Strand. Probiert einen Café con leche y leche, Kaffee mit Milch und süßer Kondensmilch.')],
 ['pescado','Puerto Bahía','Avenida del Varadero, 6',tr('Pescado junto al puerto','Fish by the harbour','Fisch am Hafen'),tr('Tras el paseo por el casco antiguo, preguntad por la pesca del día y comprobad si el precio es por pieza o por peso.','After an old town walk, ask for the catch of the day and check whether it is priced by weight or by the piece.','Fragt nach dem Altstadtbummel nach dem Tagesfang und ob der Preis pro Stück oder nach Gewicht gilt.')],
 ['mojo','La Cascada Puerto','Calle Roque Nublo, 3',tr('Una cena para compartir','Dinner to share','Gemeinsames Abendessen'),tr('Si os apetece carne, mirad las opciones a la brasa. Para acompañar, buscad papas arrugadas con mojo rojo y verde.','For meat lovers, check the grill selection. Look for papas arrugadas with red and green mojo on the side.','Für Fleischliebhaber lohnt sich ein Blick auf die Grillkarte. Dazu passen Papas arrugadas mit rotem und grünem Mojo.')],
 ['vinos','La Geria','La Geria, Lanzarote',tr('Malvasía y queso de cabra','Malvasía and goat’s cheese','Malvasía und Ziegenkäse'),tr('Fuera de Puerto del Carmen, buscad una bodega que ofrezca visitas y maridajes. Reservad la cata y organizad el regreso sin conducir.','Outside Puerto del Carmen, look for a winery with tours and pairings. Book ahead and arrange a ride home.','Sucht außerhalb von Puerto del Carmen ein Weingut mit Führung und Käseprobe. Reserviert und organisiert eine Rückfahrt ohne Auto.')]
]
$('food').innerHTML=`<b>Puerto del Carmen · La Geria</b><h2>${foodTitle}</h2><p>${tr('Ideas para pedir. Consultad la carta y los horarios antes de ir. Las imágenes ilustran la cocina de la isla.','Ideas for what to order. Check menus and opening hours before visiting. Photos illustrate island cuisine.','Ideen zum Bestellen. Prüft vorher Speisekarte und Öffnungszeiten. Die Fotos zeigen Beispiele der Inselküche.')}</p>
<div class="meals">${foodCards.map(([slug,name,address,subtitle,body])=>`<article>
<a class="dish" href="${sources[slug]}" target="_blank" rel="noopener"><img src="fotos/${slug}.webp" alt="${subtitle}" loading="lazy"></a>
<div><b>${subtitle}</b><h3>${name}</h3><p>${body}</p>
<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(slug==='vinos'?'Bodegas La Geria Lanzarote':name+', '+address+', Puerto del Carmen')}">${icon('map-pin')}${address} ↗</a></div></article>`).join('')}</div>
<a class="source" href="https://turismolanzarote.com/restaurantes-en-lanzarote/" target="_blank" rel="noopener">${tr('Directorio de restaurantes','Restaurant directory','Restaurantverzeichnis')} · Turismo de Lanzarote ↗</a>`

// Keep stops in route order independently of the catalogue and its filters.
let itinerary=JSON.parse(localStorage.getItem('itinerary')||'null')
let transport='driving'
function renderPlanner(){
 const planner=$('planner')
 const available=[...fav].filter(i=>places[i] && photos[i]!=='graciosa')
 itinerary=(itinerary||available.slice(0,4)).filter(i=>available.includes(i))
 localStorage.setItem('itinerary',JSON.stringify(itinerary))
 planner.innerHTML=`<button id="backList">${icon('arrow-left')}${tr('Todos los lugares','All places','Alle Orte')}</button>`
 $('backList').onclick=()=>showPlaces()
 if(!available.length && !fav.size){itinerary=null;localStorage.removeItem('itinerary');return}
 const box=document.createElement('div')
 box.className='custom'
 box.innerHTML=`<h3>${tr('Mi ruta','My route','Meine Route')}</h3>
 <p>${tr('Ordena hasta cuatro paradas. Google Maps calculará la ruta desde tu ubicación.', 'Order up to four stops. Google Maps will calculate a route from your location.', 'Wählt bis zu vier Stopps. Google Maps berechnet die Route ab eurem Standort.')}</p>`
 if([...fav].some(i=>photos[i]==='graciosa'))box.insertAdjacentHTML('beforeend',`<p>${tr('Caleta de Sebo se visita en ferry desde Órzola y se planifica por separado.','Plan Caleta de Sebo separately by ferry from Órzola.','Plant Caleta de Sebo separat mit der Fähre ab Órzola.')}</p>`)
 const control=(parent,label,content,action)=>{
  const button=document.createElement('button')
  button.setAttribute('aria-label',label)
  button.innerHTML=content
  button.onclick=()=>{action();renderPlanner()}
  parent.append(button)
  return button
 }
 itinerary.forEach((id,index)=>{
  const row=document.createElement('div')
  row.className='stop'
  const name=places[id][0]
  row.innerHTML=`<div>${index+1}. ${name}</div>`
  function move(delta){
   itinerary.splice(index,1)
   itinerary.splice(index+delta,0,id)
  }
  control(row,tr('Subir','Move up','Nach oben')+' '+name,icon('arrow-up'),()=>move(-1)).disabled=index===0
  control(row,tr('Bajar','Move down','Nach unten')+' '+name,icon('arrow-up'),()=>move(1)).disabled=index===itinerary.length-1
  control(row,tr('Quitar','Remove','Entfernen')+' '+name,icon('x'),()=>itinerary.splice(index,1))
  box.append(row)
 })
 for(const id of available){
  if(itinerary.length===4||itinerary.includes(id))continue
  const label='+ '+places[id][0]
  control(box,label,label,()=>itinerary.push(id)).className='addStop'
 }
 if(itinerary.length){
  const row=document.createElement('div')
  row.className='transport'
  for(const [key,title] of [['driving',modes.drive],['walking',modes.walk]]){
   control(row,title,title,()=>transport=key).setAttribute('aria-pressed',transport===key)
  }
  const route=new URLSearchParams({api:1,destination:mapLabel(itinerary.at(-1)),travelmode:transport})
  if(itinerary.length>1)route.set('waypoints',itinerary.slice(0,-1).map(mapLabel).join('|'))
  row.insertAdjacentHTML('beforeend',`<a class="dark" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?${route}">Google Maps ↗</a>`)
  box.append(row)
 }
 planner.append(box)
}

const practical=[
 ['bus',tr('Moverse en guagua','Island buses','Mit dem Bus'),
 tr('En la isla se llama guagua al autobús. Para el aeropuerto, buscad las líneas 161 y 261 y comprobad cuál circula el día del viaje. Revisad la parada y el sentido antes de salir.','Locals call the bus a guagua. For the airport, look up routes 161 and 261 and check which runs on your travel day. Confirm the stop and direction before setting out.','Die Busse heißen hier Guaguas. Prüft für den Flughafen, welche der Linien 161 und 261 an eurem Reisetag fährt. Achtet auf Haltestelle und Fahrtrichtung.'),
 'https://www.arrecifebus.com/index.php?lang=es',tr('Líneas y horarios','Routes and times','Linien und Fahrpläne')],
 ['shopping-basket',tr('Días de mercado','Market mornings','Markttage'),
 tr('Sábado en Haría para buscar artesanía, domingo en Teguise para recorrer los puestos del casco histórico. Id por la mañana y verificad el calendario si coincide con un festivo.','Try Haría on Saturday for crafts or Teguise on Sunday for stalls along the old streets. Go in the morning and check for holiday changes.','Samstags gibt es in Haría Kunsthandwerk und sonntags Marktstände in der Altstadt von Teguise. Kommt vormittags und prüft Änderungen an Feiertagen.'),
 'https://turismolanzarote.com/que-hacer/ocio-y-tiempo-libre/compras-y-mercadillos/',tr('Consultar mercados','Find markets','Märkte ansehen')],
 ['waves',tr('Cruzar a La Graciosa','Ferry to La Graciosa','Fähre nach La Graciosa'),
 tr('Reservad el día completo. El barco sale de Órzola, en el extremo norte. Comprobad el estado del mar y la última salida de Caleta de Sebo antes de organizar la vuelta.','Allow a full day. The ferry leaves from Órzola in the far north. Check sea conditions and the last boat from Caleta de Sebo before planning the return.','Plant einen ganzen Tag ein. Die Fähre fährt ab Órzola im Norden. Prüft Seegang und letzte Abfahrt von Caleta de Sebo für die Rückfahrt.'),
 'https://turismolanzarote.com/transporte-maritimo/',tr('Ver navieras','Ferry companies','Reedereien')]
]
$('food').insertAdjacentHTML('afterend',`<section class="block" id="practical"><b>Lanzarote</b><h2>${tr('Antes de salir','Before heading out','Vor dem Ausflug')}</h2><div class="travel">${practical.map(([symbol,title,body,url,label])=>`<article>${icon(symbol)}<h3>${title}</h3><p>${body}</p><a href="${url}" rel="noopener" target="_blank">${label} ↗</a></article>`).join('')}</div></section>`)
$('food').style.paddingBottom='0'
