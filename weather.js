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
const fields=['weather_code','temperature_2m_max','temperature_2m_min','precipitation_probability_max','wind_speed_10m_max']
const isWeather=q=>/\b(tiempo|clima|meteo|prevision|pronostico|temperaturas?|lluvia|llueve|llover\w*|viento|calor|frio|soleado|nublado)\b/.test(normalize(q))&&!/cuanto tiempo|tiempo (se tarda|necesito)/.test(normalize(q))
function sky(code){
 if(code===0)return '☀️ Despejado'
 if(code===1)return '🌤️ Poco nuboso'
 if(code===2)return '⛅ Intervalos nubosos'
 if(code===3)return '☁️ Cubierto'
 if(code<50)return '🌫️ Niebla'
 if(code<60)return '🌦️ Llovizna'
 if(code<70)return '🌧️ Lluvia'
 if(code<80||code===85||code===86)return '🌨️ Nieve'
 if(code<90)return '🌦️ Chubascos'
 return '⛈️ Tormentas'
}
const dayLabel=new Intl.DateTimeFormat('es-ES',{weekday:'short',day:'numeric',month:'short',timeZone:'Atlantic/Canary'})
let request
async function showWeather(question='',preview=false){
 const query=normalize(question)
 const match=Object.keys(towns).find(name=>query.includes(normalize(name)))
 if(match)town.value=match
 const name=town.value
 const [latitude,longitude]=towns[name]
 const params=new URLSearchParams({latitude,longitude,daily:fields.join(','),timezone:'Atlantic/Canary',forecast_days:7})
 if(!preview&&!weather.open)weather.showModal()
 weather.scrollTop=0
 week.textContent='Consultando la previsión…'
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
   return [i===0?'Hoy':i===1?'Mañana':day,sky(code),Math.round(max)+'° / '+Math.round(min)+'°','Lluvia '+Math.round(rain)+' % · Viento máx. '+Math.round(wind)+' km/h']
  })
  $("today").textContent=name+' · Hoy '+days[0][2]
  const focus=query.includes('pasado manana')?2:query.includes('manana')?1:0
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
  if(question)message(name+' · '+days[focus].join(' · ')+'\nFuente: Open-Meteo')
 }catch{
  if(controller!==request)return
  week.textContent='No se pudo cargar la previsión. Puedes consultar AEMET o volver a intentarlo.'
  const retry=document.createElement('button')
  retry.textContent='Reintentar'
  retry.onclick=()=>showWeather(question)
  week.append(retry)
  if(question)message('No se pudo consultar el tiempo en '+name+'. Prueba de nuevo en unos minutos.')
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
