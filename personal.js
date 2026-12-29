const personalTitle=tr('Planes para ti','Plans for you','Pläne für dich',"Idées pour vous","Idee per te")
const planGroups={
 aventura:tr('Aventura','Adventure','Abenteuer',"Aventure","Avventura"),
 pareja:tr('En pareja','For couples','Zu zweit',"En couple","In coppia"),
 familia:tr('Con niños','With kids','Mit Kindern',"En famille","Con bambini"),
 lluvia:tr('Mal tiempo','Bad weather','Schlechtwetter',"Mauvais temps","Maltempo")
}
const parkTitle=tr('Parques acuáticos','Water parks','Wasserparks',"Parcs aquatiques","Parchi acquatici")
const parkKey='parques-acuaticos'
const parkInfo=tr('Antes de salir, confirmad la apertura, el precio y la altura mínima de cada atracción. Acompañad a los niños en el agua.',
 'Before leaving, check opening dates, prices and height limits for each ride. Stay with children in the water.',
 'Prüft vorab Öffnungstage, Preise und Mindestgrößen der Attraktionen. Begleitet Kinder im Wasser.',"Vérifiez ouverture, prix et taille minimale pour chaque attraction. Accompagnez les enfants dans l’eau.","Verificate apertura, prezzi e limiti di altezza per ogni attrazione. Accompagnate i bambini in acqua.")
