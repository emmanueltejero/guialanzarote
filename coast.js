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
 const response=await fetch('https://'+base+'?'+params,{signal:AbortSignal.timeout(9000)})
 if(!response.ok)throw Error()
 const rows=await response.json()
 return Object.fromEntries(names.map((name,i)=>{
  const daily=rows[i]?.daily
  if(!daily?.time?.includes(localDay()))throw Error()
  return [name,{name,daily}]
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
<small>${tr('Máximos diarios por zona. El oleaje en la costa puede variar. Antes del baño, consulta las banderas y a los socorristas.','Daily area peaks. Surf can vary locally. Check flags and ask lifeguards before swimming.','Tageshöchstwerte der Region. Lokaler Wellengang kann abweichen. Vor dem Baden Flaggen und Badeaufsicht beachten.')} · <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> · <a href="https://www.aemet.es/es/eltiempo/prediccion/avisos" target="_blank" rel="noopener">AEMET ↗</a></small>`
$('allSea').onclick=()=>showPlaces('Playas')
$('planStay').onclick=()=>ask(tr('Ruta de 3 días','3 day itinerary','Reiseplan für 3 Tage'))
coast.querySelector('select').onchange=loadCoast
$('compareSea').onclick=loadCoast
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
  const info=valid?`${Math.round(wind)} km/h · ${waves.toFixed(1)} m`:tr('Sin datos','No data','Keine Daten')
  card.innerHTML=`${photo(i)}<span>${name}<strong>${places[i][0]} ↗</strong>${info}</span>`
  card.onclick=()=>openPlace(i)
  list.append(card)
 }
}
if(location.hash==='#playas')loadCoast()
