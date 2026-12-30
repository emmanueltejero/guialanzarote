function drivingDays(){
 const stops=[
  [['chica','grande'],tr('Playa Chica temprano, paseo por Playa Grande y tapas en Taberna de Nino.','Start early at Playa Chica, walk along Playa Grande and try tapas at Taberna de Nino.','Früh zur Playa Chica, dann an der Playa Grande entlang und Tapas in der Taberna de Nino.',"Playa Chica tôt le matin, balade à Playa Grande et tapas à la Taberna de Nino.","Playa Chica di prima mattina, passeggiata a Playa Grande e tapas alla Taberna de Nino.")],
  [['cueva','jameos','arrieta'],tr('Reservad la Cueva de los Verdes, visitad Jameos del Agua y probad pescado en Arrieta.','Book Cueva de los Verdes, visit Jameos del Agua and try fish in Arrieta.','Cueva de los Verdes reservieren, Jameos del Agua besuchen und Fisch in Arrieta probieren.',"Réservez la Cueva de los Verdes, visitez Jameos del Agua et goûtez le poisson à Arrieta.","Prenotate la Cueva de los Verdes, visitate Jameos del Agua e provate il pesce ad Arrieta.")],
  [['timanfaya','janubio','clicos','golfo'],tr('Timanfaya por la mañana, Salinas de Janubio, mirador de los Clicos y atardecer con cena en El Golfo.','Timanfaya in the morning, Salinas de Janubio, the Clicos viewpoint, then sunset and dinner in El Golfo.','Vormittags Timanfaya, dann Salinas de Janubio, Aussichtspunkt Los Clicos und Abendessen zum Sonnenuntergang in El Golfo.',"Timanfaya le matin, salines de Janubio, belvédère de los Clicos puis coucher du soleil et dîner à El Golfo.","Timanfaya al mattino, saline di Janubio, belvedere di Los Clicos, tramonto e cena a El Golfo.")],
  [['papagayo','dorada'],tr('Papagayo a primera hora para evitar aglomeraciones. Comed en Playa Blanca y pasead por Playa Dorada.','Beat the crowds at Papagayo, have lunch in Playa Blanca and stroll along Playa Dorada.','Früh nach Papagayo, Mittagessen in Playa Blanca und Spaziergang an der Playa Dorada.',"Papagayo avant la foule, déjeuner à Playa Blanca et balade à Playa Dorada.","Papagayo prima della folla, pranzo a Playa Blanca e passeggiata a Playa Dorada.")],
  [['teguise','famara'],tr('Brunch en Esquina Teguise y paseo por la villa. Termina el día viendo el atardecer en Famara.','Brunch at Esquina Teguise and a walk through town. Catch sunset at Famara.','Brunch im Esquina Teguise und Altstadtbummel. Sonnenuntergang in Famara.',"Brunch à Esquina Teguise, balade en ville et coucher de soleil à Famara.","Brunch a Esquina Teguise, passeggiata in paese e tramonto a Famara.")],
  [['fundacion','castillo','charco'],'Fundación César Manrique → Castillo de San José → Charco de San Ginés · Katu Taberna'],
  [['haria','mirador','blanco'],'Haría → Mirador del Río → Caletón Blanco']
 ]
 return stops
}
const tripDay=tr('Día','Day','Tag',"Jour","Giorno")
const tripSave=tr('Guardar mi viaje','Save my trip','Reise speichern',"Enregistrer mon voyage","Salva viaggio")
const tripSaved=tr('Mis viajes','My trips','Meine Reisen',"Mes voyages","I miei viaggi")
const tripFamily=tr('Con niños','With children','Mit Kindern',"Avec enfants","Con bambini")
const tripKey='gacomarTrips1'
const tripNames=slug=>photos.includes(slug)?places[photos.indexOf(slug)][0]:slug
const tripDate=(start,i)=>new Date(Date.parse(start+'T12:00Z')+86400000*i)
function tripDays({start,count,walk,kids,q,interest="",regions={}}){
 const driving=drivingDays()
 driving[0][0].push('Taberna de Nino')
 driving[1][0].push('La Casa de la Playa')
 driving[4][0].splice(1,0,'Esquina Teguise')
 driving[5][0].push('Katu Taberna')
 const local=[
  driving[0],
  [['grande','avenida'],tr('Paseo por la avenida y baño si la bandera lo permite.','Promenade walk and a swim if the flags allow.','Spaziergang und Baden, wenn die Flagge es erlaubt.',"Promenade et baignade si les drapeaux le permettent.","Passeggiata e bagno se le bandiere lo consentono.")],
  [['chica','Mardeleva'],tr('Paseo al puerto y pescado en Mardeleva.','Walk to the harbour for fish at Mardeleva.','Hafenspaziergang und Fisch bei Mardeleva.',"Marchez au port pour du poisson chez Mardeleva.","A piedi al porto per il pesce da Mardeleva.")],
  [['avenida','Lani’s Gourmet Restaurant'],tr('Brunch frente al mar.','Brunch by the sea.','Brunch am Meer.',"Brunch face à la mer.","Brunch sul mare.")],
  [['grande','Delhi Delicious'],tr('Tarde de playa y cena india.','Beach afternoon and an Indian dinner.','Strandnachmittag und indisches Abendessen.',"Après-midi plage et dîner indien.","Pomeriggio in spiaggia e cena indiana.")],
  [['chica','La Cascada Puerto'],tr('Casco antiguo y cena a la brasa.','Old town and a grill dinner.','Altstadt und Abendessen vom Grill.',"Vieille ville et grillades.","Centro storico e grigliata.")],
  [['avenida','grande'],tr('Último paseo por la arena y vuelta a Gacomar.','One last beach walk before returning to Gacomar.','Letzter Strandspaziergang vor der Rückkehr.',"Dernière balade sur la plage avant de rentrer à Gacomar.","Ultima passeggiata in spiaggia prima di tornare a Gacomar.")]
 ]
 const familyTip=tr('Dos paradas con tiempo para descansar. Llevad agua y protección solar.','Two stops with time for breaks. Pack water and sun protection.','Zwei Stopps mit Pausen. Wasser und Sonnenschutz mitnehmen.',"Deux étapes avec pauses. Prévoyez eau et crème solaire.","Due tappe con pause. Portate acqua e crema solare.")
 if(interest==='sea'||/jablillo|cucharas|bastian/.test(q)){
  driving.push([['jablillo','bastian','cucharas'],tr('Paseo por las playas de Costa Teguise. Consulta las banderas.','Walk the Costa Teguise beaches. Check the flags.','Strandspaziergang in Costa Teguise. Flaggen beachten.',"Longez les plages de Costa Teguise. Vérifiez les drapeaux.","Passeggiate sulle spiagge di Costa Teguise. Controllate le bandiere.")])
  driving[3][0].push('flamingo')
  driving[1][0].push('garita')
  local[1]=[['pocillos','matagorda'],tr('Paseo largo por el litoral.','Long coastal walk.','Langer Küstenspaziergang.',"Longue balade côtière.","Lunga passeggiata costiera.")]
 }
 const priorities=walk?{sea:[1,0,4],food:[2,3,5],culture:[5,2],nature:[0,1]}:
  {sea:[3,7,0,6],food:[1,4,0,5],culture:[5,1,6],nature:[2,6,4,1]}
 const options=(walk?local:driving).map(([stops,tip],index)=>{
  const area=tripAreas[walk?0:index]
  const forecast=regions[area]||(forecastForPlan?.name===area?forecastForPlan:null)
  const order=priorities[interest]?.indexOf(index)??-1
  let rank=order<0?0:8-order
  if(stops.some(s=>q.includes(normalize(tripNames(s)))))rank+=12
  if(!walk&&/cueva|jameos|norte|north|norden/.test(q)&&index===1)rank+=6
  if(!walk&&/clicos|lago verde|green lagoon|atardecer|sunset|sonnenuntergang|volcan/.test(q)&&index===2)rank+=5
  return {stops,tip,index,forecast,rank}
 })
 // Prefer a suitable day for each area while keeping every outing unique.
 return Array.from({length:count},(_,i)=>{
  const date=tripDate(start,i).toISOString().slice(0,10)
  const score=option=>{
   const d=option.forecast?.daily
   const j=d?.time.indexOf(date)??-1
   if(j<0)return option.rank
   const [code,max,,rain,wind]=fields.map(k=>d[k][j])
   return option.rank-(code>=95||wind>=60||max>=38?100:code>=45||rain>=50||wind>=30||max>=30?25:0)
  }
  options.sort((a,b)=>score(b)-score(a)||a.index-b.index)
  let {stops,tip,index,forecast}=options.shift()
  let walking=walk||index===0
  if(kids){
   if(!walk&&index===3)stops=['dorada']
   else stops=stops.slice(0,2)
   tip=stops.length===2?familyTip:tr('Playa junto al paseo, con pausas a la sombra.','Beach by the promenade with breaks in the shade.','Strand an der Promenade mit Schattenpausen.',"Plage près de la promenade avec pauses à l’ombre.","Spiaggia sul lungomare con pause all’ombra.")
  }
  const d=forecast?.daily
  const idx=d?.time.indexOf(date)??-1
  let weather=''
  if(idx>=0){
   const [code,max,,rain,wind]=fields.map(k=>d[k][idx])
   weather=forecast.name+' · '+sky(code)+' · '+Math.round(max)+' °C · '+Math.round(rain)+' % · '+Math.round(wind)+' km/h'
   if(code>=95||wind>=60||max>=38){
    stops=[]
    tip=tr('Consultad los avisos de AEMET antes de salir.','Check AEMET warnings before going out.','Vor dem Aufbruch AEMET-Warnungen prüfen.',"Vérifiez les alertes AEMET avant de sortir.","Controllate le allerte AEMET prima di uscire.")
   }else if(code>=45||rain>=50||wind>=30||max>=30){
    stops=walking?[[ 'Taberna de Nino','Delhi Delicious','La Cascada Puerto'][i%3]]:i%2?['castillo']:['campesino']
    tip=tr('Plan a cubierto. Confirmad horarios y previsión en destino.','Indoor option. Check hours and local conditions.','Plan für drinnen. Öffnungszeiten und Wetter am Ziel prüfen.',"Option couverte. Vérifiez les horaires et les conditions locales.","Al coperto. Verificate orari e condizioni locali.")
   }
  }
  return {date,weather,stops,tip,walking}
 })
}
function tripMaps(day){
 const points=day.stops.map(slug=>{
  if(photos.includes(slug))return mapLabel(photos.indexOf(slug))
  const v=venues.find(v=>v.name===slug)
  return [slug,v?.address,v?.town,'Lanzarote'].filter(Boolean).join(', ')
 })
 const params=new URLSearchParams({api:1,origin:gacAddress,destination:points.pop(),travelmode:day.walking?'walking':'driving'})
 if(points.length)params.set('waypoints',points.join('|'))
 return mapsUrl+'dir/?'+params
}
function tripCards(container,days,changed){
 container.parentElement.querySelector('.tripTools')?.remove()
 tripTools(container,days)
 container.replaceChildren()
 for(const [i,day] of days.entries()){
  const card=document.createElement('article')
  const cover=day.stops.find(s=>photos.includes(s))||(day.stops.length?'mojo':'avenida')
  card.innerHTML=`<img loading="lazy" alt="" src="fotos/${cover}.webp"><section><b></b><h4></h4><small></small><div></div></section>`
  card.querySelector('b').textContent=tripDay+' '+(i+1)+' · '+dayLabel.format(tripDate(day.date,0))
  card.querySelector('h4').textContent=day.stops.map(tripNames).join(' → ')||'AEMET'
  card.querySelector('small').textContent=day.weather
  card.querySelector('div').textContent=day.tip
  const section=card.querySelector('section')
  section.insertAdjacentHTML('beforeend',day.stops.length?atlasLink(tripMaps(day),(day.walking?modes.walk:modes.drive)+' · Google Maps'):atlasLink('https://www.aemet.es/es/eltiempo/prediccion/avisos','AEMET'))
  if(day.stops.length){
   const estimate=document.createElement('small')
   estimate.textContent=travelEstimate(day)
   const edit=document.createElement('button')
   edit.textContent=tr('Editar día','Edit day','Tag bearbeiten',"Modifier la journée","Modifica giorno")
   edit.onclick=()=>editDay(day,next=>{
    days[i]=next
    changed()
    tripCards(container,days,changed)
    container.children[i].scrollIntoView({block:'nearest'})
   })
   section.append(estimate,edit)
  }
  container.append(card)
 }
}
function savedTrips(){
 return guideStore.list(tripKey).filter(t=>Array.isArray(t?.days)&&t.days.length&&
  t.days.every(d=>typeof d?.date==='string'&&Array.isArray(d.stops)&&d.stops.every(s=>typeof s==='string')))
}
const tripShelf=document.createElement('section')
tripShelf.id='myTrips'
$('planner').before(tripShelf)
function refreshTrips(){
 const list=savedTrips()
 tripShelf.hidden=!onlySaved||!list.length
 tripShelf.innerHTML=`<h3>${tripSaved}</h3>`
 list.forEach(({days,advice},index)=>{
  const panel=document.createElement('details')
  panel.innerHTML='<summary></summary><p></p><div class="tripCards"></div><button></button>'
  panel.querySelector('summary').textContent=days[0].date+' · '+days.length+' '+tr('días','days','Tage',"jours","giorni")+' · '+days[0].stops.map(tripNames).join(' → ')
  panel.querySelector('p').textContent=advice
  const remove=panel.querySelector('button')
  const summary=panel.querySelector('summary')
  const prefix=summary.textContent.split(' · ').slice(0,2).join(' · ')
  tripCards(panel.querySelector('.tripCards'),days,()=>{
   list[index].advice=''
   guideStore.setItem(tripKey,JSON.stringify(list))
   panel.querySelector('p').textContent=tr('Cambios guardados','Changes saved','Änderungen gespeichert',"Modifications enregistrées","Modifiche salvate")
   summary.textContent=prefix+' · '+days[0].stops.map(tripNames).join(' → ')
  })
  remove.textContent=tr('Eliminar viaje','Delete trip','Reise löschen',"Supprimer le voyage","Elimina viaggio")
  remove.onclick=()=>{
   if(!confirm(tr('¿Eliminar este viaje?','Delete this trip?','Diese Reise löschen?',"Supprimer ce voyage ?","Eliminare il viaggio?")))return
   list.splice(index,1)
   guideStore.setItem(tripKey,JSON.stringify(list))
   refreshTrips()
  }
  tripShelf.append(panel)
 })
}
function showTrip(question,count){
 const q=normalize(question)
 const panel=document.createElement('section')
 panel.className='tripPlan'
 panel.innerHTML=`<div class="tripOptions"><label>${tr('Inicio','Start','Beginn',"Début","Inizio")} <input type="date" value="${localDay()}"></label>
 <label>${tr('Días','Days','Tage',"Jours","Giorni")} <select>${[1,2,3,4,5,6,7].map(n=>`<option>${n}</option>`).join('')}</select></label>
 <label>${tr('Interés','Interest','Interesse',"Intérêt","Interesse")} <select class="interest">
 <option value="">${tr('Variado','Mixed','Gemischt',"Varié","Misto")}</option>
 <option value="sea">${labels.Playas}</option><option value="nature">${labels.Naturaleza}</option>
 <option value="culture">${labels.Cultura}</option><option value="food">${labels.Gastronomía}</option></select></label>
 <label><input type="checkbox" class="walk"> ${modes.walk}</label>
 <label><input type="checkbox" class="kids"> ${tripFamily}</label></div>
 <small></small><div class="tripAdvice"></div><button class="tripSave">${tripSave}</button><div class="tripCards"></div>`
 const start=panel.querySelector('input')
 if(/desde mañana|a partir de mañana|from tomorrow|starting tomorrow|ab morgen/.test(question.toLowerCase()))start.value=tripDate(localDay(),1).toISOString().slice(0,10)
 const length=panel.querySelector('select')
 const walk=panel.querySelector('.walk')
 const kids=panel.querySelector('.kids')
 const save=panel.querySelector('.tripSave')
 const advice=panel.querySelector('.tripAdvice')
 length.value=count
 walk.checked=/sin coche|a pie|sin auto|without a car|no car|on foot|ohne auto|zu fu[ßs]/.test(q)
 kids.checked=!/sin ninos|without kids|ohne kinder/.test(q)&&/nino|familia|peques|kids|children|family|kinder/.test(q)
 const interest=panel.querySelector('.interest')
 interest.value=/playa|beach|strand/.test(q)?'sea':/gastronom|comer|food|essen/.test(q)?'food':/museo|museum|arte|cultur|kultur/.test(q)?'culture':/natur|volcan|hiking|senderismo/.test(q)?'nature':''
 const end=document.createElement('label')
 end.innerHTML=tr('Último día','Last day','Letzter Tag',"Dernier jour","Ultimo giorno")+' <input type="date">'
 length.parentElement.after(end)
 const last=end.firstElementChild
 let days,revision=0,regions={},edited=false
 function syncDates(){
  last.min=start.value
  last.max=tripDate(start.value,6).toISOString().slice(0,10)
  last.value=tripDate(start.value,Number(length.value)-1).toISOString().slice(0,10)
 }
 save.disabled=true
 function update(){
  revision++
  if(!start.value)start.value=localDay()
  syncDates()
  days=tripDays({q,regions,interest:interest.value,start:start.value,count:Number(length.value),walk:walk.checked,kids:kids.checked})
  panel.querySelector('small').textContent=days.some(d=>d.weather)?tr('Previsión orientativa por zona donde esté disponible.','Forecast by area where available.','Prognose nach Region, soweit verfügbar.',"Prévisions par zone selon disponibilité.","Previsioni per zona se disponibili."):tr('Sin previsión para estas fechas.','No forecast for these dates.','Keine Vorhersage für diese Tage.',"Aucune prévision pour ces dates.","Nessuna previsione per queste date.")
  save.textContent=tripSave
  delete save.dataset.saved
  advice.textContent=''
  tripCards(panel.querySelector('.tripCards'),days,()=>{
   edited=true
   revision++
   advice.textContent=''
   save.disabled=false
   save.textContent=tripSave
   delete save.dataset.saved
   panel.querySelector('small').textContent=tr('Guarda tu versión antes de cambiar las opciones.','Save your version before changing options.','Vor dem Ändern der Optionen speichern.',"Enregistrez votre version avant de modifier les options.","Salvate la versione prima di modificare le opzioni.")
  })
 }
 let previous
 const controls=[...panel.querySelectorAll('.tripOptions input,.tripOptions select')]
 function remember(){previous=controls.map(c=>c.type==='checkbox'?c.checked:c.value)}
 panel.onchange=e=>{
  if(edited&&!save.dataset.saved&&!confirm(tr('¿Generar otro plan y descartar los cambios?','Generate another plan and discard edits?','Neuen Plan erstellen und Änderungen verwerfen?',"Générer un autre circuit et perdre les modifications ?","Generare un altro piano perdendo le modifiche?"))){
   controls.forEach((c,i)=>c[c.type==='checkbox'?'checked':'value']=previous[i])
   return
  }
  if(e.target===last&&last.value&&last.validity.valid)length.value=1+(last.valueAsNumber-start.valueAsNumber)/86400000
  edited=false
  update()
  remember()
 }
 save.onclick=()=>{
  if(save.dataset.saved){
   $('chat').close()
   showPlaces('Todo',true)
   const saved=tripShelf.querySelector('details')
   if(saved)saved.open=true
   tripShelf.scrollIntoView()
   return
  }
  try{
   guideStore.setItem(tripKey,JSON.stringify([{days,advice:advice.textContent},...savedTrips()]))
   refreshTrips()
   save.textContent=tr('Guardado · Ver mis viajes','Saved · View my trips','Gespeichert · Meine Reisen',"Enregistré · Mes voyages","Salvato · I miei viaggi")
   save.dataset.saved='yes'
  }catch{save.textContent=tr('No hay espacio','Storage full','Speicher voll',"Stockage plein","Memoria piena")}
 }
 $('log').append(panel)
 update()
 remember()
 $('log').scrollTop+=panel.getBoundingClientRect().top-$('log').getBoundingClientRect().top
 panel.querySelector('small').textContent=tr('Consultando el tiempo por zona…','Checking regional forecasts…','Regionale Vorhersagen werden geladen …',"Chargement des prévisions locales…","Caricamento previsioni locali…")
 regionalWeather().then(data=>{
  regions=data
  if(edited)return
  const unchanged=revision===1
  update()
  save.disabled=false
  if(unchanged&&luaEnabled())tripAdvice(question,days,advice,()=>revision===2)
 })
}
async function tripAdvice(question,days,box,current){
 const plan=days.map(d=>[d.date,d.walking?modes.walk:modes.drive,d.stops.map(tripNames).join(' → '),d.weather,d.tip].join(' · ')).join('\n')
 const prompt=tr('El itinerario ya se muestra. Añade solo un consejo práctico personalizado, sin repetir la lista ni cambiar las paradas.','The itinerary is displayed. Give only one personal tip without repeating or changing the stops.','Die Reise ist bereits sichtbar. Gib nur einen persönlichen Tipp ohne Wiederholung oder Änderung der Stopps.',"Le circuit est affiché. Donne un seul conseil personnalisé sans répéter ni modifier les étapes.","L’itinerario è visibile. Dai un solo consiglio personalizzato senza ripetere o modificare le tappe.")
 try{
  const result=await luaGenerate({lang,question:prompt,history:luaHistory,guide:question+'\n'+plan},AbortSignal.timeout(20000))
  if(!current()||!luaEnabled()||typeof result!=='string'||!result.trim())return
  box.textContent=tr('Lúa · IA','Lúa · AI','Lúa · KI',"Lúa · IA","Lúa · IA")+'\n'+result.trim().slice(0,600)
  luaHistory.push({question,reply:plan.slice(0,650)})
  if(luaHistory.length>2)luaHistory.shift()
 }catch{
  if(current())luaStatus.textContent=tr('Itinerario de la guía local.','Itinerary from the local guide.','Reiseplan aus dem lokalen Reiseführer.',"Circuit du guide local.","Itinerario della guida locale.")
 }
}

