const airportName='Aeropuerto César Manrique-Lanzarote (ACE), Lanzarote, España'
const arrivalTitle=tr('Del aeropuerto a Gacomar','From the airport to Gacomar','Vom Flughafen zum Gacomar',"De l’aéroport à Gacomar","Dall’aeroporto a Gacomar")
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
     'Plane etwa 15–25 € pro Fahrt ein. Zeige die Adresse am offiziellen Taxistand bei der Ankunft. Der Fahrpreis hängt von Taxameter, Uhrzeit und Zuschlägen ab.',"Comptez environ 15 à 25 € par trajet. Montrez l’adresse à la station officielle des arrivées. Le tarif dépend de l’heure et des suppléments.","Calcolate circa 15–25 € a tratta. Mostrate l’indirizzo al posteggio ufficiale degli arrivi. La tariffa dipende dall’ora e dai supplementi."),
  atlasLink('https://turismolanzarote.com/taxis-en-lanzarote/',tr('Contactos de taxi','Taxi contacts','Taxikontakte',"Contacter un taxi","Contatti taxi"))],
 ['bus',tr('Guagua','Bus','Bus',"Bus","Autobus"),
  tr('Busca las paradas de autobús de la T1 o la T2. Consulta las líneas 161 y 261 hacia Playa Blanca por Puerto del Carmen. Comprueba el servicio de tu día y confirma con el conductor dónde bajar para el número 34.',
     'Look for the T1 or T2 bus stop. Check routes 161 and 261 towards Playa Blanca via Puerto del Carmen for your travel day. Show the driver the address and ask where to get off for number 34.',
     'Suche die Haltestelle an T1 oder T2. Prüfe für deinen Reisetag die Linien 161 und 261 Richtung Playa Blanca über Puerto del Carmen. Zeige dem Fahrer die Adresse und frage nach der Haltestelle für Hausnummer 34.',"Aux arrêts T1 ou T2, vérifiez les lignes 161 et 261 vers Playa Blanca via Puerto del Carmen. Montrez l’adresse au chauffeur et demandez où descendre pour le nº 34.","Alle fermate T1 o T2 verificate le linee 161 e 261 per Playa Blanca via Puerto del Carmen. Mostrate l’indirizzo all’autista e chiedete dove scendere per il civico 34."),
  atlasLink(arrivalBus,tr('Horarios y paradas','Timetables and stops','Fahrpläne und Haltestellen',"Horaires et arrêts","Orari e fermate"))+
  atlasLink(arrivalRoute('transit'),tr('Ver trayecto','Plan journey','Verbindung suchen',"Calculer le trajet","Pianifica percorso"))+
  '<a href="tel:+34928811522">+34 928 811 522</a>'],
 ['circle-parking',tr('Coche y aparcamiento','Car hire and parking','Mietwagen und Parken',"Location et stationnement","Noleggio e parcheggio"),
  tr('Comprueba en la reserva dónde recoger el coche. Sigue la LZ-2 hacia Yaiza y la salida hacia Puerto del Carmen por la LZ-40. Hay aparcamiento gratuito en la calle según disponibilidad. Respeta las señales y los vados.',
     'Check your booking for the pickup location. Follow the LZ-2 towards Yaiza and take the LZ-40 towards Puerto del Carmen. Free street parking depends on availability. Check signs and keep driveways clear.',
     'Prüfe den Abholort in deiner Buchung. Folge der LZ-2 Richtung Yaiza und dann der LZ-40 nach Puerto del Carmen. Kostenlose Parkplätze an der Straße je nach Verfügbarkeit. Schilder beachten und Einfahrten freihalten.',"Vérifiez le lieu de retrait. Suivez la LZ-2 vers Yaiza puis la LZ-40 vers Puerto del Carmen. Stationnement gratuit selon disponibilité. Respectez les panneaux et les accès.","Verificate il punto di ritiro. Seguite la LZ-2 verso Yaiza e la LZ-40 verso Puerto del Carmen. Parcheggio gratuito secondo disponibilità. Rispettate i cartelli e i passi carrabili."),
  atlasLink(arrivalRoute('driving'),tr('Ruta en coche','Driving directions','Autoroute',"Itinéraire en voiture","Indicazioni in auto"))+
  atlasLink('https://turismolanzarote.com/alquiler-de-vehiculos/',tr('Alquiler de coches','Car rental','Autovermietungen',"Location de voiture","Autonoleggio"))]
]
const arrival=document.createElement('section')
arrival.id='llegada'
arrival.innerHTML=`<b>${icon('plane')} ACE · Puerto del Carmen</b>
 <h3>${arrivalTitle}</h3>
 <div class="arrivalAddress"><address>${arrivalAddress}</address>
 <button id="copyAddress" aria-live="polite">${tr('Copiar dirección','Copy address','Adresse kopieren',"Copier l’adresse","Copia indirizzo")}</button></div>
 <div class="arrivalCards">${arrivalCards.map(([symbol,title,tip,links])=>`<article><h4>${icon(symbol)}${title}</h4><p>${tip}</p><div>${links}</div></article>`).join('')}</div>
 <p>${tr('Al llegar al número 34, sigue las instrucciones de entrada que te envió el anfitrión por Airbnb o en la reserva directa.',
 'At number 34, follow the check-in instructions your host sent via Airbnb or with your direct booking.',
 'An Hausnummer 34 folge den Zugangshinweisen des Gastgebers bei Airbnb oder aus der Direktbuchung.',"Au nº 34, suivez les instructions envoyées par votre hôte via Airbnb ou avec votre réservation directe.","Al civico 34 seguite le istruzioni ricevute dall’host tramite Airbnb o con la prenotazione diretta.")}</p>
 ${atlasLink(arrivalRoute('walking',''),tr('Caminar desde mi ubicación','Walk from my location','Zu Fuß ab meinem Standort',"À pied depuis ma position","A piedi dalla mia posizione"))}`
