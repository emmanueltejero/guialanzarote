const towns = {
 'Arrecife':[28.96,-13.55],
 'Costa Teguise':[28.999,-13.49],
 'Teguise':[29.06,-13.56],
 'Famara':[29.12,-13.56],
 'Haría':[29.146,-13.5],
 'Arrieta':[29.13,-13.46],
 'Playa Blanca':[28.864,-13.83],
 'Puerto del Carmen':[28.92,-13.66],
 'Yaiza':[28.95,-13.77],
 'Tinajo':[29.066,-13.68],
 'Timanfaya':[29.005,-13.754],
 'Papagayo':[28.843,-13.789],
 'El Golfo':[28.98,-13.83],
 'Jameos del Agua':[29.157,-13.432],
 'La Geria':[28.97,-13.71]
}
const town=$('town'), week=$('week'), weather=$('weather')
for(const name of Object.keys(towns)) town.add(new Option(name,name))
town.value='Puerto del Carmen'
const fields=['weather_code','temperature_2m_max','temperature_2m_min','precipitation_probability_max','wind_speed_10m_max']
const isWeather=q=>/\b(weather|wetter|rain|regen|wind|sunny|sonnig|temperatur|temperature|tiempo|clima|meteo|prevision|pronostico|temperaturas?|lluvia|llueve|llover\w*|viento|calor|frio|soleado|nublado)\b/.test(normalize(q))&&!/cuanto tiempo|tiempo (se tarda|necesito)/.test(normalize(q))
function sky(code){
 if(code===0)return '☀️ '+tr('Despejado','Clear','Klar',"Dégagé","Sereno")
 if(code===1)return '🌤️ '+tr('Poco nuboso','Mostly clear','Heiter',"Plutôt dégagé","Prevalentemente sereno")
 if(code===2)return '⛅ '+tr('Intervalos nubosos','Partly cloudy','Wolkig',"Partiellement nuageux","Parzialmente nuvoloso")
 if(code===3)return '☁️ '+tr('Cubierto','Overcast','Bedeckt',"Couvert","Coperto")
 if(code<50)return '🌫️ '+tr('Niebla','Fog','Nebel',"Brouillard","Nebbia")
 if(code<60)return '🌦️ '+tr('Llovizna','Drizzle','Nieselregen',"Bruine","Pioviggine")
 if(code<70)return '🌧️ '+tr('Lluvia','Rain','Regen',"Pluie","Pioggia")
 if(code<80||code===85||code===86)return '🌨️ '+tr('Nieve','Snow','Schnee',"Neige","Neve")
 if(code<90)return '🌦️ '+tr('Chubascos','Showers','Schauer',"Averses","Rovesci")
 return '⛈️ '+tr('Tormentas','Storms','Gewitter',"Orages","Temporali")
}
const dayLabel=new Intl.DateTimeFormat(lang,{weekday:'short',day:'numeric',month:'short',timeZone:'Atlantic/Canary'})
let request
let forecastForPlan=null
async function showWeather(question='',preview=false){
 const query=normalize(question)
 const match=Object.keys(towns).find(name=>query.includes(normalize(name)))
 if(match)town.value=match
 const name=town.value
 const [latitude,longitude]=towns[name]
 const params=new URLSearchParams({latitude,longitude,daily:fields.join(','),timezone:'Atlantic/Canary',forecast_days:7})
 if(!preview&&!weather.open)weather.showModal()
 weather.scrollTop=0
 week.textContent=tr('Consultando la previsión…','Loading forecast…','Vorhersage wird geladen …',"Chargement des prévisions…","Caricamento previsioni…")
 request?.abort()
 const controller=request=new AbortController()
 const timer=setTimeout(()=>controller.abort(),10000)
 try{
  const response=await fetch('https://api.open-meteo.com/v1/forecast?'+params,{signal:controller.signal})
  if(!response.ok)throw Error()
  const {daily}=await response.json()
  if(controller!==request)return
  if(daily.time.length!==7)throw Error()
  const days=daily.time.map((date,i)=>{
   const [code,max,min,rain,wind]=fields.map(field=>daily[field][i])
   if(![code,max,min,rain,wind].every(Number.isFinite))throw Error()
   const day=dayLabel.format(new Date(date+'T12:00Z'))
   return [i===0?tr('Hoy','Today','Heute',"Aujourd’hui","Oggi"):i===1?tr('Mañana','Tomorrow','Morgen',"Demain","Domani"):day,sky(code),Math.round(max)+'° / '+Math.round(min)+'°',tr('Lluvia ','Rain ','Regen ',"Pluie ","Pioggia ")+Math.round(rain)+tr(' % · Viento máx. ',' % · Max wind ',' % · Wind max. '," % · Vent maximal "," % · Vento massimo ")+Math.round(wind)+' km/h']
  })
  forecastForPlan={name,daily}
  window.dispatchEvent(new Event("planforecast"))
  $("today").textContent=name+tr(' · Hoy ',' · Today ',' · Heute '," · Aujourd’hui "," · Oggi ")+days[0][2]
  const focus=/pasado manana|day after tomorrow|ubermorgen/.test(query)?2:/manana|tomorrow|morgen/.test(query)?1:0
  week.replaceChildren()
  days.forEach((values,i)=>{
   const row=document.createElement('div')
   if(i===focus)row.className='selected'
   for(const value of values){
    const cell=document.createElement('div')
    cell.textContent=value
    row.append(cell)
   }
   week.append(row)
  })
  if(question)message(name+' · '+days[focus].join(' · ')+'\nOpen-Meteo')
 }catch{
  if(controller!==request)return
  forecastForPlan=null
  window.dispatchEvent(new Event("planforecast"))
  week.textContent=tr('No se pudo cargar la previsión. Puedes consultar AEMET o volver a intentarlo.','Forecast unavailable. Check AEMET or retry.','Vorhersage nicht verfügbar. AEMET aufrufen oder erneut versuchen.',"Prévisions indisponibles. Consultez AEMET ou réessayez.","Previsioni non disponibili. Consultate AEMET o riprovate.")
  const retry=document.createElement('button')
  retry.textContent=tr('Reintentar','Retry','Erneut versuchen',"Réessayer","Riprova")
  retry.onclick=()=>showWeather(question)
  week.append(retry)
  if(question)message(tr('No se pudo consultar el tiempo en ','Weather unavailable for ','Keine Wetterdaten für ',"Météo indisponible pour ","Meteo non disponibile per ")+name+tr('. Prueba de nuevo en unos minutos.','. Please try again later.','. Bitte später erneut versuchen.',". Réessayez plus tard.",". Riprovate più tardi."))
 }finally{clearTimeout(timer)}
}
weather.querySelector('.close').onclick=()=>weather.close()
weather.onclose=()=>{request?.abort();request=null}
town.onchange=()=>showWeather()
$('forecast').onclick=()=>showWeather()
function openForecastLink(){
 if(location.hash==='#tiempo')showWeather()
}
window.addEventListener('hashchange',openForecastLink)
weather.addEventListener('close',()=>{
 if(location.hash==='#tiempo')history.replaceState(null,'',location.pathname+location.search)
})
if(location.hash==='#tiempo')openForecastLink()
else showWeather('',true)
weather.addEventListener('keydown',event=>{
 if(event.key==='Escape' && $('chat').open){
  event.preventDefault()
  weather.close()
 }
})