const personalPlans=[
 {id:'puerto',group:'pareja',image:'chica',hours:'2–3 h',walking:true,stops:['chica','Taberna de Nino'],
  title:tr('Una cita junto al mar','A seaside date','Ein Abend am Meer',"Rendez-vous au bord de la mer","Appuntamento sul mare"),
  tip:tr('Bajad a Playa Chica al final de la tarde. Pasead junto a la cala y subid a la taberna para compartir croquetas y tartar de atún. Reservad mesa para dos.',
   'Walk down to Playa Chica in the late afternoon. Stroll along the cove and head up to the tavern for croquettes and tuna tartare. Book a table for two.',
   'Spaziert am späten Nachmittag zur Playa Chica. Nach einer Runde an der Bucht geht es hinauf zur Taverne. Reserviert einen Tisch für zwei und teilt euch Kroketten und Thunfischtatar.',"En fin de journée, longez Playa Chica puis rejoignez la taverne pour des croquettes et un tartare de thon. Réservez pour deux.","Nel tardo pomeriggio costeggiate Playa Chica e salite alla taverna per crocchette e tartare di tonno. Prenotate per due.")},
 {id:'oeste',group:'pareja',image:'clicos',hours:'3–4 h',stops:['janubio','clicos','golfo'],
  title:tr('La última luz de El Golfo','Golden hour in El Golfo','Abendlicht in El Golfo',"L’heure dorée à El Golfo","L’ora d’oro a El Golfo"),
  tip:tr('Mirad los colores de las salinas y llegad al mirador de los Clicos con luz. Volved al pueblo antes de que oscurezca y cenad pescado frente al mar.',
   'Take in the colours of the salt pans and reach the lagoon lookout in daylight. Return to the village before dark for a fish dinner by the sea.',
   'Betrachtet die Farben der Salinen und besucht den Aussichtspunkt bei Tageslicht. Kehrt vor Einbruch der Dunkelheit ins Dorf zurück und genießt Fisch am Meer.',"Admirez les salines et rejoignez le belvédère avant la nuit. Revenez au village pour dîner de poisson au bord de la mer.","Ammirate le saline e raggiungete il belvedere prima del buio. Tornate in paese per una cena di pesce sul mare.")},
 {id:'vinedos',group:'pareja',image:'geria',hours:'3–4 h',stops:['geria','La Cabaña'],
  title:tr('Viñedos y cena en Mácher','Vineyards and dinner in Mácher','Weinberge und Abendessen in Mácher',"Vignes et dîner à Mácher","Vigneti e cena a Mácher"),
  tip:tr('Reservad una visita de tarde en La Geria y seguid hasta Mácher para cenar a la brasa. Si queréis catar los dos, organizad el transporte antes de salir.',
   'Book an afternoon winery visit in La Geria and continue to Mácher for a grill dinner. Arrange a driver in advance if you both want to taste wine.',
   'Bucht nachmittags eine Führung in La Geria und fahrt zum Grillabend nach Mácher. Organisiert vorab eine Fahrt, wenn ihr beide Wein probieren möchtet.',"Visite de cave à La Geria l’après-midi puis grillades à Mácher. Prévoyez un chauffeur pour déguster à deux.","Visita in cantina a La Geria nel pomeriggio e grigliata a Mácher. Organizzate un passaggio se degustate entrambi.")},
 {id:'acuario',group:'familia',rain:true,image:'acuario',hours:'1–2 h',stops:['Lanzarote Aquarium, Costa Teguise'],
  title:'Lanzarote Aquarium',area:'Costa Teguise',website:'https://aquariumlanzarote.com/es/inicio/',
  tip:tr('Un plan bajo techo para cuando llueve. Buscad peces payaso en los acuarios y cruzad el túnel de cristal. ¿Quién descubre primero una raya?',
   'An indoor option for rainy days. Look for clownfish in the tanks and walk through the glass tunnel. Who can spot a ray first?',
   'Ein Ausflug für Regentage. Sucht Clownfische in den Becken und geht durch den Glastunnel. Wer entdeckt zuerst einen Rochen?',"À l’abri de la pluie, cherchez les poissons-clowns et traversez le tunnel de verre. Qui verra la première raie ?","Al riparo dalla pioggia cercate i pesci pagliaccio e attraversate il tunnel di vetro. Chi vede la prima razza?")},
 {id:'rancho',group:'familia',image:'rancho',hours:'4–6 h',stops:['Rancho Texas Lanzarote Park, Puerto del Carmen'],
  title:'Rancho Texas Lanzarote Park',area:'Puerto del Carmen',website:'https://ranchotexaslanzarote.com/',
  tip:tr('Empezad por los animales a primera hora y reservad la tarde para la zona de agua. Confirmad qué piscinas están abiertas y llevad bañador, toalla y protección solar.',
   'See the animals early and save the afternoon for the water area. Check which pools are open and pack swimwear, towels and sunscreen.',
   'Besucht morgens die Tiere und plant den Nachmittag am Wasser. Prüft, welche Becken geöffnet sind, und nehmt Badesachen, Handtücher und Sonnenschutz mit.',"Animaux le matin et piscines l’après-midi. Vérifiez les ouvertures et emportez maillots, serviettes et crème solaire.","Animali al mattino e piscine nel pomeriggio. Verificate le aperture e portate costumi, asciugamani e crema solare.")},
 {id:'gran-karting',image:'gran-karting',recommended:true,group:'familia',track:true,hours:'1–2 h',stops:['Gran Karting Club Lanzarote, Tías'],
  title:'Gran Karting Club Lanzarote',area:tr('Entre el aeropuerto y Puerto del Carmen','Between the airport and Puerto del Carmen','Zwischen Flughafen und Puerto del Carmen',"Entre l’aéroport et Puerto del Carmen","Tra l’aeroporto e Puerto del Carmen"),website:'https://kartinglanzarote.com/',
  tip:tr('Es nuestro favorito de los dos circuitos. Si vais con niños, preguntad qué karts pueden conducir según su edad y estatura antes de reservar.',
   'Our favourite of the two circuits. If you’re bringing children, ask which karts they can drive for their age and height before booking.',
   'Unser Favorit unter den beiden Bahnen. Fragt vor der Buchung, welche Karts die Kinder je nach Alter und Größe fahren dürfen.',"Notre circuit préféré. Pour les enfants, vérifiez les karts accessibles selon l’âge et la taille avant de réserver.","Il nostro circuito preferito. Prima di prenotare verificate quali kart sono adatti all’età e all’altezza dei bambini.")},
 {id:'karting',group:'familia',track:true,image:'karting',hours:'1–2 h',stops:['Lanzarote Karting, San Bartolomé'],
  title:'Lanzarote Karting',area:'San Bartolomé',website:'https://lanzarotekarting.com/',
  tip:tr('Si vais a recorrer el centro de la isla, podéis combinar este circuito con la Casa Museo del Campesino. Consultad la edad y la estatura mínimas y llevad calzado cerrado.',
   'On a trip through central Lanzarote, combine this track with Casa Museo del Campesino. Check age and height limits and wear closed shoes.',
   'Verbindet diese Bahn im Inselinneren mit einem Besuch der Casa Museo del Campesino. Prüft Mindestalter und Körpergröße und tragt geschlossene Schuhe.',"Combinez ce circuit avec la Casa Museo del Campesino. Vérifiez âge et taille minimums et portez des chaussures fermées.","Abbinate il circuito alla Casa Museo del Campesino. Verificate età e altezza minime e indossate scarpe chiuse.")},
 {id:'museo-atlantico',group:'aventura',image:'atlantico',hours:'3–4 h',stops:['Marina Rubicón, Playa Blanca'],
  title:'Museo Atlántico',area:'Playa Blanca',website:'https://underwatermuseumlanzarote.com/es/',
  tip:tr('Las esculturas están bajo el mar. Consultad con el centro de buceo la titulación, la edad mínima y las condiciones del mar. El mapa señala Marina Rubicón como referencia. Confirmad el punto de encuentro con el operador.',
   'The sculptures are underwater. Ask the dive centre about certification, minimum age and sea conditions. The map shows Marina Rubicón for orientation. Confirm the meeting point with the operator.',
   'Die Skulpturen liegen unter Wasser. Erfragt bei der Tauchbasis Brevet, Mindestalter und Seegang. Die Karte zeigt Marina Rubicón zur Orientierung. Lasst euch den Treffpunkt bestätigen.',"Sculptures sous-marines. Vérifiez brevet, âge minimum et état de la mer avec le centre de plongée. Marina Rubicón est un repère. Confirmez le rendez-vous.","Sculture subacquee. Verificate brevetto, età minima e condizioni del mare con il centro immersioni. Marina Rubicón è indicativa. Confermate il ritrovo.")},
 {id:'aqualava',group:'familia',image:'aqualava',hours:'3–5 h',stops:['Aqualava Waterpark, Playa Blanca'],
  park:'https://aqualava.net/es/',tourismSlug:'aqualava-water-park',
  title:'Aqualava Waterpark',
  tip:tr('Para ir con peques o disfrutar sin prisas, empezad en el castillo infantil y seguid por el río lento. Las piscinas se climatizan con energía geotérmica. También hay piscina de olas.',
   'For younger kids or a slower pace, start at the children’s castle and float along the lazy river. Geothermal energy heats the pools. There is also a wave pool.',
   'Für kleinere Kinder oder einen entspannten Tag startet an der Kinderburg und lasst euch im Strömungskanal treiben. Die Becken werden mit Erdwärme beheizt. Es gibt auch ein Wellenbad.',"Pour les petits, château et rivière lente. Les bassins sont chauffés par géothermie. Piscine à vagues également.","Per i piccoli, castello e fiume lento. Piscine riscaldate con energia geotermica. Anche una piscina a onde.")},
 {id:'aquapark',group:'familia',image:'aquapark',hours:'4–6 h',stops:['Aquapark Costa Teguise'],
  park:'https://aquaparklanzarote.es/',tourismSlug:'aquapark-costa-teguise',
  title:'Aquapark Costa Teguise',
  tip:tr('Si os gustan los toboganes, probad las pistas paralelas para echar una carrera en familia. En el Río Loco se baja en flotador. Comprobad el calendario de temporada antes de ir.',
   'For slide fans, race side by side on the family slides and ride the Río Loco on an inflatable. Check seasonal opening dates before setting off.',
   'Für Rutschenfans gibt es parallele Bahnen für ein Familienrennen. Im Río Loco geht es auf einem Reifen abwärts. Prüft vor der Fahrt die Saisonzeiten.',"Essayez les toboggans familiaux et le Río Loco en bouée. Vérifiez les dates d’ouverture saisonnière.","Provate gli scivoli per famiglie e il Río Loco in ciambella. Verificate le date di apertura stagionale.")},
 {id:'dinosaurios',group:'familia',image:'grande',hours:'2–3 h',walking:true,stops:['Lost World Restaurant','grande'],
  title:tr('Dinosaurios y castillos de arena','Dinosaurs and sandcastles','Dinosaurier und Sandburgen',"Dinosaures et châteaux de sable","Dinosauri e castelli di sabbia"),
  tip:tr('Empezad con un desayuno entre dinosaurios en el centro Biosfera. Después bajad a Playa Grande con cubo, agua y sombrilla. Para volver a pie, contad con la subida.',
   'Start with breakfast among dinosaurs at Biosfera. Walk down to Playa Grande with a bucket, water and a parasol. Allow for the uphill walk home.',
   'Frühstückt im Biosfera zwischen Dinosauriern. Nehmt Eimer, Wasser und Sonnenschirm zur Playa Grande mit. Plant für den Rückweg den Anstieg ein.',"Petit déjeuner avec les dinosaures au Biosfera. Descendez à Playa Grande avec seau, eau et parasol. Prévoyez la montée du retour.","Colazione con i dinosauri al Biosfera. Scendete a Playa Grande con secchiello, acqua e ombrellone. Al ritorno si sale.")},
 {id:'cangrejos',group:'familia',image:'jameos',hours:'4–5 h',stops:['jameos','garita','arrieta'],
  title:tr('En busca del cangrejo blanco','Spot the white crabs','Auf der Suche nach weißen Krebsen',"À la recherche des crabes blancs","Alla ricerca dei granchi bianchi"),
  tip:tr('Buscad los diminutos cangrejos sin tocar el agua. Hay escaleras, así que para bebés conviene un portabebés. Haced una pausa en La Garita y comed en Arrieta.',
   'Look for the tiny crabs without touching the water. Bring a baby carrier for the stairs. Take a break at La Garita and have lunch in Arrieta.',
   'Entdeckt die kleinen Krebse, ohne das Wasser zu berühren. Für die Treppen ist eine Babytrage praktisch. Macht Pause an der Garita und esst in Arrieta.',"Observez les crabes sans toucher l’eau. Prévoyez un porte-bébé pour les escaliers. Pause à La Garita et déjeuner à Arrieta.","Osservate i granchi senza toccare l’acqua. Portate un marsupio per le scale. Pausa a La Garita e pranzo ad Arrieta.")},
 {id:'playablanca',group:'familia',image:'flamingo',hours:'3–4 h',stops:['flamingo','dorada'],
  title:tr('Dos playas a vuestro ritmo','Two beaches at your pace','Zwei Strände ohne Eile',"Deux plages à votre rythme","Due spiagge al vostro ritmo"),
  tip:tr('Jugad en la arena de Flamingo y parad a comer en el paseo. Si quedan energías, acercaos a Playa Dorada. Revisad la bandera y acompañad siempre a los niños en el agua.',
   'Play on Flamingo beach and stop for lunch on the promenade. Try Playa Dorada if everyone has energy left. Check the flags and stay with children in the water.',
   'Spielt am Strand Flamingo und esst an der Promenade. Wer noch Energie hat, fährt zur Playa Dorada. Beachtet die Flaggen und begleitet Kinder immer ins Wasser.',"Jouez à Playa Flamingo et déjeunez sur la promenade. Continuez à Playa Dorada si possible. Vérifiez les drapeaux et accompagnez les enfants dans l’eau.","Giocate a Playa Flamingo e pranzate sul lungomare. Se avete energia proseguite a Playa Dorada. Controllate le bandiere e accompagnate i bambini in acqua.")},
 {id:'museo',group:'lluvia',image:'castillo',hours:'2–3 h',stops:['castillo','Katu Taberna'],
  title:tr('Arte entre muros de piedra','Art inside a fortress','Kunst hinter Festungsmauern',"L’art dans une forteresse","Arte in una fortezza"),
  tip:tr('Si llueve, recorred las salas del Museo Internacional de Arte Contemporáneo en Arrecife. Después, pedid mesa dentro de Katu para probar sus pinchos.',
   'On a rainy day explore the galleries of the International Museum of Contemporary Art in Arrecife. Then ask for an indoor table at Katu for pintxos.',
   'Bei Regen könnt ihr die Säle des Museums für zeitgenössische Kunst in Arrecife besuchen. Fragt danach im Katu nach einem Tisch drinnen für Pintxos.',"Par temps de pluie, visitez le musée international d’art contemporain à Arrecife puis goûtez les pintxos à l’intérieur du Katu.","Se piove visitate il museo internazionale d’arte contemporanea ad Arrecife e poi gustate i pintxos all’interno del Katu.")},
 {id:'lava',group:'lluvia',image:'cueva',hours:'2–3 h',stops:['cueva'],
  title:tr('Bajo la lava de La Corona','Beneath the lava of La Corona','Unter der Lava von La Corona',"Sous la lave de La Corona","Sotto la lava della Corona"),
  tip:tr('Para un día de viento, reservad la visita guiada al túnel volcánico. Hay escalones y pasos bajos. Confirmad la apertura y evitad el desplazamiento si hay avisos de lluvias intensas.',
   'On a windy day book a guided lava tunnel tour. Expect steps and low passages. Check opening status and avoid the drive during heavy rain warnings.',
   'Bucht bei Wind eine Führung durch die Lavaröhre. Es gibt Stufen und niedrige Durchgänge. Öffnung prüfen und bei Starkregenwarnungen auf die Fahrt verzichten.',"Par vent fort, visite guidée du tunnel de lave avec marches et passages bas. Vérifiez l’ouverture. Évitez la route en cas d’alerte de fortes pluies.","Con vento, visita guidata al tunnel di lava con gradini e passaggi bassi. Verificate l’apertura. Evitate il viaggio in caso di allerta per forti piogge.")},
 {id:'artesania',group:'lluvia',image:'campesino',hours:'2–3 h',stops:['campesino','Knela Café'],
  title:tr('Oficios de la isla y café','Island crafts and coffee','Inselhandwerk und Kaffee',"Artisanat et café","Artigianato e caffè"),
  tip:tr('Con viento moderado, preguntad por los talleres a cubierto en la Casa Museo del Campesino. Hay que cruzar patios abiertos. Terminad con café y tarta en San Bartolomé.',
   'In a moderate breeze, ask about indoor workshops at the farmhouse museum. You will cross open courtyards. Finish with coffee and cake in San Bartolomé.',
   'Bei mäßigem Wind fragt nach Workshops in den Innenräumen des Bauernmuseums. Die Höfe sind offen. Zum Abschluss gibt es Kaffee und Kuchen in San Bartolomé.',"Par brise modérée, renseignez-vous sur les ateliers couverts du musée rural. Cours à ciel ouvert. Terminez par un café et un gâteau à San Bartolomé.","Con brezza moderata chiedete dei laboratori al coperto del museo rurale. Cortili all’aperto. Concludete con caffè e torta a San Bartolomé.")}
]
const leisureTitle=tr('Parques y ocio','Parks & leisure','Parks & Freizeit',"Parcs et loisirs","Parchi e svago")
const leisureKey='ocio'
const matchesPlan=(p,key)=>key==='circuitos'?!!p.track:key===parkKey?!!p.park:key===leisureKey?!!(p.park||p.website):
 !key||p.group===key||(key==='lluvia'&&p.rain)