$('guest').querySelector('.gallery').after(arrival)
const copyAddress=$('copyAddress')
copyAddress.onclick=async()=>{
 try{
  await navigator.clipboard.writeText(arrivalAddress)
  copyAddress.textContent=tr('Dirección copiada','Address copied','Adresse kopiert',"Adresse copiée","Indirizzo copiato")
 }catch{
  const range=document.createRange()
  range.selectNodeContents(arrival.querySelector('address'))
  const selection=window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
  copyAddress.textContent=tr('Copia el texto seleccionado','Copy selected text','Markierten Text kopieren',"Copier la sélection","Copia selezione")
 }
}
guestLinks[3].href=arrivalRoute('driving',arrivalAddress,airportName)
guestLinks[3].textContent=tr('Volver al aeropuerto','Back to the airport','Zurück zum Flughafen',"Retour à l’aéroport","Ritorno in aeroporto")+' ↗'
const arrivalShortcut=document.createElement('button')
arrivalShortcut.textContent=arrivalTitle
arrivalShortcut.onclick=()=>visitPage('estancia',{hash:'llegada'})
document.querySelector('.homeMore').prepend(arrivalShortcut)

function arrivalAnswer(question){
 if(mobilityReply(normalize(question)))return true
 const q=normalize(question)
 if(!/aeropuerto|airport|flughafen|como llegar a gacomar|how to get to gacomar/.test(q))return false
 const choice=/taxi/.test(q)?0:/bus|guagua|161|261/.test(q)?1:/coche|car hire|driv|mietwagen/.test(q)?2:-1
 const tip=choice>=0?arrivalCards[choice][2]:tr('Elige taxi, guagua o coche y consulta las indicaciones de llegada.','Choose a taxi, bus or car and see arrival directions.','Wähle Taxi, Bus oder Auto und sieh dir die Anreise an.',"Choisissez le taxi, le bus ou la voiture pour voir le trajet.","Scegliete taxi, autobus o auto per le indicazioni.")
 message(arrivalTitle+'\n'+arrivalAddress+'\n'+tip)
 const box=document.createElement('div')
 box.className='serviceReply'
 box.innerHTML=(choice>=0?arrivalCards[choice][3]:'')+`<button>${arrivalTitle} →</button>`
 box.querySelector('button').onclick=()=>{$('chat').close();visitPage('estancia',{hash:'llegada'})}
 $('log').append(box)
 $('log').scrollTop=$('log').scrollHeight
 return true
}

