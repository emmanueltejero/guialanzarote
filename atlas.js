// The public Airbnb location is approximate. Use the street address for directions.
const gacAddress='Calle Princesa Teguise, 34, 35510 Tías, Las Palmas, España'
const gacPoint=[28.9245,-13.6613]
const atlasLabels={
 all:[labels.Todo,'map'],
 beach:[labels.Playas,'waves'],
 sights:[tr('Visitas','Sights','Ausflüge',"À voir","Da vedere"),'camera'],
 cafe:[tr('Desayuno','Breakfast','Frühstück',"Petit déjeuner","Colazione"),'coffee'],
 food:[tr('Comer y beber','Food & drink','Essen & Trinken',"Où manger","Dove mangiare"),'utensils'],
 pharmacy:[nearby[2][0],'cross']
}
const nearTitle=tr('Cerca de Gacomar','Near Gacomar','Rund um Gacomar',"Près de Gacomar","Vicino a Gacomar")
const islandTitle=tr('Mapa de Lanzarote','Lanzarote map','Lanzarote-Karte',"Carte de Lanzarote","Mappa di Lanzarote")
const approx=tr('Ubicación aproximada','Approximate location','Ungefährer Standort',"Position approximative","Posizione approssimativa")
const walkText=tr('Ir a pie','Walk there','Zu Fuß',"Y aller à pied","Vai a piedi")
const driveText=tr('Ir en coche','Drive there','Mit dem Auto',"Y aller en voiture","Vai in auto")
const directText=tr('en línea recta','in a straight line','Luftlinie',"à vol d’oiseau","in linea d’aria")
const mapsUrl='https://www.google.com/maps/'
const supermarkets=mapsUrl+'search/?'+new URLSearchParams({api:1,query:'Supermercados cerca de '+gacAddress})
// Tourism reference points from holaislascanarias.com and approximate town centres.
const guidePoints={
 // Approximate beach locations
 bastian:[28.994,-13.496],
 jablillo:[28.994,-13.489],
 flamingo:[28.856,-13.84],
 cucharas:[29.001,-13.487],
 garita:[29.127,-13.465],
 reducto:[28.956,-13.558],
 honda:[28.952,-13.59],
 quemada:[28.906,-13.737],
 canteria:[29.224,-13.46],
 janubiobeach:[28.936,-13.834],
 caldera:[29.044056,-13.682056],charcones:[28.90526,-13.85443],
 corona:[29.186327,-13.482377],bajorisco:[29.185721,-13.510855],malpaso:[29.131806,-13.513611],
 // Approximate lagoon reference from holaislascanarias.com/espacios-naturales/lanzarote/charco-de-los-clicos/
 clicos:[28.977147,-13.827658],
 timanfaya:[29.012623,-13.769578],papagayo:[28.84292,-13.78813],teguise:[29.059188,-13.562594],
 famara:[29.115813,-13.553589],geria:[28.969276,-13.714922],golfo:[28.981876,-13.830538],
 jameos:[29.157859,-13.432305],dorada:[28.862489,-13.823704],arrieta:[29.132569,-13.459073],
 cueva:[29.16065,-13.43935],mirador:[29.214393,-13.481267],cactus:[29.080486,-13.476079],
 campesino:[29.015784,-13.615322],castillo:[28.970968,-13.533175],
 grande:[28.92087,-13.65814],chica:[28.91987,-13.66865],avenida:[28.9199,-13.652],
 pocillos:[28.92751,-13.63525],matagorda:[28.92729,-13.62733],janubio:[28.938,-13.821019],
 hervideros:[28.953739,-13.833289],charco:[28.963,-13.548],cuervo:[28.991104,-13.692037],
 haria:[29.146,-13.499],blanco:[29.215678,-13.437567],graciosa:[29.232,-13.503],
 mujeres:[29.145,-13.449],yaiza:[28.952,-13.765],fundacion:[29.00219,-13.54752]
}
// COFLP public directory via github.com/zclut/farmaguardia-canarias/data/shifts.json.
// No assumptions about which pharmacy is open or on duty.
const atlasItems=[
 {name:'Farmacia Salas Nuez',address:'Av. de las Playas, 1',type:'pharmacy',coords:[28.921369,-13.666507]},
 {name:'Farmacia Perdomo Peña',address:'Av. de las Playas, 49 · CC Los Arcos',type:'pharmacy',coords:[28.919707,-13.652278]},
 {name:'Farmacia Núñez Martín',address:'C. Roque Nublo, 11',type:'pharmacy',coords:[28.921118,-13.671202]},
 ...places.map(([name,type,zone],i)=>({
  name,address:labels[zone],type:type==='Playas'?'beach':'sights',place:i,
  coords:guidePoints[photos[i]],destination:mapLabel(i)
 })).filter(item=>item.coords),
  ...venues.filter(v=>v.coords).map(v=>({
  name:v.name,address:v.address+', '+v.town,coords:v.coords,venue:v,
  type:v.types.includes('cafe')?'cafe':'food'
 }))
]
for(const item of atlasItems){
 item.metres=L.latLng(gacPoint).distanceTo(item.coords)
 item.local=item.metres<=1500
}
function atlasDistance(item){
 const m=Math.round(item.metres/100)*100
 return '≈ '+(m<1000?m+' m':(m/1000).toLocaleString(lang)+' km')
}
function atlasDirections(item){
 const destination=item.destination||[item.name,item.address,item.venue?'Lanzarote':'Puerto del Carmen, Lanzarote'].join(', ')
 const params=new URLSearchParams({api:1,origin:gacAddress,destination,travelmode:item.local?'walking':'driving'})
 if(item.venue)params.set('destination_place_id',item.venue.id)
 return mapsUrl+'dir/?'+params
}
const atlasLink=(url,title)=>`<a href="${url}" target="_blank" rel="noopener">${title} ↗</a>`
function routeLink(item){
 if(['graciosa','charcones'].includes(photos[item.place]))return atlasLink(mapsUrl+'search/?api=1&query='+encodeURIComponent(item.destination),'Google Maps')
 return atlasLink(atlasDirections(item),item.local?walkText:driveText)
}
const atlasHome=atlasLink(mapsUrl+'dir/?'+new URLSearchParams({api:1,destination:gacAddress}),tr('Volver a Gacomar','Back to Gacomar','Zurück zu Gacomar',"Retour à Gacomar","Ritorno a Gacomar"))
const groceryRoute=mapsUrl+'dir/?'+new URLSearchParams({api:1,origin:gacAddress,destination:'Lidl, Puerto del Carmen, Lanzarote',travelmode:'walking'})
const atlasShopping=atlasLink(supermarkets,tr('Buscar supermercados','Find supermarkets','Supermärkte suchen',"Trouver un supermarché","Cerca supermercati"))
// Use the same starting point for the existing shortcuts in the guest section.
const guestLinks=$('guest').querySelector('.links').querySelectorAll('a')
guestLinks[0].href=atlasDirections(atlasItems.find(item=>photos[item.place]==='grande'))
guestLinks[1].href=supermarkets
guestLinks[2].href=mapsUrl+'search/?'+new URLSearchParams({api:1,query:'Farmacias cerca de '+gacAddress})
$('mapa').innerHTML=`
 <div class="atlasTitle"><div><b>${icon('map-pin')} Puerto del Carmen</b><h2 id="atlasTitle"></h2></div>
 <div id="atlasModes"><button data-mode="near">${icon('footprints')}${tr('A pie','On foot','Zu Fuß',"À pied","A piedi")}</button>
 <button data-mode="island">${icon('map')}${tr('Toda la isla','Whole island','Ganze Insel',"Toute l’île","Tutta l’isola")}</button></div></div>
 <div id="atlasFilters"></div>
 <div id="atlasShops" hidden></div>
 <div class="atlasPanel">
 <div class="atlasCanvas"><div id="atlasMap" role="region" aria-labelledby="atlasTitle"></div>
 <button id="atlasReset">${icon('compass')}${tr('Centrar','Recenter','Zentrieren',"Recentrer","Ricentra")}</button></div>
 <div class="atlasSide"><div id="atlasCount" role="status"></div><div id="atlasList"></div></div>
 </div>
 <div class="atlasNotes"><div>${icon('house')}${atlasHome}</div><div>${icon('camera')}<button id="explorePuerto">${tr('Explorar Puerto del Carmen','Explore Puerto del Carmen','Puerto del Carmen entdecken',"Explorer Puerto del Carmen","Esplora Puerto del Carmen")} →</button></div></div>
 <small>${tr('Distancias aproximadas en línea recta desde la zona de Gacomar. Abre la ruta en Google Maps para ver el tiempo y el recorrido desde el apartamento.','Approximate straight-line distances from the Gacomar area. Open directions in Google Maps for the route and travel time from the apartment.','Die Entfernungen ab Gacomar sind ungefähre Luftlinien. Google Maps zeigt die Route und die Dauer ab der Wohnung.',"Distances approximatives à vol d’oiseau depuis Gacomar. Ouvrez Google Maps pour le trajet et sa durée depuis l’appartement.","Distanze indicative in linea d’aria da Gacomar. Aprite Google Maps per percorso e durata dall’appartamento.")}</small>
 <small id="atlasOffline" hidden>${tr('Callejero no disponible. Vista esquemática de las ubicaciones.','Street map unavailable. Showing an outline map.','Straßenkarte nicht verfügbar. Schematische Ansicht.',"Plan indisponible. Carte simplifiée.","Mappa stradale non disponibile. Mappa semplificata.")}</small>`

