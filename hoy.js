const planTitle=tr('¿Qué hacemos hoy?','What shall we do today?','Was machen wir heute?',"Que faire aujourd’hui ?","Cosa facciamo oggi?")
const localDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Atlantic/Canary'}).format(new Date())
function todaysPlan(){
 const daily=forecastForPlan?.daily
 const museum=()=>openPlace(photos.indexOf('castillo'))
 const lunch=()=>openAtlas('near','food')
 const culture=[tr('Comer cerca','Eat nearby','In der Nähe essen',"Manger à proximité","Mangiare vicino"),lunch,'Castillo de San José',museum]
 const routes=[modes.walk+' · 2–3 h',()=>openTour(tours.find(t=>t.image==='grande')),modes.drive+' · 6–8 h',()=>openTour(tours.find(t=>t.image==='timanfaya'))]
 if(!daily||daily.time[0]!==localDay())return {
  image:'grande',status:tr('Sin previsión de hoy','No forecast for today','Keine Vorhersage für heute',"Pas de prévisions aujourd’hui","Nessuna previsione per oggi"),
  text:tr('¿Un paseo por Playa Grande o una visita a Timanfaya? Consultad el tiempo antes de salir.','A walk by Playa Grande or a trip to Timanfaya? Check the weather before setting out.','Spaziergang an der Playa Grande oder Ausflug nach Timanfaya? Prüft vorher das Wetter.',"Playa Grande ou Timanfaya ? Vérifiez la météo avant de partir.","Playa Grande o Timanfaya? Controllate il meteo prima di partire."),
  actions:routes
 }
 const [code,max,,rain,wind]=fields.map(key=>daily[key][0])
 const status=forecastForPlan.name+' · '+sky(code)+' · '+Math.round(max)+' °C · '+tr('Lluvia','Rain','Regen',"Pluie","Pioggia")+' '+Math.round(rain)+' % · '+tr('Viento máx.','Max wind','Wind max.',"Vent maximal","Vento massimo")+' '+Math.round(wind)+' km/h'
 if(code>=95||wind>=60||max>=38)return {status,image:'avenida',
  text:tr('Antes de decidir si salir, revisad los avisos de AEMET para Lanzarote.','Check AEMET warnings for Lanzarote before going out.','Prüft vor dem Aufbruch die AEMET-Warnungen für Lanzarote.',"Vérifiez les alertes AEMET pour Lanzarote avant de sortir.","Consultate le allerte AEMET per Lanzarote prima di uscire."),
  actions:['AEMET ↗',()=>window.open('https://www.aemet.es/es/eltiempo/prediccion/avisos','_blank','noopener')]}
 if(code>=45||rain>=50||wind>=30||max>=30)return {status,image:'castillo',
  text:tr('Mejor un plan a cubierto. Quedaos a comer cerca de Gacomar o visitad el museo de arte contemporáneo en Arrecife.','Try an indoor plan. Eat near Gacomar or drive to the contemporary art museum in Arrecife.','Heute lieber drinnen bleiben. Esst nahe Gacomar oder besucht das Museum für zeitgenössische Kunst in Arrecife.',"Restez à l’abri. Déjeunez près de Gacomar ou rejoignez en voiture le musée d’art contemporain d’Arrecife.","Scegliete un posto al coperto. Mangiate vicino a Gacomar o raggiungete in auto il museo d’arte contemporanea di Arrecife."),
  actions:culture}
 return {status,image:'grande',
  text:tr('Pasead de Playa Grande a Playa Chica o recorred Timanfaya y El Golfo en coche. Comprobad la previsión en destino.','Walk from Playa Grande to Playa Chica or drive to Timanfaya and El Golfo. Check the forecast at your destination.','Geht von Playa Grande zur Playa Chica oder fahrt nach Timanfaya und El Golfo. Prüft das Wetter am Ziel.',"Marchez de Playa Grande à Playa Chica ou roulez vers Timanfaya et El Golfo. Vérifiez la météo à destination.","Camminate da Playa Grande a Playa Chica o andate in auto a Timanfaya ed El Golfo. Verificate il meteo a destinazione."),
  actions:routes}
}
function planButtons(container,actions,chat=false){
 for(let i=0;i<actions.length;i+=2){
  const button=document.createElement('button')
  button.textContent=actions[i]
  button.onclick=()=>{
   if(chat)$('chat').close()
   actions[i+1]()
  }
  container.append(button)
 }
}
function renderPlan(){
 const plan=todaysPlan()
 $('hoy').innerHTML=`<img alt="" src="fotos/${plan.image}.webp"><div><h2 id="planTitle">${planTitle}</h2><button id="planForecast">${plan.status} ↗</button><p>${plan.text}</p><div id="planActions"></div></div>`
 $('planForecast').onclick=()=>showWeather()
 planButtons($('planActions'),plan.actions)
 $('planActions').insertAdjacentHTML("beforeend",'<a href="/atardeceres/">'+tr("Atardeceres","Sunsets","Sonnenuntergänge","Couchers de soleil","Tramonti")+" ↓</a>")
}
function suggestToday(){
 const plan=todaysPlan()
 message(plan.status+'\n'+plan.text)
 planButtons($('log'),plan.actions,true)
 $('log').scrollTop=$('log').scrollHeight
}
window.addEventListener('planforecast',renderPlan)
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&forecastForPlan&&forecastForPlan.daily.time[0]!==localDay()){
  renderPlan()
  showWeather('',true)
 }
})
renderPlan()