const planLabel=tr('Planificar mi viaje','Plan my trip','Reise planen',"Planifier mon séjour","Pianifica il viaggio")
const newTrip=document.createElement('button')
newTrip.className='dark tripStart'
newTrip.textContent=planLabel+' ↗'
newTrip.onclick=()=>ask(tr('Itinerario de 3 días','3 day itinerary','Reiseplan für 3 Tage',"Itinéraire de 3 jours","Itinerario di 3 giorni"))
$('tourList').before(newTrip)

function travelEstimate(day){
 let from=gacPoint,total=0
 for(const stop of day.stops){
  const to=guidePoints[stop]||venues.find(v=>v.name===stop)?.coords
  if(!to)return ''
  total+=L.latLng(from).distanceTo(to)
  from=to
 }
 if(!total)return ''
 // Approximate detours from straight-line distances, at 4 or 45 km/h.
 const minutes=Math.ceil(total*1.35*0.06/(day.walking?4:45)/5)*5
 const duration=minutes<60?minutes+' min':Math.floor(minutes/60)+' h'+(minutes%60?' '+minutes%60+' min':'')
 return (day.walking&&minutes>120?tr('Caminata larga','Long walk','Langer Fußweg',"Longue marche","Lunga camminata")+' · ':'')+'≈ '+duration+' · '+tr('desde Gacomar, sin visitas ni vuelta','from Gacomar, excluding visits and return','ab Gacomar, ohne Besuche und Rückfahrt',"depuis Gacomar, hors visites et retour","da Gacomar, visite e ritorno esclusi")
}

