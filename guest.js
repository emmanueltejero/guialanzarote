const languages=['es','en','de']
const preferred=localStorage.getItem('language')||navigator.language.slice(0,2)
const lang=languages.includes(preferred)?preferred:'es'
const tr=(es,en,de)=>[es,en,de][languages.indexOf(lang)]
const el=id=>document.getElementById(id)
document.documentElement.lang=lang
el('language').value=lang
el('language').onchange=e=>{
 localStorage.setItem('language',e.target.value)
 location.reload()
}
const labels={Puerto:'Puerto del Carmen',
 Todo:tr('Todo','All','Alle'),Playas:tr('Playas','Beaches','Strände'),
 Naturaleza:tr('Naturaleza','Nature','Natur'),Pueblos:tr('Pueblos','Villages','Dörfer'),
 Cultura:tr('Cultura','Culture','Kultur'),Gastronomía:tr('Gastronomía','Food & wine','Essen & Wein'),
 Centro:tr('Centro','Central','Inselmitte'),Oeste:tr('Oeste','West','Westen'),
 Este:tr('Este','East','Osten'),Norte:tr('Norte','North','Norden'),Sur:tr('Sur','South','Süden'),CACT:'CACT'
}
const closeLabel=tr('Cerrar','Close','Schließen')
const weatherLabel=tr('El tiempo','Weather','Wetter')
el('explore').textContent=tr('Explorar','Explore','Entdecken')
el('saved').innerHTML=icon('heart')+'<span>'+tr('Guardados','Saved','Favoriten')+'</span>'
el('talk').innerHTML=icon('sparkles')+'Lúa'
el('stay').textContent=tr('Estancia','Your stay','Aufenthalt')
el('weatherTitle').textContent=document.querySelector('#forecast strong').textContent=weatherLabel
document.querySelector('#forecast em').textContent=tr('Ver 7 días','7 days','7 Tage')+' →'
document.querySelector('#weather label').firstChild.textContent=tr('Previsión de 7 días en','7-day forecast for','7-Tage-Prognose für')
document.querySelector('#weather small').firstChild.textContent=tr('Datos de ','Data from ','Daten von ')
document.querySelector('#weather a').nextSibling.textContent=' · '+tr('Hora canaria','Canary Islands time','Kanarische Zeit')+' · '
document.querySelector('#weather a:last-child').textContent='AEMET ↗'
document.querySelector('.hero p').textContent=tr('Rutas, playas y consejos para disfrutar de la isla desde Gacomar.','Day trips, beaches and island tips for your stay at Gacomar.','Ausflüge, Strände und Inseltipps für eure Zeit im Gacomar.')
document.querySelectorAll('input').forEach(input=>{
 input.placeholder=tr('Pregunta a Lúa sobre tu estancia…','Ask Lúa about your stay…','Frag Lúa zu deinem Aufenthalt …')
 input.setAttribute('aria-label',input.placeholder)
})
document.querySelectorAll('form button').forEach(b=>b.setAttribute('aria-label',tr('Enviar','Send','Senden')))
document.querySelectorAll('.close').forEach(b=>b.setAttribute('aria-label',closeLabel))
const ideas=tr(['Ruta de 3 días','Playas tranquilas','Dónde comer'],['3-day trip','Calm beaches','Where to eat'],['3-Tage-Tour','Ruhige Strände','Essen gehen'])
Array.from(el('ideas').children).forEach((b,i)=>b.textContent=ideas[i])
const rooms=[
 [0,tr('Dormitorio principal','Main bedroom','Hauptschlafzimmer')],
 [21,tr('Dormitorio individual','Single bedroom','Einzelzimmer')],
 [16,tr('Salón comedor','Living and dining area','Wohn- und Essbereich')],
 [24,tr('Cocina','Kitchen','Küche')],[13,tr('Ducha','Shower','Dusche')],
 [26,tr('Terraza trasera','Back terrace','Hintere Terrasse')],
 [28,tr('Terraza principal','Front terrace','Vordere Terrasse')],
 [30,tr('Piscina compartida','Shared pool','Gemeinschaftspool')]
]
const guestInfo=[
 [/check.?in|check.?out|llegada|salida|entrada al apartamento|llave|arrival|departure|ankunft|abreise|schlussel|anfitrion|host|gastgeber|direccion|address|adresse/,
 tr('Llegada, contacto y salida','Arrival, contact and departure','Anreise, Kontakt und Abreise'),
 tr('Consultad la dirección, los horarios y la entrega de llaves en vuestra reserva. Si reservasteis por Airbnb, escribid al anfitrión desde Viajes. Para reservas directas, responded al mensaje de confirmación.','Check your booking for the address, times and key handover. Message your host through Trips on Airbnb or reply to your confirmation for direct bookings.','Adresse, Zeiten und Schlüsselübergabe stehen in eurer Buchung. Schreibt dem Gastgeber über „Reisen“ bei Airbnb oder antwortet bei Direktbuchungen auf die Bestätigung.')],
 [/piscina|pool|hamaca|schwimm|solarium|terrass|terrace|terraza/,
 tr('Piscina y terrazas','Pool and terraces','Pool und Terrassen'),
 tr('La piscina y las hamacas son comunitarias. Para tomar algo en privado, salid a la terraza trasera desde el salón o el dormitorio principal.','The pool and sun loungers are shared. Enjoy a quiet drink on the private back terrace, accessible from the living room or main bedroom.','Pool und Liegen werden gemeinsam genutzt. Die private hintere Terrasse erreicht ihr vom Wohnzimmer oder Hauptschlafzimmer aus.')],
 [/lavadora|tendedero|washing|laundry|wasch|wifi|wi-fi|wlan|netflix|secador|dryer|f[oö]hn|aire acondicionado|air con|klimaanlage/,
 tr('Wifi, climatización y lavandería','Wi-Fi, cooling and laundry','WLAN, Klimaanlage und Wäsche'),
 tr('Hay wifi, aire acondicionado, Netflix y secador. Pedid la clave al anfitrión por el canal de reserva. La lavadora y el tendedero están en la zona trasera.','Wi-Fi, air conditioning, Netflix and a hairdryer are available. Ask the host for the password via your booking channel. The washing machine and drying rack are at the back.','WLAN, Klimaanlage, Netflix und Föhn sind vorhanden. Das Passwort erhaltet ihr über euren Buchungskanal. Waschmaschine und Wäscheständer befinden sich im hinteren Bereich.')],
 [/\bcamas?\b|cuna|dormitorio|capacidad|bed|cot|bett|schlaf|gaste|guests/,
 tr('Dormitorios','Sleeping arrangements','Schlafplätze'),
 tr('Máximo 3 huéspedes. Hay cama de matrimonio de 1,60 × 2 m, cama individual y sofá cama. Cuna de viaje gratuita bajo petición.','Up to 3 guests. One queen bed (1.60 × 2 m), a single bed and a sofa bed. Free travel cot on request.','Maximal 3 Gäste. Ein Doppelbett (1,60 × 2 m), ein Einzelbett und ein Schlafsofa. Kostenloses Reisebett auf Anfrage.')],
 [/cocina|microondas|cafetera|kitchen|coffee|kuche|kaffee/,
 tr('Cocina','Kitchen','Küche'),
 tr('Nevera, placa eléctrica, microondas, cafetera, hervidor, tostadora, exprimidor y batidora.','Fridge, electric hob, microwave, coffee maker, kettle, toaster, juicer and blender.','Kühlschrank, Elektrokochfeld, Mikrowelle, Kaffeemaschine, Wasserkocher, Toaster, Saftpresse und Mixer.')],
 [/mascota|perro|fumar|silencio|fiesta|normas|quiet|smok|party|parties|pets|rules|ruhe|rauchen|haustier|hund|regeln/,
 tr('Normas y descanso','House rules','Hausordnung'),
 tr('Silencio de 22:00 a 08:00. No se admiten mascotas, fiestas, eventos, tabaco, vapeo ni fotografías comerciales.','Quiet hours are 22:00–08:00. No pets, parties, events, smoking, vaping or commercial photography.','Nachtruhe von 22 bis 8 Uhr. Keine Haustiere, Partys, Veranstaltungen, Zigaretten, E-Zigaretten oder gewerblichen Fotos.')],
 [/puerto del carmen|playa grande|varadero|aparcar|parkplatz|parking|aparcamiento/,
 tr('Primer paseo y aparcamiento','First walk and parking','Spaziergang und Parken'),
 tr('Hay aparcamiento gratuito en la calle según disponibilidad. Bajad a Playa Grande y seguid la avenida de las Playas al oeste hasta el casco antiguo y el Varadero.','Free street parking is subject to availability. From Playa Grande, follow Avenida de las Playas west towards the old town and the harbour at El Varadero.','Kostenlose Straßenparkplätze je nach Verfügbarkeit. Folgt von Playa Grande der Avenida de las Playas nach Westen zur Altstadt und zum Hafen El Varadero.')]
]
const nearby=[
 ['Playa Grande', 'Playa Grande'],
 [tr('Supermercados','Supermarkets','Supermärkte'),'supermercados'],
 [tr('Farmacias','Pharmacies','Apotheken'),'farmacias'],
 [tr('Aeropuerto','Airport','Flughafen'),'Aeropuerto César Manrique Lanzarote']
]
el('guest').innerHTML=`
 <b>PUERTO DEL CARMEN</b>
 <h2>${tr('Vuestra estancia','Your stay','Euer Aufenthalt')}</h2>
 <p>${tr('3 huéspedes · 2 dormitorios · 1 baño','3 guests · 2 bedrooms · 1 bathroom','3 Gäste · 2 Schlafzimmer · 1 Bad')}</p>
 <div class="gallery">${rooms.map(([id,title])=>`<button><img src="gacomar/${id}.webp" alt="" loading="lazy">${title}</button>`).join('')}</div>
 <div class="links">${nearby.map(([label,query],i)=>`<a target="_blank" rel="noopener" href="https://www.google.com/maps/${i===0||i===3?'dir/?api=1&destination=':'search/?api=1&query='}${encodeURIComponent(query+(i===3?'':', Puerto del Carmen, Lanzarote'))}${i===0?'&travelmode=walking':''}">${label} ↗</a>`).join('')}</div>
 ${guestInfo.map(([,title,body],i)=>`<details><summary>${title}</summary><p>${body}</p>${i===0?'<a href="https://www.airbnb.es/trips/v1">Airbnb ↗</a>':''}</details>`).join('')}
 <p>${tr('El anuncio avisa de posibles obras en la zona. Consultad al anfitrión para más información.','The listing mentions possible building work nearby. Ask the host for an update.','Laut Inserat sind Bauarbeiten in der Nähe möglich. Fragt den Gastgeber nach dem aktuellen Stand.')}</p>
 <div class="links"><a href="https://www.airbnb.es/rooms/39251557" target="_blank" rel="noopener">${tr('Volver a reservar','Book again','Erneut buchen')} · Airbnb ↗</a>
 <a href="tel:112">${tr('Emergencias','Emergency','Notruf')} · 112</a></div>`