const personalSection=$('personal')
const planUrl=id=>'/planes-para-ti/#'+id
const planLink=p=>atlasLink(tripMaps(p),'Google Maps')
for(const p of personalPlans){
 registerFavorite('plan-'+p.id,p.title,planGroups[p.group],p.hours+' · '+p.stops.map(tripNames).join(' → '),
  `<a href="${planUrl(p.id)}">${tr('Ver plan','View plan','Plan ansehen',"Voir le programme","Vedi programma")}</a>`+planLink(p))
}
const personalMenu=document.createElement('div')
personalMenu.className='personalMenu'
personalMenu.innerHTML=`<a href="/planes-para-ti/">${personalTitle} ${icon('arrow-right')}</a>`+
 Object.entries(planGroups).map(([key,title])=>`<a href="${planUrl(key)}">${title}</a>`).join('')
homeExplore.prepend(personalMenu)
function showPersonal(hash){
 const selected=personalPlans.find(p=>p.id===hash)
 const group=selected?.group||(Object.hasOwn(planGroups,hash)?hash:'')
 const active=[parkKey,leisureKey,'circuitos'].includes(hash)?hash:group
 const choices=personalPlans.filter(p=>matchesPlan(p,active))
 if(selected)choices.sort((a,b)=>Number(b===selected)-Number(a===selected))
 personalSection.innerHTML=`
 <b>GACOMAR · PUERTO DEL CARMEN</b>
 <h2>${tr('¿Qué os apetece hacer?','What are you in the mood for?','Worauf habt ihr Lust?',"Qu’est-ce qui vous tente ?","Cosa vi va di fare?")}</h2>
 <div class="personalFilters">${Object.entries({'':labels.Todo,...planGroups,[leisureKey]:leisureTitle,[parkKey]:parkTitle,circuitos:'Karting'}).map(([key,title])=>
  `<a href="${planUrl(key)}" ${active===key?'aria-current="true"':''}>${title}</a>`).join('')}</div>
 <p>${tr('Duraciones orientativas desde Gacomar. Confirmad horarios y reservas antes de salir.','Approximate times from Gacomar. Check opening hours and bookings before leaving.','Ungefähre Dauer ab Gacomar. Vorab Öffnungszeiten und Buchungen prüfen.',"Durées indicatives depuis Gacomar. Vérifiez horaires et réservations avant de partir.","Durate indicative da Gacomar. Verificate orari e prenotazioni prima di partire.")}</p>
 ${active===parkKey||active==='familia'?`<aside>${parkInfo}</aside>`:''}
 ${!active||active==='lluvia'?`<aside>${tr('Con temporal, aplazad las salidas y consultad los avisos.','In severe weather, postpone outings and check warnings.','Bei Unwetter Ausflüge verschieben und Warnungen beachten.',"En cas d’intempéries, reportez les sorties et consultez les alertes.","In caso di forte maltempo rimandate le uscite e controllate le allerte.")} ${atlasLink('https://www.aemet.es/es/eltiempo/prediccion/avisos','AEMET')}</aside>`:''}
 <div class="personalCards">${choices.map(p=>`<article>
  <img loading="lazy" src="fotos/${p.image}.webp" alt="">
  ${p.recommended?`<strong class="kartPick">${icon('heart')}${tr('Favorito de Gacomar','Gacomar’s pick','Gacomars Favorit',"Coup de cœur Gacomar","Preferito di Gacomar")}</strong>`:''}
  ${extraHeart('plan-'+p.id)}
  <div><b>${planGroups[p.group]} · ${p.hours} · ${p.walking?modes.walk:modes.drive}</b>
  <h3>${p.title}</h3>
  <div class="personalStops">${p.website?p.area:p.park?atlasLink('https://www.holaislascanarias.com/centros-de-ocio-y-atracciones-turisticas/lanzarote/'+p.tourismSlug+'/',(p.id==='aqualava'?'Playa Blanca':'Costa Teguise')+' · Turismo de Canarias'):p.stops.map(s=>photos.includes(s)?`<button data-stop="${s}">${tripNames(s)}</button>`:atlasLink(venues.find(v=>v.name===s).url,s)).join(' → ')}</div>
  <p>${p.tip}</p><div class="personalLinks">${planLink(p)}
  ${p.website?atlasLink(p.website,tr('Información y reservas','Info & booking','Infos und Buchung',"Infos et réservation","Info e prenotazioni")):''}
  ${p.park?atlasLink(p.park,tr('Horarios y entradas','Hours & tickets','Öffnungszeiten & Tickets',"Horaires et billets","Orari e biglietti")):''}
  ${p.id==='oeste'?`<a href="/atardeceres/">${sunsetTitle}</a>`:p.id==='vinedos'?`<a href="/experiencias/#bodegas">${experienceLabels.bodegas}</a>`:''}
  ${shareWhatsApp(p.title,'plan-'+p.id)}
  </div></div></article>`).join('')}</div>`
 for(const button of personalSection.querySelectorAll('[data-stop]'))button.onclick=()=>openPlace(photos.indexOf(button.dataset.stop))
}
function personalAnswer(text){
 const q=normalize(text)
 const kart=/karting|go.?karts?|\bkarts?\b/.test(q)
 const sb=/san bartolome|\bsb\b|lanzarotekarting[.]com/.test(q)
 const gran=/gran karting|kartinglanzarote[.]com|aeropuerto|airport|flughafen|puerto del carmen/.test(q)
 const compare=kart&&sb===gran
 const activity=personalPlans.find(p=>p.track?kart&&!compare&&p.id===(sb?'karting':'gran-karting'):
  p.id==='acuario'?/acuario|aquarium/.test(q):
  p.id==='rancho'?/rancho texas/.test(q):
  p.id==='museo-atlantico'&&/museo atlantico|museo submarino|underwater museum|unterwassermuseum|museo subacuatico/.test(q))
 const parks=/parques? acuaticos?|aqualava|aqua ?parks?|water ?parks?|wasserpark|wasserparks|toboganes/.test(q)
 const group=/mal tiempo|si llueve|dia de lluvia|dia de viento|rainy day|bad weather|schlechtwetter|bei regen|bei wind/.test(q)?'lluvia':
 /en pareja|romantic|para dos|for couples|zu zweit|romantisch/.test(q)?'pareja':
 /con ninos|con peques|en familia|with (kids|children)|mit kindern/.test(q)?'familia':''
 if(!compare&&!activity&&!parks&&(!group||!/plan|que (hacer|ver)|ideas?|recomiend|activida|what to do|activities|recommend|unternehmen|ausflug|tipps/.test(q)))return false
 if(compare)message(personalPlans.filter(p=>p.track).map(p=>p.title+' · '+p.area+'\n'+p.tip).join('\n\n'))
 else if(activity)message(activity.title+' · '+activity.area+'\n'+activity.tip)
 else if(parks)message(personalPlans.filter(p=>p.park).map(p=>p.stops[0]+' · '+p.tip).join('\n\n')+'\n\n'+parkInfo)
 else message(planGroups[group]+'\n'+personalPlans.filter(p=>matchesPlan(p,group)).map(p=>p.title+' · '+p.hours).join('\n'))
 const button=document.createElement('button')
 button.textContent=(compare?'Karting':activity?.title||(parks?parkTitle:personalTitle))+' →'
 button.onclick=()=>{$('chat').close();visitPage('planes-para-ti',{hash:compare?'circuitos':activity?.id||(parks?parkKey:group)})}
 $('log').append(button)
 $('log').scrollTop=$('log').scrollHeight
 return true
}
