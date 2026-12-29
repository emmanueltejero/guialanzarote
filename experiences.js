const experiences=$('experiencias')
const tourism='https://turismolanzarote.com/'
const experienceLabels={
 mercados:tr('Mercadillos','Markets','Märkte'),
 bodegas:tr('Bodegas','Wineries','Weingüter'),
 excursiones:tr('Excursiones','Day trips','Ausflüge')
}
// Regular weekly schedules from the individual Turismo Lanzarote listings.
const islandMarkets=[
 ['Puerto Calero',[2,5],'09:00–14:00','Paseo de Puerto Calero','mercadillo-de-puerto-calero'],
 ['Costa Teguise · '+tr('Agrícola','Produce','Bauernmarkt'),[2],'09:00–14:00','Pueblo Marinero, Costa Teguise','mercado-agricola-de-costa-teguise'],
 ['Marina Rubicón',[3,6],'09:00–14:00','Marina Rubicón, Playa Blanca','mercadillo-marina-rubicon'],
 ['Costa Teguise',[3,5],'17:00–20:00','Pueblo Marinero, Costa Teguise','mercadillo-de-costa-teguise'],
 ['Arrecife',[6],'09:00–12:00','Plaza de Las Palmas, Arrecife','mercadillo-turistico-artesanal-de-arrecife'],
 ['Haría',[6],'09:00–14:30','Plaza León y Castillo, Haría','mercado-tradicional-de-haria'],
 ['Uga',[6,0],'09:00–14:00','Iglesia de Uga','mercadillo-de-uga'],
 ['Villa de Teguise',[0],'09:00–14:00','Casco histórico de Teguise','mercadillo-de-la-villa-de-teguise'],
 ['Tinajo',[0],'09:00–14:00','Iglesia de Los Dolores, Mancha Blanca','mercado-agricola-de-tinajo']
]
const experienceOptions={
 bodegas:[
  ['Bodegas La Geria','La Geria · Yaiza','www.lageria.com','928173178',
   tr('Descubre cómo los muros de piedra protegen las cepas del viento. Pregunta por la visita al viñedo.','See how stone walls shelter the vines from the wind. Ask about vineyard visits.','Entdecke den Windschutz aus Lavasteinen. Frage nach einer Führung durch den Weinberg.')],
  ['Bodegas Rubicón','La Geria · Yaiza','bodegasrubicon.com','928173708',
   tr('Frente a La Geria, combina una visita a la antigua finca con un almuerzo. Consulta la carta y reserva mesa.','Across from La Geria, pair a visit to the historic estate with lunch. Check the menu and book a table.','Gegenüber von La Geria lässt sich der Besuch des historischen Guts mit einem Mittagessen verbinden. Tisch reservieren.')],
  ['El Grifo','El Islote · San Bartolomé','elgrifo.com','928524036',
   tr('Explora el Museo del Vino y sus antiguas prensas. Pregunta qué visitas incluyen una cata de malvasía.','Explore the wine museum and its old presses. Ask which visits include a Malvasía tasting.','Entdecke die alten Pressen im Weinmuseum. Frage nach Führungen mit Malvasía-Verkostung.')]
 ],
 excursiones:[
  [tr('Delfines y otros cetáceos','Dolphins and whales','Delfine und Wale'),'Waverider Rib Experience','www.waveriderlanzarote.com','672969852',
   tr('Los avistamientos dependen de la fauna y del mar. Confirma el puerto y las restricciones para menores antes de salir.','Sightings depend on wildlife and sea conditions. Check the harbour and age restrictions.','Sichtungen hängen von Tieren und Seegang ab. Hafen und Altersgrenzen vorab klären.'),'sea',/delfin|cetace|dolphin|whale|waverider|wale\b/],
  ['Ferry · Fuerteventura','Fred. Olsen Express · Playa Blanca → Corralejo','www.fredolsen.es',null,
   tr('Pasea por el casco antiguo de Corralejo. Reserva la vuelta y comprueba la documentación. Si llevas coche de alquiler, pide autorización.','Walk around Corralejo old town. Book the return and check ID requirements. Get permission before taking a hire car.','Erkunde die Altstadt von Corralejo. Rückfahrt buchen und Ausweise prüfen. Für Mietwagen vorher eine Genehmigung einholen.'),'islands',/fuerteventura|corralejo|fred.? olsen/],
  [tr('Senderismo guiado','Guided hiking','Geführte Wanderung'),'Guía en Lanzarote','guiaenlanzarote.com/es','681801727',
   tr('Pregunta por rutas entre volcanes y elige según desnivel, distancia y edad del grupo. Lleva agua, protección solar y calzado cerrado.','Ask about volcanic trails, elevation gain, distance and suitable ages. Bring water, sun protection and closed shoes.','Frage nach Vulkanwanderungen, Höhenmetern, Strecke und Mindestalter. Wasser, Sonnenschutz und feste Schuhe mitnehmen.'),'land',/senderismo|hiking|trekking|wanderung/],
  ['Ferry · La Graciosa','Biosfera Express · Órzola → Caleta de Sebo','biosferaexpress.com','928842585',
   tr('Para ir por libre, cruza desde Órzola y explora Caleta de Sebo a pie. Comprueba la última salida de regreso antes de alejarte del puerto.','Sail from Órzola and explore Caleta de Sebo on foot. Check the last return sailing before leaving the harbour.','Ab Órzola übersetzen und Caleta de Sebo zu Fuß entdecken. Vor dem Losgehen die letzte Rückfahrt prüfen.'),'islands',/graciosa|biosfera express|caleta de sebo/],
  [tr('Parasailing y motos de agua','Parasailing and jet skis','Parasailing und Jetski'),'Paracraft · Puerto del Carmen / Marina Rubicón','watersports-lanzarote.com/es','619068680',
   tr('Elige la base más cercana y confirma edad mínima, seguro y condiciones del mar antes de reservar.','Choose the closest base and check minimum age, insurance and sea conditions before booking.','Wähle die nächste Station und prüfe Mindestalter, Versicherung und Seegang vor der Buchung.'),'sea',/parasail|parascending|motos? de agua|jet ?ski|paracraft/],
  [tr('Excursión privada','Private tour','Privater Ausflug'),'Lanzarote Experience Tours','www.lanzaroteexperiencetours.com','646080585',
   tr('Propón tus paradas y pide un presupuesto que detalle recogida en Puerto del Carmen, idioma, entradas y regreso.','Suggest stops and request a quote covering Puerto del Carmen pickup, language, admission and return.','Wunschziele nennen und nach Abholung in Puerto del Carmen, Sprache, Eintritten und Rückfahrt fragen.'),'land',/excursion privada|private tour|privater ausflug/],
  ['Catlanza','Puerto Calero · Papagayo','www.catlanza.com','928513022',
   tr('Navega en catamarán hacia la costa de Papagayo. Confirma la salida y qué incluye la comida.','Sail by catamaran towards Papagayo. Confirm departure and what the meal includes.','Mit dem Katamaran Richtung Papagayo. Abfahrt und Verpflegung bestätigen lassen.'),'sea',/catlanza|catamaran|katamaran/],
  ['Líneas Romero','Órzola · La Graciosa','www.lineasromero.com','928842055',
   tr('Cruza a La Graciosa y recorre su costa en catamarán. Comprueba si el billete incluye el ferry de vuelta.','Cross to La Graciosa and explore its coast by catamaran. Check whether the return ferry is included.','Erkunde die Küste von La Graciosa per Katamaran. Prüfe, ob die Rückfahrt mit der Fähre enthalten ist.'),'islands',/lineas romero|graciosa|catamaran|katamaran/],
  ['Submarine Safaris','Puerto Calero','www.submarinesafaris.com','928512898',
   tr('Observa el fondo marino desde un submarino. Calcula una hora con el embarque y consulta la edad mínima.','Explore underwater from a submarine. Allow an hour including boarding and check the minimum age.','Im U-Boot die Unterwasserwelt entdecken. Eine Stunde inklusive Einstieg einplanen und Mindestalter prüfen.'),'sea',/submarino|submarine|u-boot/]
 ]
}
const dayNames=[0,1,2,3,4,5,6].map(d=>new Intl.DateTimeFormat(lang,{weekday:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2024,0,7+d))))
const canaryWeekday=()=>new Date(localDay()+'T12:00Z').getUTCDay()
const exploreLink=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`
const experienceMap=label=>exploreLink('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(label+', Lanzarote'),'Google Maps')
for(const [group,options] of Object.entries(experienceOptions)){
 for(const [name,area,site,phone] of options){
  const links=exploreLink('https://'+site+'/',tr('Visitas y reservas','Tours & booking','Touren & Buchung'))+
   (phone?`<a href="tel:+34${phone}">${tr('Llamar','Call','Anrufen')}</a>`:'')+(group==='bodegas'?experienceMap(name+', '+area):'')
  registerFavorite(group+'-'+site,name,experienceLabels[group],area,links)
 }
}
experiences.innerHTML=`<b>GACOMAR · LANZAROTE</b><h2>${tr('Experiencias en la isla','Island experiences','Erlebnisse auf der Insel')}</h2>
 <a class="agendaJump" href="/agenda/">${tr("Agenda de Lanzarote","Lanzarote events","Lanzarote-Kalender")} →</a>