$('explorePuerto').onclick=()=>showPlaces('Puerto')
const atlas=L.map('atlasMap',{
 minZoom:9,maxZoom:19,scrollWheelZoom:false,zoomControl:false,zoomSnap:0.5,
 maxBounds:[[28.45,-14.5],[29.65,-12.95]],attributionControl:false
})
L.control.zoom({zoomInTitle:tr('Acercar','Zoom in','Vergrößern',"Zoom avant","Ingrandisci"),zoomOutTitle:tr('Alejar','Zoom out','Verkleinern',"Zoom arrière","Riduci")}).addTo(atlas)
L.control.attribution({prefix:false}).addTo(atlas)
// Natural Earth 1:10m land, public domain. Overview only.
const coastline=[[[29.28461,-13.48668],[29.26626,-13.4779],[29.24266,-13.49201],[29.22626,-13.51708],[29.2294,-13.54125],[29.2368,-13.54125],[29.25121,-13.52575],[29.27351,-13.51793],[29.28946,-13.50817],[29.28461,-13.48668]],[[29.23994,-13.48298],[29.24331,-13.4654],[29.23298,-13.4466],[29.20893,-13.41779],[29.18871,-13.4276],[29.17243,-13.43151],[29.159,-13.43879],[29.14741,-13.45873],[29.13215,-13.46239],[29.1186,-13.45914],[29.10407,-13.45401],[29.08601,-13.45189],[29.07893,-13.45385],[29.06574,-13.46227],[29.05805,-13.46557],[29.04975,-13.46622],[29.03217,-13.46459],[29.02391,-13.46557],[28.99946,-13.48204],[28.97748,-13.51049],[28.96174,-13.54304],[28.95136,-13.58995],[28.94204,-13.59972],[28.9326,-13.60757],[28.92837,-13.61978],[28.92723,-13.63549],[28.92259,-13.65844],[28.92154,-13.67439],[28.9147,-13.7093],[28.89647,-13.73607],[28.87031,-13.75719],[28.83959,-13.77465],[28.83959,-13.78087],[28.85346,-13.79149],[28.85908,-13.81212],[28.85944,-13.85969],[28.8649,-13.8673],[28.87686,-13.87365],[28.88882,-13.87633],[28.89423,-13.87304],[28.89741,-13.86193],[28.90498,-13.85342],[28.92154,-13.84293],[28.93789,-13.8391],[28.98721,-13.83507],[29.00039,-13.8321],[29.04808,-13.79849],[29.06489,-13.78087],[29.07404,-13.76684],[29.08063,-13.75056],[29.08466,-13.73143],[29.08601,-13.70889],[29.09089,-13.69017],[29.11603,-13.65648],[29.12694,-13.63683],[29.13239,-13.61828],[29.13426,-13.60237],[29.13422,-13.55118],[29.13825,-13.53722],[29.15029,-13.52611],[29.17475,-13.51399],[29.20816,-13.50316],[29.22508,-13.49547],[29.23994,-13.48298]]]
const outline=L.polygon(coastline,{stroke:false,fillColor:'#f6efd9',fillOpacity:1,interactive:false})
const streets=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
 maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
})
// When the street layer is unavailable, use distance rings instead of
// displaying the low-resolution island outline at street scale.
const rings=L.layerGroup()
for(const radius of [500,1000,1500]){
 L.circle(gacPoint,{radius,weight:1.2,color:'#529288',fillOpacity:0.035,dashArray:'5 4',interactive:false}).addTo(rings)
 L.marker([gacPoint[0]+radius/111195,gacPoint[1]],{
  icon:L.divIcon({className:'ringLabel',html:(radius===500?'500 m':(radius/1000).toLocaleString(lang)+' km'),iconSize:[56,22]}),
  keyboard:false,interactive:false,zIndexOffset:-500
 }).addTo(rings)
}
function updateBase(){
 const offline=!$('atlasOffline').hidden
 const close=atlas.getZoom()>11.5
 $('atlasMap').classList.toggle('rings',offline&&close)
 if(offline&&!close)outline.addTo(atlas)
 else outline.remove()
 if(offline&&close)rings.addTo(atlas)
 else rings.remove()
}
atlas.on('zoomend',updateBase)
streets.on('load',()=>{
 $('atlasOffline').hidden=!!$('atlasMap').querySelector('.leaflet-tile-loaded[src^="https:"]')
 updateBase()
})
const atlasPins=L.markerClusterGroup({
 maxClusterRadius:42,showCoverageOnHover:false,animate:false,
 iconCreateFunction:group=>L.divIcon({className:'atlasCluster',html:String(group.getChildCount()),iconSize:[38,38]})
})
function atlasIcon(type){
 const size=type==='home'?42:34
 return L.divIcon({html:icon(type==='home'?'house':atlasLabels[type][1]),className:'atlasPin '+type,iconSize:[size,size],popupAnchor:[0,-size/2]})
}
const homePin=L.marker(gacPoint,{icon:atlasIcon('home'),title:'Gacomar',zIndexOffset:2000})
 .bindPopup(`<h4>Gacomar</h4>${approx}<br>${atlasHome}`)