const album=el('album')
document.querySelectorAll('.gallery button').forEach((button,i)=>button.onclick=()=>{
 const image=album.querySelector('img')
 image.src=button.querySelector('img').src
 image.alt=album.querySelector('p').textContent=rooms[i][1]
 album.showModal()
})
album.querySelector('button').onclick=()=>album.close()
const descriptions=tr(null,[
 'Take the park bus along the Volcano Route in the Montañas del Fuego. Check admission before leaving and stay within the designated areas.',
 'A golden cove between cliffs in Los Ajaches. Bring water and sun protection. Check the dirt road and sea conditions before swimming.',
 'Stroll from Plaza de la Constitución to Palacio Spínola. Sunday is usually market day. Visit midweek for quieter streets.',
 'Walk beneath the cliffs at sunset. Waves and currents can be strong. Beginners should surf with a local school.',
 'See how low stone walls shelter vines in volcanic gravel. Book a winery visit and arrange a lift back if tasting Malvasía.',
 'Look down on the green lagoon from the Charco de los Clicos viewpoint, then try fresh fish with potatoes and mojo sauce in the village.',
 'See how César Manrique integrated gardens and architecture into a lava tube. Watch the white crabs without touching the water or throwing coins.',
 'Near the Playa Blanca promenade, breakwaters often soften the waves. A good family option. Always check the beach flags.',
 'Walk to Casa Juanita and try limpets with mojo or grilled fish on a seafront terrace. Finish at La Garita beach.',
 'Follow a guide through the lava tube of La Corona. Lighting reveals folds and mineral colours in the rock. Wear closed shoes and check your entry time.',
 'Look across the strait towards La Graciosa from the Famara cliffs. Try the curved windows and outdoor terraces. Low clouds may obscure the view.',
 'Explore the terraces of a former quarry transformed by César Manrique in Guatiza. Walk up to the windmill for a view over the cacti.',
 'Find the Fertility Monument in Mozaga. The courtyards and workshops celebrate farming and local crafts. Check the programme to join a workshop.',
 'This 18th-century fortress in Arrecife houses the International Museum of Contemporary Art (MIAC). Look out over the port from its stone galleries.'
],[
 'Erkundet die Vulkanroute der Montañas del Fuego im Parkbus. Prüft vorher die Eintrittsbedingungen und bleibt in den erlaubten Bereichen.',
 'Eine goldene Bucht zwischen Felsen in Los Ajaches. Nehmt Wasser und Sonnenschutz mit. Prüft die Schotterpiste und vor dem Baden den Seegang.',
 'Spaziert von der Plaza de la Constitución zum Palacio Spínola. Sonntags ist meist Markt. Unter der Woche sind die Gassen ruhiger.',
 'Spaziert bei Sonnenuntergang unter den Klippen entlang. Wellen und Strömungen können stark sein. Für den Einstieg empfiehlt sich eine Surfschule.',
 'Steinmauern schützen die Reben im Vulkangestein. Reserviert eine Weingutführung und organisiert vor einer Malvasía-Probe die Rückfahrt.',
 'Vom Aussichtspunkt Charco de los Clicos seht ihr die grüne Lagune. Im Dorf gibt es frischen Fisch mit Kartoffeln und Mojo.',
 'Entdeckt die Gärten von César Manrique in einer Lavaröhre. Beobachtet die weißen Krebse, ohne das Wasser zu berühren oder Münzen hineinzuwerfen.',
 'An der Promenade von Playa Blanca schützen Wellenbrecher die familienfreundliche Bucht. Achtet auf die Badeflaggen.',
 'Spaziert zur Casa Juanita und probiert Napfschnecken mit Mojo oder gegrillten Fisch am Meer. Danach geht es zum Strand La Garita.',
 'Bei einer Führung durch die Lavaröhre des La Corona zeigt das Licht die Falten und Farben im Gestein. Tragt geschlossene Schuhe und prüft die Einlasszeit.',
 'Von den Klippen von Famara blickt ihr durch geschwungene Fenster und von Terrassen auf La Graciosa. Tiefe Wolken können die Sicht verdecken.',
 'In Guatiza verwandelte César Manrique einen Steinbruch in einen Kakteengarten. Von der Windmühle überblickt ihr die Terrassen.',
 'In Mozaga steht das Fruchtbarkeitsdenkmal. Höfe und Werkstätten zeigen Landwirtschaft und Handwerk der Insel. Informiert euch vorab über Kurse.',
 'Die Festung aus dem 18. Jahrhundert in Arrecife beherbergt das Internationale Museum für zeitgenössische Kunst (MIAC). Die Fenster der Steinsäle rahmen den Hafen ein.'
])
function visitorAnswer(q,direct,centres){
 const row=guestInfo.find(([pattern])=>pattern.test(q))
 if(row)return [row[2]]
 if(lang==='es')return null
 const say=(en,de)=>lang==='en'?en:de
 if(/ticket|price|opening|offnung|eintritt|preis/.test(q))return [say('Check the official link on each CACT card for tickets and hours.','Öffnungszeiten und Tickets findet ihr über den offiziellen Link auf jeder CACT-Karte.'),direct>=0?[direct]:centreIds]
 if(direct>=0)return [places[direct][3],[direct]]
 if(centres)return [say('All seven CACT visitor centres','Alle sieben CACT-Besucherzentren'),centreIds]
 if(/beach|strand|famil|kind|child/.test(q))return [places[7][3],[7,1,3]]
 if(/eat|food|restaurant|essen|wein|wine/.test(q))return [say('Try fresh fish in El Golfo or Arrieta and visit the wineries in La Geria.','Probiert frischen Fisch in El Golfo oder Arrieta und besucht die Weingüter in La Geria.'),[5,8,4]]
 if(/day|tage?|route|trip|tour/.test(q)){
  const days=/3|three|drei/.test(q)?3:/2|two|zwei/.test(q)?2:1
  return [['Timanfaya → El Golfo','Jameos del Agua → Arrieta → Famara','Papagayo → Playa Blanca'].slice(0,days).map((text,i)=>say('Day ','Tag ')+(i+1)+' · '+text).join('\n'),[0,5,6,8,3,1,7].slice(0,[0,2,5,7][days])]
 }
 const ids=places.flatMap(([n,t,z,d],i)=>q.split(/\s+/).some(w=>w.length>3&&normalize([n,labels[t],labels[z],d].join(' ')).includes(w))?[i]:[])
 return ids.length?[places[ids[0]][3],ids]:[say('Ask about the pool, beaches, food, weather or a 3-day trip.','Fragt nach Pool, Stränden, Essen, Wetter oder einer 3-Tage-Tour.')]
}