const mobilityTitle=tr('Cómo moverse','Getting around','Unterwegs auf Lanzarote',"Se déplacer","Come muoversi")
const mobilityTopics=[
 ['aparcar',tr('Dónde aparcar','Parking','Parken',"Stationnement","Parcheggio"),/aparc|estacionamiento|parking|parkplatz|parken/,
 tr('En Gacomar, busca plaza en las calles cercanas. Comprueba las señales, los vados y las zonas reservadas. El mapa muestra opciones cercanas sin garantizar plazas ni tarifas.',
 'Near Gacomar, look for street parking. Check signs, driveways and reserved spaces. Map results do not guarantee availability or prices.',
 'Suche in den Straßen bei Gacomar. Achte auf Schilder, Einfahrten und reservierte Flächen. Verfügbarkeit und Preise sind nicht garantiert.',"Cherchez une place dans les rues voisines. Respectez panneaux, entrées et places réservées. La carte ne garantit ni places ni tarifs.","Cercate posto nelle vie vicine. Rispettate cartelli, passi carrabili e posti riservati. La mappa non garantisce disponibilità o prezzi.")],
 ['alquilar',tr('Alquiler de coches','Car hire','Mietwagen',"Louer une voiture","Noleggio auto"),/alquil.*(coche|vehiculo)|rent a car|car rental|car hire|mietwagen/,
 tr('Compara el precio total, la franquicia, la fianza y la política de combustible. Confirma la tarjeta admitida y el coste de la silla infantil o del segundo conductor.',
 'Compare the total price, excess, deposit and fuel policy. Check accepted cards and fees for child seats or an additional driver.',
 'Vergleiche Gesamtpreis, Selbstbeteiligung, Kaution und Tankregelung. Prüfe akzeptierte Karten und Kosten für Kindersitze oder Zusatzfahrer.',"Comparez prix total, franchise, caution et carburant. Vérifiez les cartes acceptées et les frais pour siège enfant ou conducteur supplémentaire.","Confrontate prezzo totale, franchigia, cauzione e carburante. Verificate carte accettate e costi per seggiolino o secondo conducente.")],
 ['guaguas',tr('Guaguas y transporte público','Buses and public transport','Bus und Nahverkehr',"Bus et transports publics","Autobus e trasporti pubblici"),/guagua|autobus|\bbus(es)?\b|transporte publico|public transport|nahverkehr/,
 tr('Desde Gacomar, abre el trayecto y elige la hora de salida. Comprueba la parada, los transbordos y la última guagua de vuelta, especialmente en domingos y festivos.',
 'Open the route from Gacomar and choose a departure time. Check the stop, connections and last bus back, especially on Sundays and holidays.',
 'Öffne die Route ab Gacomar und wähle die Abfahrtszeit. Prüfe Haltestelle, Umstiege und letzten Rückbus, besonders an Sonn- und Feiertagen.',"Choisissez l’heure de départ de Gacomar. Vérifiez l’arrêt, les correspondances et le dernier retour, surtout les dimanches et jours fériés.","Scegliete l’ora di partenza da Gacomar. Verificate fermata, coincidenze e ultimo rientro, soprattutto la domenica e nei festivi.")]
]
const mobility=document.createElement('section')
mobility.id='movilidad'
mobility.className='block'
mobility.innerHTML=`<h2>${mobilityTitle}</h2><div class="eventGrid"></div>`
$('practical').before(mobility)
const mobilityDestinations=['Playa Blanca','Arrecife','Costa Teguise','Puerto Calero','Villa de Teguise','Haría','Famara','Órzola']
for(const [id,title,,tip] of mobilityTopics){
 const card=document.createElement('article')
 card.id=id
 card.innerHTML=`<h3>${title}</h3><p>${tip}</p>`
 if(id==='alquilar'){
  card.innerHTML+=`<p>${tr('Antes de salir, fotografía el coche y confirma dónde devolverlo y cómo entregar las llaves fuera de horario.','Take photos before driving off. Confirm the return point and after-hours key drop.','Fotografiere das Auto vor der Abfahrt. Kläre Rückgabeort und Schlüsselabgabe außerhalb der Öffnungszeiten.',"Photographiez la voiture et vérifiez où la rendre et déposer les clés hors horaires.","Fotografate l’auto e verificate dove restituirla e lasciare le chiavi fuori orario.")}</p>
  ${atlasLink('https://turismolanzarote.com/alquiler-de-vehiculos/','Turismo Lanzarote')}
  ${atlasLink('https://www.cabreramedina.com/','Cabrera Medina')}
  ${atlasLink('https://autoselizabeth.com/es/','Autos Elizabeth')}
  ${atlasLink('https://autosguayre.com','Autos Guayre')}`
 }else{
  const parking=id==='aparcar'
  const select=document.createElement('select')
  select.setAttribute('aria-label',title+' · '+tr('Destino','Destination','Ziel',"Destination","Destinazione"))
  if(parking)select.add(new Option('Gacomar',arrivalAddress))
  select.add(new Option(tr('Aeropuerto','Airport','Flughafen',"Aéroport","Aeroporto")+' · ACE',airportName))
  for(const name of mobilityDestinations)select.add(new Option(name,name+', Lanzarote'))
  if(parking)places.forEach(([name],i)=>select.add(new Option(name,mapLabel(i))))
  const links=document.createElement('div')
  select.onchange=()=>{
   const dest=select.value
   links.innerHTML=parking?atlasLink(mapsUrl+'search/?'+new URLSearchParams({api:1,query:'aparcamiento cerca de '+dest}),tr('Buscar aparcamiento','Find parking','Parkplätze suchen',"Trouver un parking","Cerca parcheggio")):
    atlasLink(arrivalRoute('transit',arrivalAddress,dest),tr('Ida desde Gacomar','From Gacomar','Ab Gacomar',"Depuis Gacomar","Da Gacomar"))+
    atlasLink(arrivalRoute('transit',dest,arrivalAddress),tr('Volver a Gacomar','Back to Gacomar','Zurück nach Gacomar',"Retour à Gacomar","Ritorno a Gacomar"))+
    atlasLink(arrivalBus,tr('Horarios del operador','Bus timetables','Busfahrpläne',"Horaires de bus","Orari autobus"))
  }
  select.onchange()
  card.append(select,links)
 }
 mobility.firstElementChild.nextElementSibling.append(card)
}
const mobilityShortcut=document.createElement('a')
mobilityShortcut.href='/estancia/#movilidad'
mobilityShortcut.textContent=mobilityTitle+' →'
$('guest').querySelector('.links').append(mobilityShortcut)
function mobilityReply(q){
 const topic=mobilityTopics.find(t=>t[2].test(q))
 if(!topic||topic[0]==='guaguas'&&/aeropuerto|airport|flughafen/.test(q))return false
 message(topic[3])
 const button=document.createElement('button')
 button.textContent=topic[1]+' →'
 button.onclick=()=>{$('chat').close();visitPage('estancia',{hash:topic[0]})}
 $('log').append(button)
 $('log').scrollTop=$('log').scrollHeight
 return true
}