let atlasMode='near',atlasFilter='all',visibleItems=[]
function fitAtlas(){
 atlas.closePopup()
 atlas.fitBounds([gacPoint,...visibleItems.map(item=>item.coords)],{padding:[36,44],maxZoom:16,animate:false})
}
function makePopup(item){
 const box=document.createElement('div')
 const v=item.venue
 const breakfast=atlasFilter==='cafe'&&item.type!=='cafe'
 const meal=breakfast?tr('Preguntad por el horario de desayuno antes de ir.','Check breakfast hours before visiting.','Erkundigt euch vorab nach den Frühstückszeiten.',"Vérifiez les horaires du petit déjeuner.","Verificate gli orari della colazione."):v?.tip
 const info=v?'★ '+diningScore(v)+' · '+diningReviews(v)+'<br>'+meal:item.address
 box.innerHTML=`<h4>${item.name}</h4><p>${info}</p>${routeLink(item)}`
 if(item.place!==undefined){
  const button=document.createElement('button')
  button.textContent=tr('Ver ficha','Details','Details',"Détails","Dettagli")
  button.onclick=()=>openPlace(item.place)
  box.append(button)
 }
 return box
}
function atlasMatches(mode,type){
 return atlasItems.filter(item=>(mode==='island'||item.local)&&(type==='all'||item.type===type||type==='food'&&item.type==='cafe'||
   type==='cafe'&&item.venue?.features.includes('breakfast')))
  .sort((a,b)=>a.metres-b.metres)
}
function renderAtlas(){
 const local=atlasMode==='near'
 $('atlasShops').hidden=true
 shopsButton.setAttribute('aria-expanded',false)
 $('atlasTitle').textContent=local?nearTitle:islandTitle
 for(const button of $('atlasModes').children)button.setAttribute('aria-pressed',button.dataset.mode===atlasMode)
 for(const button of $('atlasFilters').children)button.setAttribute('aria-pressed',button.dataset.category===atlasFilter)
 atlas.closePopup()
 atlasPins.clearLayers()
 visibleItems=atlasMatches(atlasMode,atlasFilter)
 const n=visibleItems.length
 $('atlasCount').textContent=n+' '+(n===1?tr('lugar','place','Ziel',"lieu","luogo"):tr('lugares','places','Ziele',"lieux","luoghi"))+' · '+tr('Desde Gacomar','From Gacomar','Ab Gacomar',"Depuis Gacomar","Da Gacomar")
 $('atlasList').replaceChildren()
 for(const item of visibleItems){
  const symbol=atlasFilter==='cafe'?'cafe':item.type
  const marker=L.marker(item.coords,{title:item.name,icon:atlasIcon(symbol)}).bindPopup(()=>makePopup(item),{maxWidth:215})
  atlasPins.addLayer(marker)
  const row=document.createElement('div')
  row.className='atlasRow'
  const main=document.createElement('button')
  const subtitle=item.venue?'★ '+diningScore(item.venue)+' · '+item.venue.town:item.address
  main.innerHTML=`<i class="${symbol}">${icon(atlasLabels[symbol][1])}</i><div>${item.name}<small>${subtitle}</small></div>`
  main.onclick=()=>{
   const canvas=$('atlasMap')
   if(canvas.getBoundingClientRect().top<100||canvas.getBoundingClientRect().bottom>innerHeight)canvas.scrollIntoView({block:'center'})
   atlas.closePopup()
   atlas.setView(item.coords,17,{animate:false})
   atlasPins.zoomToShowLayer(marker,()=>marker.openPopup())
  }
  row.append(main)
  row.insertAdjacentHTML('beforeend',`<div><small>${atlasDistance(item)}</small>${routeLink(item)}</div>`)
  row.querySelector('a').setAttribute('aria-label',row.querySelector('a').textContent+' · '+item.name)
  $('atlasList').append(row)
 }
 $('atlasList').scrollTop=0
 fitAtlas()
}
function openAtlas(mode,type='all'){
 atlasMode=mode
 atlasFilter=type
 renderAtlas()
 visitPage('mapa')
}
for(const button of $('atlasModes').children)button.onclick=()=>{
 atlasMode=button.dataset.mode
 atlasFilter='all'
 renderAtlas()
}
for(const [type,[label,symbol]] of Object.entries(atlasLabels)){
 const button=document.createElement('button')
 button.dataset.category=type
 button.innerHTML=(type==='all'?'':icon(symbol))+label
 button.onclick=()=>{atlasFilter=type;renderAtlas()}
 $('atlasFilters').append(button)
}
const shopsButton=document.createElement('button')
shopsButton.setAttribute('aria-controls','atlasShops')
shopsButton.innerHTML=icon('shopping-basket')+nearby[1][0]+icon('chevron-down')
shopsButton.onclick=()=>{
 $('atlasShops').hidden=!$('atlasShops').hidden
 shopsButton.setAttribute('aria-expanded',!$('atlasShops').hidden)
}
$('atlasFilters').append(shopsButton)
$('atlasReset').onclick=fitAtlas
renderAtlas()
homePin.addTo(atlas)
atlasPins.addTo(atlas)
new ResizeObserver(()=>{atlas.invalidateSize();fitAtlas()}).observe($('atlasMap'))
const loadMap=new IntersectionObserver(entries=>{
 if(entries.some(entry=>entry.isIntersecting)){
  streets.addTo(atlas)
  loadMap.disconnect()
 }
},{rootMargin:'250px'})
loadMap.observe($('atlasMap'))

