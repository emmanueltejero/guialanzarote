const serviceTitle=tr('Servicios cercanos','Nearby services','Service vor Ort',"Services à proximité","Servizi vicini")
const services=[
 ['groceries','shopping-basket',nearby[1][0],'Supermercados',/supermercad|supermarket|supermarkt|grocer|\blidl\b|hacer la compra|einkaufen/,
  tr('Para la primera compra, consulta el horario antes de salir.','Check opening hours before your first shop.','Vor dem ersten Einkauf Öffnungszeiten prüfen.',"Vérifiez les horaires avant les premières courses.","Verificate gli orari prima della prima spesa."),
  atlasLink(groceryRoute,'Lidl · '+walkText)],
 ['pharmacy','cross',nearby[2][0],'Farmacias',/farmacia|pharmac|chemist|apothek/,
  tr('Llama antes de ir para confirmar el horario o la guardia.','Call ahead to confirm hours or duty service.','Öffnungszeiten oder Notdienst telefonisch prüfen.',"Appelez pour vérifier les horaires ou la garde.","Chiamate per verificare orari o turni."),
  atlasItems.filter(i=>i.type==='pharmacy').sort((a,b)=>a.metres-b.metres).map(i=>atlasLink(atlasDirections(i),i.name+' · '+atlasDistance(i))).join(' ')],
 ['atm','map-pin',tr('Cajeros','ATMs','Geldautomaten',"Distributeurs","Bancomat"),'Cajeros automáticos de bancos',/cajeros?|\batms?\b|geldautomat|sacar dinero|withdraw cash/,
  tr('Revisa la comisión antes de aceptar. Si te ofrecen cambiar divisa, compara el coste con el de tu banco.','Check the fee before accepting. Compare any currency conversion with your bank’s rate.','Gebühren vor der Bestätigung prüfen. Den Wechselkurs mit dem der eigenen Bank vergleichen.',"Vérifiez les frais et comparez le taux de change avec celui de votre banque.","Verificate le commissioni e confrontate il cambio con quello della banca.")],
 ['fuel','car',tr('Gasolineras','Fuel stations','Tankstellen',"Stations-service","Distributori di carburante"),'Gasolineras',/gasolinera|repostar|gasolina|petrol station|gas station|fuel station|tankstell|tanken/,
  tr('Si devuelves el coche, comprueba el nivel de combustible acordado y guarda el recibo.','Check your agreed fuel level before returning a hire car and keep the receipt.','Vor der Rückgabe den vereinbarten Tankstand prüfen und den Beleg aufheben.',"Vérifiez le niveau de carburant prévu au contrat et gardez le reçu.","Verificate il livello di carburante previsto dal contratto e conservate lo scontrino."),
  atlasLink('https://geoportalgasolineras.es/',tr('Precios oficiales','Official prices','Offizielle Preise',"Prix officiels","Prezzi ufficiali"))],
 ['rental','car',tr('Alquiler de coches','Car hire','Mietwagen',"Louer une voiture","Noleggio auto"),'Alquiler de coches',/alquil\w* (?:de |un )?(?:coche|vehiculo)|car hire|car rental|rent (?:a )?car|mietwagen|auto mieten/,
  tr('Confirma la oficina de recogida, la franquicia y la política de combustible.','Confirm the pickup office, insurance excess and fuel policy.','Abholstation, Selbstbeteiligung und Tankregelung prüfen.',"Confirmez l’agence de retrait, la franchise et les conditions de carburant.","Confermate ufficio di ritiro, franchigia e condizioni sul carburante."),
  atlasLink('https://turismolanzarote.com/alquiler-de-vehiculos/',tr('Empresas de alquiler','Rental companies','Autovermietungen',"Loueurs","Autonoleggi"))]
]
const servicesPanel=$('atlasShops')
const serviceSearch=query=>mapsUrl+'search/?'+new URLSearchParams({api:1,query:query+' cerca de '+gacAddress})
function showServices(key){
 if(currentPage!=='mapa')visitPage('mapa',{hash:'servicios'})
 servicesPanel.hidden=false
 shopsButton.setAttribute('aria-expanded','true')
 for(const card of servicesPanel.children)card.classList.toggle('serviceFocus',card.id===key)
 $(key||'atlasShops').scrollIntoView({block:'start'})
}
shopsButton.innerHTML=icon('shopping-basket')+serviceTitle+icon('chevron-down')
servicesPanel.innerHTML=services.map(([key,symbol,title,query,pattern,tip,links])=>`
 <article id="service-${key}"><h3>${icon(symbol)}${title}</h3><p>${tip}</p>
 <div>${atlasLink(serviceSearch(query),tr('Buscar en Google Maps','Find on Google Maps','In Google Maps suchen',"Voir sur Google Maps","Cerca su Google Maps"))}${links||''}</div></article>`).join('')
const guestServices=document.createElement('a')
guestServices.href='#servicios'
guestServices.textContent=serviceTitle+' →'
guestServices.onclick=event=>{event.preventDefault();showServices()}
$('guest').querySelector('.links').append(guestServices)
function serviceAnswer(text){
 const q=normalize(text)
 const match=services.find(row=>row[4].test(q))
 if(!match||/hotel|airport|aeropuerto|flughafen/.test(q))return false
 const [key,,title,query,,tip,links]=match
 message(title+' · '+nearTitle+'\n'+tip)
 const box=document.createElement('div')
 box.className='serviceReply'
 box.innerHTML=atlasLink(serviceSearch(query),'Google Maps')+(links||'')+`<button>${serviceTitle} →</button>`
 box.querySelector('button').onclick=()=>{$('chat').close();showServices('service-'+key)}
 $('log').append(box)
 $('log').scrollTop=$('log').scrollHeight
 return true
}