<div id="experienceTabs">${Object.entries(experienceLabels).map(([key,title])=>`<button data-panel="${key}" aria-controls="experienceBody"><img src="fotos/${key}.webp" loading="lazy" alt="">${title}</button>`).join('')}</div>
<div id="experienceBody"></div>
<small>${exploreLink(tourism+'agenda-de-eventos/',tr('Agenda de eventos','Events calendar','Veranstaltungskalender'))} · ${tr('Fotos','Photos','Fotos')} © Turismo de Lanzarote</small>`
function dayMarkets(day){
 return islandMarkets.filter(([,days])=>day===-1||days.includes(day))
}
function marketCards(){
 const selected=Number($('marketDay').value)
 const day=selected===7?canaryWeekday():selected
 const list=dayMarkets(day)
 $('experienceCards').innerHTML=list.map(([name,days,time,place,slug])=>`<article>
 <b>${days.map(d=>dayNames[d]).join(' · ')}</b><h3>${name}</h3>
 <p>${time}<br>${place}</p><div class="experienceLinks">${experienceMap(place)}${exploreLink(tourism+'comercios/'+slug+'/',tr('Horarios','Hours','Zeiten'))}${shareWhatsApp(name,'market-'+slug)}</div></article>`).join('')||
 `<p>${tr('No tenemos mercadillos para ese día. Prueba otro día o consulta la agenda.','No markets listed for that day. Try another day or check the calendar.','Keine Märkte für diesen Tag gelistet. Wähle einen anderen Tag oder prüfe den Kalender.')}</p>`
}
function renderExperiences(key,day=-1){
 for(const b of $('experienceTabs').children)b.setAttribute('aria-pressed',b.dataset.panel===key)
 const body=$('experienceBody')
 if(key==='mercados'){
  body.innerHTML=`<div class="marketOptions"><select id="marketDay" aria-label="${tr('Día del mercado','Market day','Markttag')}">
  <option value="-1">${tr('Toda la semana','All week','Ganze Woche')}</option>
  <option value="7">${tr('Hoy','Today','Heute')} · ${dayNames[canaryWeekday()]}</option>
  ${[1,2,3,4,5,6,0].map(d=>`<option value="${d}">${dayNames[d]}</option>`).join('')}</select>
  ${tr('Horario habitual de Canarias. Confirma posibles cambios en festivos.','Regular Canary Islands hours. Check for holiday changes.','Übliche Zeiten auf den Kanaren. Änderungen an Feiertagen prüfen.')}</div>
  <div id="experienceCards" aria-live="polite"></div>`
  $('marketDay').value=day
  $('marketDay').onchange=marketCards
  marketCards()
  return
 }
 const wine=key==='bodegas'
 const tip=wine?tr('Reserva la visita con antelación. Si vais a catar, organizad el transporte. Quien conduce no bebe.','Book ahead. Arrange transport for tastings. Drivers should not drink.','Vorab reservieren und Heimfahrt planen. Wer fährt, trinkt keinen Alkohol.'):
 tr('Confirma el punto de encuentro y la política de cancelación por mal tiempo antes de reservar.','Confirm the meeting point and weather cancellation policy before booking.','Vor der Buchung Treffpunkt und Stornobedingungen bei schlechtem Wetter prüfen.')
 body.innerHTML=`<p>${tip}</p><div id="experienceCards">${experienceOptions[key].map(([name,area,site,phone,tip])=>`
 <article>${extraHeart(key+'-'+site)}<b>${area}</b><h3>${name}</h3><p>${tip}</p>
 <div class="experienceLinks">${extraCatalog.get(key+'-'+site).links}${shareWhatsApp(name,key+'-'+site)}</div></article>`).join('')}</div>`
 if(!wine){
  const filter=document.createElement('select')
  filter.id='outingFilter'
  filter.setAttribute('aria-label',experienceLabels.excursiones)
  for(const [id,title] of [['',tr('Todas las excursiones','All trips','Alle Ausflüge')],['sea',tr('En el mar','At sea','Auf See')],['islands',tr('Otras islas','Other islands','Andere Inseln')],['land',tr('En tierra','On land','An Land')]])filter.add(new Option(title,id))
  filter.onchange=()=>Array.from($('experienceCards').children).forEach((card,i)=>card.hidden=!!filter.value&&experienceOptions.excursiones[i][5]!==filter.value)
  $('experienceCards').before(filter)
  body.insertAdjacentHTML('beforeend',`<div class="experienceLinks">Turismo Lanzarote · ${exploreLink(tourism+'actividades-de-ocio/',tr('Actividades','Activities','Aktivitäten'))} ${exploreLink(tourism+'transporte-maritimo/',tr('Ferris','Ferries','Fähren'))}</div>`)
 }
}
for(const button of $('experienceTabs').children)button.onclick=()=>visitPage('experiencias',{hash:button.dataset.panel})
function experienceQuestion(text){
 const q=normalize(text)
 if(agendaAnswer(q))return true
 const matches=experienceOptions.excursiones.filter(row=>row[6].test(q))
 const key=matches.length||/ferry|ferries|ferris|fahre\b|ausfluge|day trips/.test(q)?'excursiones':/\b(mercadillos?|mercados?|markets?|markt|markte)\b/.test(q)?'mercados':
 /bodega santa barbara/.test(q)?null:/\b(bodegas?|wineries|winery|weingut|weinguter|el grifo|cata de vinos?|wine tasting)\b/.test(q)?'bodegas':
 /catamaran|katamaran|submarino|submarine safaris|catlanza|boat trip|excursion(es)? (en barco\b|maritima)|^excursiones$|bootsausflug/.test(q)?'excursiones':null
 if(!key)return false
 let day=-1
 let result=(matches.length?matches:experienceOptions[key])?.map(([name,area])=>name+' · '+area)
 if(key==='mercados'){
  day=dayNames.findIndex(name=>q.includes(normalize(name)))
  if(/\b(hoy|today|heute)\b/.test(q))day=canaryWeekday()
  if(/\b(manana|tomorrow|morgen)\b/.test(q)&&day<0)day=(canaryWeekday()+1)%7
  result=dayMarkets(day).map(([name,days,time])=>name+' · '+days.map(d=>dayNames[d]).join(' / ')+' · '+time)
 }
 message(experienceLabels[key]+'\n'+(result.join('\n')||tr('Sin mercados registrados para ese día.','No markets listed that day.','Keine Märkte für diesen Tag gelistet.')))
 const button=document.createElement('button')
 button.textContent=experienceLabels[key]+' →'
 button.onclick=()=>{$('chat').close();visitPage('experiencias',{hash:key});renderExperiences(key,day)}
 $('log').append(button)
 $('log').scrollTop=$('log').scrollHeight
 return true
}
