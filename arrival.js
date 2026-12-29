const airportName='Aeropuerto César Manrique-Lanzarote (ACE), Lanzarote, España'
const arrivalTitle=tr('Del aeropuerto a Gacomar','From the airport to Gacomar','Vom Flughafen zum Gacomar')
const arrivalAddress='C. Princesa Teguise, 34, Puerto del Carmen, 35510 Tías, Las Palmas'
function arrivalRoute(mode,origin=airportName,destination=arrivalAddress){
 const params=new URLSearchParams({api:1,destination,travelmode:mode})
 if(origin)params.set('origin',origin)
 return mapsUrl+'dir/?'+params
}
const arrivalBus='https://www.arrecifebus.com/index.php?lang=es'
const arrivalCards=[
 ['car','Taxi',
  tr('Calcula unos 15–25 € por trayecto como orientación. Ve a la parada oficial de llegadas y enseña la dirección. El importe depende del taxímetro, la hora y los suplementos.',
     'Allow roughly €15–25 per trip. Go to the official taxi rank at arrivals and show the address. The metered fare depends on the time and surcharges.',
     'Plane etwa 15–25 € pro Fahrt ein. Zeige die Adresse am offiziellen Taxistand bei der Ankunft. Der Fahrpreis hängt von Taxameter, Uhrzeit und Zuschlägen ab.'),
  atlasLink('https://turismolanzarote.com/taxis-en-lanzarote/',tr('Contactos de taxi','Taxi contacts','Taxikontakte'))],
 ['bus',tr('Guagua','Bus','Bus'),
  tr('Busca las paradas de autobús de la T1 o la T2. Consulta las líneas 161 y 261 hacia Playa Blanca por Puerto del Carmen. Comprueba el servicio de tu día y confirma con el conductor dónde bajar para el número 34.',
     'Look for the T1 or T2 bus stop. Check routes 161 and 261 towards Playa Blanca via Puerto del Carmen for your travel day. Show the driver the address and ask where to get off for number 34.',
     'Suche die Haltestelle an T1 oder T2. Prüfe für deinen Reisetag die Linien 161 und 261 Richtung Playa Blanca über Puerto del Carmen. Zeige dem Fahrer die Adresse und frage nach der Haltestelle für Hausnummer 34.'),
  atlasLink(arrivalBus,tr('Horarios y paradas','Timetables and stops','Fahrpläne und Haltestellen'))+
  atlasLink(arrivalRoute('transit'),tr('Ver trayecto','Plan journey','Verbindung suchen'))+
  '<a href="tel:+34928811522">+34 928 811 522</a>'],
 ['circle-parking',tr('Coche y aparcamiento','Car hire and parking','Mietwagen und Parken'),
  tr('Comprueba en la reserva dónde recoger el coche. Sigue la LZ-2 hacia Yaiza y la salida hacia Puerto del Carmen por la LZ-40. Hay aparcamiento gratuito en la calle según disponibilidad. Respeta las señales y los vados.',
     'Check your booking for the pickup location. Follow the LZ-2 towards Yaiza and take the LZ-40 towards Puerto del Carmen. Free street parking depends on availability. Check signs and keep driveways clear.',
     'Prüfe den Abholort in deiner Buchung. Folge der LZ-2 Richtung Yaiza und dann der LZ-40 nach Puerto del Carmen. Kostenlose Parkplätze an der Straße je nach Verfügbarkeit. Schilder beachten und Einfahrten freihalten.'),
  atlasLink(arrivalRoute('driving'),tr('Ruta en coche','Driving directions','Autoroute'))+
  atlasLink('https://turismolanzarote.com/alquiler-de-vehiculos/',tr('Alquiler de coches','Car rental','Autovermietungen'))]
]
const arrival=document.createElement('section')
arrival.id='llegada'
arrival.innerHTML=`<b>${icon('plane')} ACE · Puerto del Carmen</b>
 <h3>${arrivalTitle}</h3>
 <div class="arrivalAddress"><address>${arrivalAddress}</address>
 <button id="copyAddress" aria-live="polite">${tr('Copiar dirección','Copy address','Adresse kopieren')}</button></div>
 <div class="arrivalCards">${arrivalCards.map(([symbol,title,tip,links])=>`<article><h4>${icon(symbol)}${title}</h4><p>${tip}</p><div>${links}</div></article>`).join('')}</div>
 <p>${tr('Al llegar al número 34, sigue las instrucciones de entrada que te envió el anfitrión por Airbnb o en la reserva directa.',
 'At number 34, follow the check-in instructions your host sent via Airbnb or with your direct booking.',
 'An Hausnummer 34 folge den Zugangshinweisen des Gastgebers bei Airbnb oder aus der Direktbuchung.')}</p>
 ${atlasLink(arrivalRoute('walking',''),tr('Caminar desde mi ubicación','Walk from my location','Zu Fuß ab meinem Standort'))}`
$('guest').querySelector('.gallery').after(arrival)
const copyAddress=$('copyAddress')
copyAddress.onclick=async()=>{
 try{
  await navigator.clipboard.writeText(arrivalAddress)
  copyAddress.textContent=tr('Dirección copiada','Address copied','Adresse kopiert')
 }catch{
  const range=document.createRange()
  range.selectNodeContents(arrival.querySelector('address'))
  const selection=window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
  copyAddress.textContent=tr('Copia el texto seleccionado','Copy selected text','Markierten Text kopieren')
 }
}
guestLinks[3].href=arrivalRoute('driving',arrivalAddress,airportName)
guestLinks[3].textContent=tr('Volver al aeropuerto','Back to the airport','Zurück zum Flughafen')+' ↗'
const arrivalShortcut=document.createElement('button')
arrivalShortcut.textContent=arrivalTitle
arrivalShortcut.onclick=()=>arrival.scrollIntoView()
document.querySelector('.homeMore').prepend(arrivalShortcut)
if(location.hash==='#llegada')arrival.scrollIntoView()
function arrivalAnswer(question){
 const q=normalize(question)
 if(!/aeropuerto|airport|flughafen|como llegar a gacomar|how to get to gacomar/.test(q))return false
 const choice=/taxi/.test(q)?0:/bus|guagua|161|261/.test(q)?1:/coche|car hire|driv|mietwagen/.test(q)?2:-1
 const tip=choice>=0?arrivalCards[choice][2]:tr('Elige taxi, guagua o coche y consulta las indicaciones de llegada.','Choose a taxi, bus or car and see arrival directions.','Wähle Taxi, Bus oder Auto und sieh dir die Anreise an.')
 message(arrivalTitle+'\n'+arrivalAddress+'\n'+tip)
 const box=document.createElement('div')
 box.className='serviceReply'
 box.innerHTML=(choice>=0?arrivalCards[choice][3]:'')+`<button>${arrivalTitle} →</button>`
 box.querySelector('button').onclick=()=>{$('chat').close();arrival.scrollIntoView()}
 $('log').append(box)
 $('log').scrollTop=$('log').scrollHeight
 return true
}