function editDay(day,apply){
 const box=document.createElement('dialog')
 box.className='dayEdit'
 box.setAttribute('aria-labelledby','editHeading')
 const stops=[...day.stops]
 box.innerHTML=`<h3 id="editHeading">${dayLabel.format(tripDate(day.date,0))}</h3>
 <label><input type="checkbox"> ${modes.walk}</label><ol></ol>
 <label>${tr('Añadir parada','Add stop','Stopp hinzufügen',"Ajouter une étape","Aggiungi tappa")} <select></select></label>
 <p></p><button class="dark">${tr('Aplicar cambios','Apply changes','Übernehmen',"Appliquer","Applica modifiche")}</button>
 <button>${tr('Cancelar','Cancel','Abbrechen',"Annuler","Annulla")}</button>`
 const walk=box.querySelector('input'),pick=box.querySelector('select'),list=box.querySelector('ol')
 walk.checked=day.walking
 const choices=[...photos,...venues.map(v=>v.name)]
 function draw(){
  list.replaceChildren()
  stops.forEach((s,i)=>{
   const row=document.createElement('li')
   row.innerHTML='<span></span>'
   row.firstChild.textContent=tripNames(s)
   for(const [symbol,action,target] of [['↑',tr('Subir','Move up','Hoch',"Monter","Sposta su"),i-1],['↓',tr('Bajar','Move down','Runter',"Descendre","Sposta giù"),i+1],['×',tr('Quitar','Remove','Entfernen',"Retirer","Rimuovi"),null]]){
    const button=document.createElement('button')
    button.textContent=symbol
    button.setAttribute('aria-label',action+' '+tripNames(s))
    button.disabled=target!==null&&(target<0||target>=stops.length)
    button.onclick=()=>{
     stops.splice(i,1)
     if(target!==null)stops.splice(target,0,s)
     draw()
    }
    row.append(button)
   }
   list.append(row)
  })
  pick.replaceChildren(new Option(tr('Elige un lugar','Choose a place','Ort auswählen',"Choisir un lieu","Scegli un luogo"),''))
  for(const [label,items] of [[pageNames.descubrir,photos],[foodTitle,choices.slice(photos.length)]]){
   const group=document.createElement('optgroup')
   group.label=label
   for(const s of items.filter(s=>!stops.includes(s)).sort((a,b)=>tripNames(a).localeCompare(tripNames(b),lang)))group.append(new Option(tripNames(s),s))
   pick.append(group)
  }
  pick.disabled=stops.length>=4
  box.querySelector('.dark').disabled=!stops.length
  box.querySelector('p').textContent=stops.length+'/4 · '+travelEstimate({stops,walking:walk.checked})
 }
 pick.onchange=()=>{if(pick.value)stops.push(pick.value);draw()}
 walk.onchange=draw
 box.lastElementChild.onclick=()=>box.close()
 box.querySelector('.dark').onclick=()=>{
  box.close()
  apply({...day,stops,walking:walk.checked,tip:tr('Comprueba horarios y tiempo en destino.','Check opening hours and local weather.','Öffnungszeiten und Wetter vor Ort prüfen.',"Vérifiez les horaires et la météo locale.","Verificate orari e meteo locale."),weather:''})
 }
 box.onclose=()=>box.remove()
 document.body.append(box)
 draw()
 box.showModal()
}

function tripTools(container,days){
 const tools=document.createElement('div')
 tools.className='tripTools'
 const text='Gacomar · Lanzarote\n\n'+days.map(d=>d.date+' · '+(d.walking?modes.walk:modes.drive)+'\n'+(d.stops.map(tripNames).join(' → ')||d.tip)+'\n'+travelEstimate(d)).join('\n\n')
 const link=document.createElement('a')
 link.href='https://wa.me/?text='+encodeURIComponent(text)
 link.target='_blank'
 link.rel='noopener noreferrer'
 link.textContent='WhatsApp ↗'
 const print=document.createElement('button')
 print.textContent=tr('Imprimir / PDF','Print / PDF','Drucken / PDF',"Imprimer / PDF","Stampa / PDF")
 print.onclick=()=>{
  const sheet=document.createElement('pre')
  sheet.id='tripPrint'
  sheet.textContent=text
  document.body.append(sheet)
  window.addEventListener('afterprint',()=>sheet.remove(),{once:true})
  window.print()
 }
 tools.append(link,print)
 container.before(tools)
}
