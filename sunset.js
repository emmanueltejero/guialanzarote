const sunsetSpots=[
 ['golfo',tr('Desde el paseo del pueblo, mirad al oeste sobre el Atlántico. Quedaos después a cenar junto al mar.','Look west across the Atlantic from the village promenade. Stay for dinner by the sea.','Schaut von der Promenade nach Westen über den Atlantik. Bleibt danach zum Abendessen am Meer.',"Admirez l’Atlantique à l’ouest depuis la promenade du village. Dînez face à la mer.","Ammirate l’Atlantico a ovest dal lungomare del paese. Cenate sul mare.")],
 ['famara',tr('Buscad el reflejo del risco en la arena mojada con marea baja. Llevad algo de abrigo para el viento.','At low tide, look for the cliffs reflected in the wet sand. Bring a jacket for the wind.','Bei Ebbe spiegeln sich die Klippen im nassen Sand. Nehmt eine Jacke gegen den Wind mit.',"À marée basse, les falaises se reflètent sur le sable. Prévoyez une veste contre le vent.","Con la bassa marea le scogliere si riflettono sulla sabbia. Portate una giacca per il vento.")],
 ['janubio',tr('Desde el mirador público, observad cómo cambia el color de las salinas. Respetad los accesos privados.','Watch the colours of the salt pans change from the public viewpoint. Keep clear of private paths.','Beobachtet vom öffentlichen Aussichtspunkt den Farbwechsel der Salinen. Bleibt auf öffentlichen Wegen.',"Admirez les couleurs des salines depuis le belvédère public. Évitez les chemins privés.","Ammirate i colori delle saline dal belvedere pubblico. Evitate i sentieri privati.")]
]
const sunsetClock=new Intl.DateTimeFormat(lang,{timeZone:'Atlantic/Canary',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
const sunsetDay=offset=>new Date(Date.parse(localDay()+'T12:00Z')+offset*86400000)
// NOAA fractional-year approximation for sunset, standard zenith 90.833 degrees.
function sunsetTime(date,[lat,lon]){
 const year=date.getUTCFullYear()
 const start=Date.UTC(year,0,1)
 const g=2*Math.PI*(date.getTime()-start-6*3600000)/(Date.UTC(year+1,0,1)-start)
 const {sin,cos,acos,tan}=Math
 const eq=229.18*(.000075+.001868*cos(g)-.032077*sin(g)-.014615*cos(2*g)-.040849*sin(2*g))
 const dec=.006918-.399912*cos(g)+.070257*sin(g)-.006758*cos(2*g)+.000907*sin(2*g)-.002697*cos(3*g)+.00148*sin(3*g)
 const rad=Math.PI/180
 const hour=acos(cos(90.833*rad)/(cos(lat*rad)*cos(dec))-tan(lat*rad)*tan(dec))/rad
 return new Date(date.getTime()+Math.round(4*(hour-lon)-eq)*60000)
}
const sunsetTitle=tr('Atardeceres','Sunsets','Sonnenuntergänge',"Couchers de soleil","Tramonti")
const sunsetNote=tr('Horas aproximadas de Canarias. Las nubes y el relieve pueden ocultar el sol antes.','Approximate Canary Islands times. Clouds and terrain may hide the sun earlier.','Ungefähre Ortszeiten auf den Kanaren. Wolken und Gelände können die Sonne früher verdecken.',"Heures approximatives aux Canaries. Les nuages et le relief peuvent masquer le soleil plus tôt.","Orari indicativi delle Canarie. Nuvole e rilievi possono nascondere il sole prima.")
$('atardecer').innerHTML=`<b>Lanzarote · ${tr('Costa oeste','West coast','Westküste',"Côte ouest","Costa ovest")}</b><div class="titleRow"><h2>${sunsetTitle}</h2><select id="sunDay" aria-label="${tr('Fecha','Date','Datum',"Date","Data")}"></select></div><p>${sunsetNote}</p><div id="sunCards" aria-live="polite"></div>`
let sunsetBase
function renderSunsets(){
 if(sunsetBase!==localDay()){
  sunsetBase=localDay()
  $('sunDay').replaceChildren()
  for(let i=0;i<7;i++)$('sunDay').add(new Option((i===0?tr('Hoy','Today','Heute',"Aujourd’hui","Oggi")+' · ':'')+dayLabel.format(sunsetDay(i)),i))
 }
 const date=sunsetDay(Number($('sunDay').value))
 $('sunCards').innerHTML=sunsetSpots.map(([slug,tip])=>{
  const time=sunsetTime(date,guidePoints[slug])
  const index=photos.indexOf(slug)
  const item=atlasItems.find(item=>item.place===index)
  return `<article><img loading="lazy" src="fotos/${slug}.webp" alt=""><time>${icon('sun')}${sunsetClock.format(time)}</time><h3>${places[index][0]}</h3><b>${tr('Llegad a las','Arrive by','Ankunft um',"Arriver avant","Arrivo entro")} ${sunsetClock.format(time-1800000)}</b><p>${tip}</p>${atlasLink(atlasDirections(item),tr('Desde Gacomar','From Gacomar','Ab Gacomar',"Depuis Gacomar","Da Gacomar"))}</article>`
 }).join('')
}
$('sunDay').onchange=renderSunsets
renderSunsets()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderSunsets()})
setInterval(()=>{if(sunsetBase!==localDay())renderSunsets()},60000)
function sunsetAnswer(question){
 const q=normalize(question)
 const offset=/pasado manana|day after tomorrow|ubermorgen/.test(q)?2:/manana|tomorrow|morgen/.test(q)?1:0
 const date=sunsetDay(offset)
 const slugs=sunsetSpots.map(([slug])=>slug)
 const lines=slugs.map(slug=>places[photos.indexOf(slug)][0]+' · '+sunsetClock.format(sunsetTime(date,guidePoints[slug])))
 message([dayLabel.format(date),...lines,sunsetNote].join('\n'),slugs.map(slug=>photos.indexOf(slug)))
 $('chat').querySelector('input').focus()
}