function showAtlasAnswer(question){
 const q=normalize(question)
 const shopping=/supermercad|supermarket|supermarkt|supermarkte|grocer|\blidl\b|hacer la compra|einkaufen/.test(q)
 const pharmacy=/farmacia|pharmac|chemist|apothek/.test(q)
 const around=/cerca de (aqui|casa|gacomar|la casa|mi apartamento|la vivienda)|cerca del apartamento|nearby|near (me|gacomar|the apartment)|in der nahe|rund um gacomar/.test(q)
 const mapRequest=/\b(mapa|map|karte)\b/.test(q)
 if(!shopping&&!pharmacy&&!around&&!mapRequest)return false
 const mode=mapRequest&&!around&&!pharmacy&&!shopping?'island':'near'
 const type=pharmacy?'pharmacy':/playa|beach|strand/.test(q)?'beach':/caf[e]|brunch|desayun|breakfast|fruhstuck|coffee|kaffee/.test(q)?'cafe':/restaur|comer|cenar|tapas|essen|food|eat|dinner/.test(q)?'food':'all'
 const title=mode==='near'?nearTitle:islandTitle
 const lines=[]
 if(shopping)lines.push(tr('Buscad supermercados cerca de la calle Princesa Teguise.','Search for supermarkets around Calle Princesa Teguise.','Sucht nach Supermärkten rund um die Calle Princesa Teguise.',"Cherchez un supermarché près de Calle Princesa Teguise.","Cercate supermercati vicino a Calle Princesa Teguise."))
 if(pharmacy)lines.push(tr('Confirmad los horarios y las guardias antes de salir.','Check opening hours and duty rotas before setting out.','Prüft vorab Öffnungszeiten und Notdienst.',"Vérifiez les horaires et les pharmacies de garde avant de partir.","Verificate orari e farmacie di turno prima di uscire."))
 if(!shopping||pharmacy){
  lines.push(title+' · '+directText)
  for(const item of atlasMatches(mode,type).slice(0,3))lines.push(item.name+' · '+atlasDistance(item))
 }
 message(lines.join('\n'))
 if(shopping)$('log').insertAdjacentHTML('beforeend','<div class="diningLink">'+atlasShopping+'</div>')
 const button=document.createElement('button')
 button.textContent=title+' →'
 button.onclick=()=>{$('chat').close();openAtlas(mode,type);if(shopping)shopsButton.click()}
 $('log').append(button)
 $('log').scrollTop=$('log').scrollHeight
 return true
}
