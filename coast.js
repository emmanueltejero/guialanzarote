// Representative coastal forecasts, not measurements inside individual coves.
const coastAreas={
 'Puerto del Carmen':['chica','grande','pocillos','matagorda'],
 'Playa Blanca':['flamingo','dorada','papagayo'],
 'Costa Teguise':['jablillo','bastian','cucharas'],
 'Arrecife':['reducto','honda'],
 'Arrieta':['garita'],
 'Famara':['famara']
}
const tripAreas=['Puerto del Carmen','Arrieta','El Golfo','Playa Blanca','Famara','Arrecife','Haría','Costa Teguise']
let regionCache
async function regionalData(marine=false){
 const names=marine?Object.keys(coastAreas):tripAreas
 const coord=i=>names.map(name=>towns[name][i]).join(',')
 const params=new URLSearchParams({latitude:coord(0),longitude:coord(1),timezone:'Atlantic/Canary',
  daily:marine?'wave_height_max':fields.join(','),forecast_days:marine?1:7})
 const base=marine?'marine-api.open-meteo.com/v1/marine':'api.open-meteo.com/v1/forecast'
 if(marine)params.set('current','sea_surface_temperature')
 const signal=AbortSignal.timeout(9000)
 const request=()=>fetch('https://'+base+'?'+params,{signal})
 let response=await request()
 // Keep the wave forecast if a model rejects the optional temperature field.
 if(marine&&response.status===400){
  params.delete('current')
  response=await request()
 }
 if(!response.ok)throw Error()
 const rows=await response.json()
 return Object.fromEntries(names.map((name,i)=>{
  const daily=rows[i]?.daily
  if(!daily?.time?.includes(localDay()))throw Error()
  return [name,{name,daily,water:rows[i].current?.sea_surface_temperature}]
 }))
}
function regionalWeather(){
 if(!regionCache||Date.now()-regionCache.time>1800000||regionCache.day!==localDay()){
  regionCache={time:Date.now(),day:localDay(),data:regionalData().catch(()=>{regionCache=null;return {}})}
 }
 return regionCache.data
}
const coast=$('playas')
coast.innerHTML=`<b>LANZAROTE · ${tr('HOY','TODAY','HEUTE')}</b><h2>${tr('¿Qué playa elegir hoy?','Which beach today?','Welcher Strand heute?')}</h2>
<div class="seaBar"><select aria-label="${tr('Preferencia','Preference','Vorliebe')}">
<option value="cove">${tr('Calas y playas resguardadas','Sheltered beaches','Geschützte Strände')}</option>
<option value="walk">${tr('Pasear junto al mar','Seaside walks','Spaziergang am Meer')}</option>
<option value="near">${tr('Puerto del Carmen','Puerto del Carmen','Puerto del Carmen')}</option></select>
<button class="dark" id="compareSea">${tr('Comparar playas','Compare beaches','Strände vergleichen')}</button>
<button id="allSea">${tr('Todas las playas','All beaches','Alle Strände')} ↗</button>
<button id="planStay">${tr('Planificar mi viaje','Plan my trip','Reise planen')} ↗</button></div>
<p id="seaStatus" role="status"></p><div id="seaList"></div>
<small>${tr('Viento y olas máximos del día y temperatura superficial del agua por zona. El oleaje en la costa puede variar. Antes del baño, consulta las banderas y a los socorristas.','Daily wind and wave peaks and sea surface temperature by area. Surf can vary locally. Check flags and ask lifeguards before swimming.','Maximalwind, maximale Wellenhöhe und aktuelle Wassertemperatur der Region. Lokaler Wellengang kann abweichen. Vor dem Baden Flaggen und Badeaufsicht beachten.')} · <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> · <a href="https://www.aemet.es/es/eltiempo/prediccion/avisos" target="_blank" rel="noopener">AEMET ↗</a></small>`
$('allSea').onclick=()=>{
 resetBeachFilters()
 showPlaces('Playas')
}
function openBeachCatalog(){
 if(location.hash==='#catalogo-playas')$('allSea').click()
}
window.addEventListener('hashchange',openBeachCatalog)
openBeachCatalog()
$('planStay').onclick=()=>ask(tr('Ruta de 3 días','3 day itinerary','Reiseplan für 3 Tage'))
coast.querySelector('select').onchange=loadCoast
$('compareSea').onclick=loadCoast
const seaIcons={
 wind:'M3 8h11a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2.5-2.5M4 16h9a3 3 0 1 1-3 3',
 waves:'M2 9q2.5-4 5 0t5 0t5 0t5 0M2 15q2.5-4 5 0t5 0t5 0t5 0',
 water:'M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M12 9v9'
}
function seaMetric(key,label,value){
 return `<span class="seaMetric" title="${label}"><svg role="img" aria-label="${label}" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="${seaIcons[key]}"/></svg>${value}</span>`
}
async function loadCoast(){
 const button=$('compareSea'),status=$('seaStatus'),list=$('seaList')
 if(button.disabled)return
 button.disabled=true
 list.replaceChildren()
 status.textContent=tr('Consultando viento y oleaje…','Checking wind and waves…','Wind und Wellen werden geprüft …')
 const [air,sea]=await Promise.all([regionalWeather(),regionalData(true).catch(()=>({}))])
 button.disabled=false
 const mode=coast.querySelector('select').value
 const candidates=mode==='near'?coastAreas['Puerto del Carmen']:mode==='walk'?
  ['pocillos','dorada','cucharas','reducto','garita','famara']:['chica','flamingo','jablillo','reducto']
 const options=candidates.map(slug=>{
  const name=Object.keys(coastAreas).find(n=>coastAreas[n].includes(slug))
  const d=air[name]?.daily
  const wind=d?.wind_speed_10m_max?.[0],waves=sea[name]?.daily.wave_height_max?.[0],code=d?.weather_code?.[0]
  const valid=[wind,waves,code].every(Number.isFinite)
  const score=valid?wind+waves*20:Infinity
  return {slug,name,wind,waves,valid,score,rough:valid&&(wind>=30||waves>=1.5||code>=95)}
 }).sort((a,b)=>a.score-b.score)
 const mild=options.filter(o=>o.valid&&!o.rough)
 status.textContent=mild.length?tr('Menos viento y oleaje previstos en estas zonas','Lower forecast wind and waves in these areas','Weniger Wind und Wellen in diesen Regionen'):
 options.some(o=>o.valid)?tr('Condiciones adversas. Evita el baño y revisa los avisos.','Adverse conditions. Avoid swimming and check warnings.','Ungünstige Bedingungen. Nicht baden und Warnungen beachten.'):
 tr('Sin previsión completa. Explora las playas por ubicación.','Forecast incomplete. Browse beaches by location.','Prognose unvollständig. Strände nach Ort ansehen.')
 for(const {slug,name,wind,waves,valid} of (mild.length?mild:options).slice(0,3)){
  const i=photos.indexOf(slug),card=document.createElement('button')
  const water=sea[name]?.water
  const fmt=value=>value.toLocaleString(lang,{maximumFractionDigits:1})
  const badge=mild[0]?.slug===slug?`<span class="seaBadge">${tr('Recomendada hoy','Today’s pick','Heute empfohlen')}</span>`:''
  const distance=atlasDistance(atlasItems.find(item=>item.place===i))
  const info=valid?seaMetric('wind',tr('Viento','Wind','Wind'),Math.round(wind)+' km/h')+
   seaMetric('waves',tr('Oleaje','Waves','Wellen'),fmt(waves)+' m'):tr('Sin previsión','No forecast','Keine Vorhersage')
  const temp=Number.isFinite(water)?fmt(water)+' °C':'—'
  card.innerHTML=`${photo(i)}<span class="seaBody">${badge}${name}
   <strong>${places[i][0]} ↗</strong>
   <span class="seaStats">${info}${seaMetric('water',tr('Temperatura del agua','Water temperature','Wassertemperatur'),temp)}</span>
   <span class="seaDistance">Gacomar · ${distance} ${tr('en línea recta','straight line','Luftlinie')}</span></span>`
  card.onclick=()=>openPlace(i)
  list.append(card)
 }
}
if(location.hash==='#playas')loadCoast()
