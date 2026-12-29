// Device-only actions never enter the model conversation or its history.
function luaAction(label,action){
 const button=document.createElement('button')
 button.textContent=label
 button.onclick=action
 $('log').append(button)
 $('log').scrollTop=$('log').scrollHeight
}
function luaPage(key,options){
 $('chat').close()
 visitPage(key,options)
}
function localSaved(){
 const items=[...fav].filter(i=>places[i]).map(i=>({name:places[i][0],slug:photos[i],coords:guidePoints[photos[i]]}))
 const others=[]
 for(const key of extraSaved){
  const venue=venues.find(v=>'food-'+v.id===key)
  if(venue)items.push({name:venue.name,slug:venue.name,coords:venue.coords})
  else if(extraCatalog.has(key))others.push(extraCatalog.get(key).name)
 }
 if(!items.length&&!others.length){
  message(tr('Guarda lugares con el corazón para preparar un recorrido.','Save places with the heart to build a route.','Speichere Orte mit dem Herz für eine Route.'))
  return
 }
 const route=[]
 let from=gacPoint
 while(items.length&&route.length<4){
  const distance=item=>item.coords?L.latLng(from).distanceTo(item.coords):Infinity
  items.sort((a,b)=>distance(a)-distance(b))
  const stop=items.shift()
  route.push(stop)
  from=stop.coords||from
 }
 if(route.length){
  message(tr('Desde Gacomar, por proximidad','From Gacomar, by proximity','Ab Gacomar, nach Nähe')+'\n'+route.map(i=>i.name).join(' → '))
  const stops=route.map(i=>i.slug)
  for(const walking of [true,false])luaAction((walking?modes.walk:modes.drive)+' · Google Maps ↗',()=>window.open(tripMaps({stops,walking}),'_blank','noopener,noreferrer'))
 }
 if(others.length)message(others.slice(0,4).join(' · '))
 luaAction(pageNames.favoritos,()=>luaPage('favoritos'))
}
function localTrips(){
 const trips=savedTrips()
 if(!trips.length){
  message(tr('No hay viajes guardados en este dispositivo.','No trips saved on this device.','Keine Reisen auf diesem Gerät gespeichert.'))
  luaAction(planLabel,()=>luaPage('rutas'))
 }
 trips.forEach(({days},index)=>{
  message(days.map(d=>d.date+' · '+(d.stops.map(tripNames).join(' → ')||d.tip)).join('\n'))
  luaAction(tr('Editar viaje','Edit trip','Reise bearbeiten'),()=>{
   luaPage('favoritos')
   const panel=tripShelf.querySelectorAll('details')[index]
   panel.open=true
   panel.scrollIntoView({block:'center'})
  })
  luaAction(agendaTitle,()=>localEvents(days.map(d=>d.date)))
 })
}
function localEvents(dates){
 const upcoming=dates.filter(date=>date>=localDay())
 const lines=[]
 for(const date of upcoming){
  const weekday=tripDate(date,0).getUTCDay()
  const events=[...performances.filter(e=>e.date===date),...weekly.filter(e=>e.days.includes(weekday))]
  if(events.length)lines.push(dayLabel.format(tripDate(date,0))+' · '+events.map(e=>e.name).join(' · '))
 }
 message(lines.join('\n\n')||tr('Sin eventos próximos en esas fechas.','No upcoming listings for those dates.','Keine kommenden Termine in diesem Zeitraum.'))
 luaAction(agendaTitle+' ↗',()=>{
  $('agendaFrom').value=upcoming[0]||localDay()
  $('agendaSpan').value=upcoming.length===1?'1':'7'
  $('agendaKind').value='all'
  luaPage('agenda')
 })
}
function localNearby(q){
 message(tr('Con tu permiso calcularé distancias en línea recta en este dispositivo. No guardaré tu ubicación.','With permission, I’ll calculate straight-line distances on this device without saving your location.','Mit Zustimmung berechne ich Luftlinien auf diesem Gerät, ohne deinen Standort zu speichern.'))
 function show(point){
  const filter=/playa|beach|strand/.test(q)?i=>i.type==='beach':/comer|cenar|restaur|food|eat|essen|cafe/.test(q)?i=>i.venue:()=>true
  const nearby=atlasItems.filter(filter).map(item=>({item,m:L.latLng(point).distanceTo(item.coords)})).sort((a,b)=>a.m-b.m).slice(0,3)
  if(nearby[0]?.m>60000)return message(tr('Estás lejos de los lugares de la guía.','You are far from the listed places.','Die Orte im Reiseführer sind weit entfernt.'))
  for(const {item,m} of nearby){
   const distance=m<1000?Math.round(m)+' m':(m/1000).toFixed(1)+' km'
   luaAction(item.name+' · '+distance+' ↗',()=>window.open(mapsUrl+'search/?'+new URLSearchParams({api:1,query:item.coords.join(',')}),'_blank','noopener,noreferrer'))
  }
 }
 const fail=()=>message(tr('Ubicación no disponible. Puedes usar Gacomar como punto de partida.','Location unavailable. You can start at Gacomar.','Standort nicht verfügbar. Du kannst ab Gacomar starten.'))
 luaAction(tr('Usar mi ubicación','Use my location','Standort verwenden'),()=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>show([p.coords.latitude,p.coords.longitude]),fail,{timeout:9000}):fail())
 luaAction(tr('Desde Gacomar','From Gacomar','Ab Gacomar'),()=>show(gacPoint))
}
async function localBeach(){
 message(tr('Comparando viento y oleaje de hoy…','Checking today’s wind and waves…','Wind und Wellen für heute werden geprüft …'))
 const [air,sea]=await Promise.all([regionalWeather(),regionalData(true).catch(()=>({}))])
 const valid=rankCoasts(['chica','flamingo','jablillo','reducto'],air,sea).filter(o=>o.valid)
 const mild=valid.filter(o=>!o.rough).slice(0,3)
 if(mild.length)message(mild.map(o=>tripNames(o.slug)+' · '+Math.round(o.wind)+' km/h · '+o.waves.toFixed(1)+' m').join('\n')+'\n'+tr('Máximos previstos por zona. Comprueba las banderas.','Regional forecast highs. Check beach flags.','Regionale Höchstwerte. Strandflaggen beachten.'),mild.map(o=>photos.indexOf(o.slug)))
 else message(valid.length?tr('Condiciones adversas. Evita el baño.','Adverse conditions. Avoid swimming.','Ungünstige Bedingungen. Nicht baden.'):tr('Faltan datos de viento u oleaje. Consulta los avisos antes de salir.','Wind or wave data missing. Check warnings first.','Wind- oder Wellendaten fehlen. Warnungen prüfen.'))
 luaAction(pageNames.playas,()=>luaPage('playas'))
}
function localLua(question){
 const q=normalize(question)
 const tomorrow=/manana|tomorrow|morgen/.test(q)
 if(/favorit|favourit|saved places|mis guardados/.test(q))localSaved()
 else if(/\b(agenda|eventos?|events?|veranstaltungen?|que hay hoy)\b/.test(q)){
  if(/estancia|mi viaje|my trip|my stay|aufenthalt|meine reise/.test(q)&&savedTrips().length)localTrips()
  else localEvents(Array.from({length:tomorrow||/hoy|today|heute/.test(q)?1:7},(_,i)=>agendaDate(localDay(),i+Number(tomorrow))))
 }
 else if(/mis viajes|viaje guardado|mi itinerario|my trips?|saved trips?|meine reisen|gespeicherte reise/.test(q))localTrips()
 else if(/cerca de mi\b|mi ubicacion|cerca de aqui|near me|my location|meiner nahe|mein standort/.test(q))localNearby(q)
 else if(!tomorrow&&!tripRequest(question).days&&/playa|beach|strand/.test(q)&&/hoy|today|heute|viento|wind|oleaje|waves|wellen/.test(q))localBeach()
 else return false
 return true
}
const luaShortcuts=[
 tr('Mis favoritos','My favourites','Meine Favoriten'),tripSaved,
 tr('Cerca de mí','Near me','In meiner Nähe'),
 tr('Eventos de hoy','Events today','Veranstaltungen heute'),
 tr('Playa para hoy','Beach today','Strand heute')
]
for(const label of luaShortcuts)luaAction(label,()=>ask(label))
$('log').scrollTop=0
