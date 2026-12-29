const personalTitle=tr('Planes para ti','Plans for you','Pläne für dich')
const planGroups={
 pareja:tr('En pareja','For couples','Zu zweit'),
 familia:tr('Con niños','With kids','Mit Kindern'),
 lluvia:tr('Mal tiempo','Bad weather','Schlechtwetter')
}
const parkTitle=tr('Parques acuáticos','Water parks','Wasserparks')
const parkKey='parques-acuaticos'
const parkInfo=tr('Antes de salir, confirmad la apertura, el precio y la altura mínima de cada atracción. Acompañad a los niños en el agua.',
 'Before leaving, check opening dates, prices and height limits for each ride. Stay with children in the water.',
 'Prüft vorab Öffnungstage, Preise und Mindestgrößen der Attraktionen. Begleitet Kinder im Wasser.')
const personalPlans=[
 {id:'puerto',group:'pareja',image:'chica',hours:'2–3 h',walking:true,stops:['chica','Taberna de Nino'],
  title:tr('Una cita junto al mar','A seaside date','Ein Abend am Meer'),
  tip:tr('Bajad a Playa Chica al final de la tarde. Pasead junto a la cala y subid a la taberna para compartir croquetas y tartar de atún. Reservad mesa para dos.',
   'Walk down to Playa Chica in the late afternoon. Stroll along the cove and head up to the tavern for croquettes and tuna tartare. Book a table for two.',
   'Spaziert am späten Nachmittag zur Playa Chica. Nach einer Runde an der Bucht geht es hinauf zur Taverne. Reserviert einen Tisch für zwei und teilt euch Kroketten und Thunfischtatar.')},
 {id:'oeste',group:'pareja',image:'clicos',hours:'3–4 h',stops:['janubio','clicos','golfo'],
  title:tr('La última luz de El Golfo','Golden hour in El Golfo','Abendlicht in El Golfo'),
  tip:tr('Mirad los colores de las salinas y llegad al mirador de los Clicos con luz. Volved al pueblo antes de que oscurezca y cenad pescado frente al mar.',
   'Take in the colours of the salt pans and reach the lagoon lookout in daylight. Return to the village before dark for a fish dinner by the sea.',
   'Betrachtet die Farben der Salinen und besucht den Aussichtspunkt bei Tageslicht. Kehrt vor Einbruch der Dunkelheit ins Dorf zurück und genießt Fisch am Meer.')},
 {id:'vinedos',group:'pareja',image:'geria',hours:'3–4 h',stops:['geria','La Cabaña'],
  title:tr('Viñedos y cena en Mácher','Vineyards and dinner in Mácher','Weinberge und Abendessen in Mácher'),
  tip:tr('Reservad una visita de tarde en La Geria y seguid hasta Mácher para cenar a la brasa. Si queréis catar los dos, organizad el transporte antes de salir.',
   'Book an afternoon winery visit in La Geria and continue to Mácher for a grill dinner. Arrange a driver in advance if you both want to taste wine.',
   'Bucht nachmittags eine Führung in La Geria und fahrt zum Grillabend nach Mácher. Organisiert vorab eine Fahrt, wenn ihr beide Wein probieren möchtet.')},
 {id:'aqualava',group:'familia',image:'aqualava',hours:'3–5 h',stops:['Aqualava Waterpark, Playa Blanca'],
  park:'https://www.aqualava.net/',tourismSlug:'aqualava-water-park',
  title:'Aqualava Waterpark',
  tip:tr('Para ir con peques o disfrutar sin prisas, empezad en el castillo infantil y seguid por el río lento. Las piscinas se climatizan con energía geotérmica. También hay piscina de olas.',
   'For younger kids or a slower pace, start at the children’s castle and float along the lazy river. Geothermal energy heats the pools. There is also a wave pool.',
   'Für kleinere Kinder oder einen entspannten Tag startet an der Kinderburg und lasst euch im Strömungskanal treiben. Die Becken werden mit Erdwärme beheizt. Es gibt auch ein Wellenbad.')},
 {id:'aquapark',group:'familia',image:'aquapark',hours:'4–6 h',stops:['Aquapark Costa Teguise'],
  park:'https://aquaparklanzarote.es/',tourismSlug:'aquapark-costa-teguise',
  title:'Aquapark Costa Teguise',
  tip:tr('Si os gustan los toboganes, probad las pistas paralelas para echar una carrera en familia. En el Río Loco se baja en flotador. Comprobad el calendario de temporada antes de ir.',
   'For slide fans, race side by side on the family slides and ride the Río Loco on an inflatable. Check seasonal opening dates before setting off.',
   'Für Rutschenfans gibt es parallele Bahnen für ein Familienrennen. Im Río Loco geht es auf einem Reifen abwärts. Prüft vor der Fahrt die Saisonzeiten.')},
 {id:'dinosaurios',group:'familia',image:'grande',hours:'2–3 h',walking:true,stops:['Lost World Restaurant','grande'],
  title:tr('Dinosaurios y castillos de arena','Dinosaurs and sandcastles','Dinosaurier und Sandburgen'),
  tip:tr('Empezad con un desayuno entre dinosaurios en el centro Biosfera. Después bajad a Playa Grande con cubo, agua y sombrilla. Para volver a pie, contad con la subida.',
   'Start with breakfast among dinosaurs at Biosfera. Walk down to Playa Grande with a bucket, water and a parasol. Allow for the uphill walk home.',
   'Frühstückt im Biosfera zwischen Dinosauriern. Nehmt Eimer, Wasser und Sonnenschirm zur Playa Grande mit. Plant für den Rückweg den Anstieg ein.')},
 {id:'cangrejos',group:'familia',image:'jameos',hours:'4–5 h',stops:['jameos','garita','arrieta'],
  title:tr('En busca del cangrejo blanco','Spot the white crabs','Auf der Suche nach weißen Krebsen'),
  tip:tr('Buscad los diminutos cangrejos sin tocar el agua. Hay escaleras, así que para bebés conviene un portabebés. Haced una pausa en La Garita y comed en Arrieta.',
   'Look for the tiny crabs without touching the water. Bring a baby carrier for the stairs. Take a break at La Garita and have lunch in Arrieta.',
   'Entdeckt die kleinen Krebse, ohne das Wasser zu berühren. Für die Treppen ist eine Babytrage praktisch. Macht Pause an der Garita und esst in Arrieta.')},
 {id:'playablanca',group:'familia',image:'flamingo',hours:'3–4 h',stops:['flamingo','dorada'],
  title:tr('Dos playas a vuestro ritmo','Two beaches at your pace','Zwei Strände ohne Eile'),
  tip:tr('Jugad en la arena de Flamingo y parad a comer en el paseo. Si quedan energías, acercaos a Playa Dorada. Revisad la bandera y acompañad siempre a los niños en el agua.',
   'Play on Flamingo beach and stop for lunch on the promenade. Try Playa Dorada if everyone has energy left. Check the flags and stay with children in the water.',
   'Spielt am Strand Flamingo und esst an der Promenade. Wer noch Energie hat, fährt zur Playa Dorada. Beachtet die Flaggen und begleitet Kinder immer ins Wasser.')},
 {id:'museo',group:'lluvia',image:'castillo',hours:'2–3 h',stops:['castillo','Katu Taberna'],
  title:tr('Arte entre muros de piedra','Art inside a fortress','Kunst hinter Festungsmauern'),
  tip:tr('Si llueve, recorred las salas del Museo Internacional de Arte Contemporáneo en Arrecife. Después, pedid mesa dentro de Katu para probar sus pinchos.',
   'On a rainy day explore the galleries of the International Museum of Contemporary Art in Arrecife. Then ask for an indoor table at Katu for pintxos.',
   'Bei Regen könnt ihr die Säle des Museums für zeitgenössische Kunst in Arrecife besuchen. Fragt danach im Katu nach einem Tisch drinnen für Pintxos.')},
 {id:'lava',group:'lluvia',image:'cueva',hours:'2–3 h',stops:['cueva'],
  title:tr('Bajo la lava de La Corona','Beneath the lava of La Corona','Unter der Lava von La Corona'),
  tip:tr('Para un día de viento, reservad la visita guiada al túnel volcánico. Hay escalones y pasos bajos. Confirmad la apertura y evitad el desplazamiento si hay avisos de lluvias intensas.',
   'On a windy day book a guided lava tunnel tour. Expect steps and low passages. Check opening status and avoid the drive during heavy rain warnings.',
   'Bucht bei Wind eine Führung durch die Lavaröhre. Es gibt Stufen und niedrige Durchgänge. Öffnung prüfen und bei Starkregenwarnungen auf die Fahrt verzichten.')},
 {id:'artesania',group:'lluvia',image:'campesino',hours:'2–3 h',stops:['campesino','Knela Café'],
  title:tr('Oficios de la isla y café','Island crafts and coffee','Inselhandwerk und Kaffee'),
  tip:tr('Con viento moderado, preguntad por los talleres a cubierto en la Casa Museo del Campesino. Hay que cruzar patios abiertos. Terminad con café y tarta en San Bartolomé.',
   'In a moderate breeze, ask about indoor workshops at the farmhouse museum. You will cross open courtyards. Finish with coffee and cake in San Bartolomé.',
   'Bei mäßigem Wind fragt nach Workshops in den Innenräumen des Bauernmuseums. Die Höfe sind offen. Zum Abschluss gibt es Kaffee und Kuchen in San Bartolomé.')}
]
const personalSection=$('personal')
const planUrl=id=>'/planes-para-ti/#'+id
const planLink=p=>atlasLink(tripMaps(p),'Google Maps')
for(const p of personalPlans){
 registerFavorite('plan-'+p.id,p.title,planGroups[p.group],p.hours+' · '+p.stops.map(tripNames).join(' → '),
  `<a href="${planUrl(p.id)}">${tr('Ver plan','View plan','Plan ansehen')}</a>`+planLink(p))
}
const personalMenu=document.createElement('div')
personalMenu.className='personalMenu'
personalMenu.innerHTML=`<a href="/planes-para-ti/">${personalTitle} ${icon('arrow-right')}</a>`+
 Object.entries(planGroups).map(([key,title])=>`<a href="${planUrl(key)}">${title}</a>`).join('')
homeExplore.prepend(personalMenu)
function showPersonal(hash){
 const selected=personalPlans.find(p=>p.id===hash)
 const group=selected?.group||(Object.hasOwn(planGroups,hash)?hash:'')
 const parksOnly=hash===parkKey
 const choices=parksOnly?personalPlans.filter(p=>p.park):group?personalPlans.filter(p=>p.group===group):personalPlans
 if(selected)choices.sort((a,b)=>Number(b===selected)-Number(a===selected))
 personalSection.innerHTML=`
 <b>GACOMAR · PUERTO DEL CARMEN</b>
 <h2>${tr('¿Qué os apetece hacer?','What are you in the mood for?','Worauf habt ihr Lust?')}</h2>
 <div class="personalFilters">${Object.entries({'':labels.Todo,...planGroups,[parkKey]:parkTitle}).map(([key,title])=>
  `<a href="${planUrl(key)}" ${(parksOnly?parkKey:group)===key?'aria-current="true"':''}>${title}</a>`).join('')}</div>
 <p>${tr('Duraciones orientativas desde Gacomar. Confirmad horarios y reservas antes de salir.','Approximate times from Gacomar. Check opening hours and bookings before leaving.','Ungefähre Dauer ab Gacomar. Vorab Öffnungszeiten und Buchungen prüfen.')}</p>
 ${parksOnly||group==='familia'?`<aside>${parkInfo}</aside>`:''}
 ${!parksOnly&&(!group||group==='lluvia')?`<aside>${tr('Con temporal, aplazad las salidas y consultad los avisos.','In severe weather, postpone outings and check warnings.','Bei Unwetter Ausflüge verschieben und Warnungen beachten.')} ${atlasLink('https://www.aemet.es/es/eltiempo/prediccion/avisos','AEMET')}</aside>`:''}
 <div class="personalCards">${choices.map(p=>`<article>
  <img loading="lazy" src="fotos/${p.image}.webp" alt="">
  ${extraHeart('plan-'+p.id)}
  <div><b>${planGroups[p.group]} · ${p.hours} · ${p.walking?modes.walk:modes.drive}</b>
  <h3>${p.title}</h3>
  <div class="personalStops">${p.park?atlasLink('https://www.holaislascanarias.com/centros-de-ocio-y-atracciones-turisticas/lanzarote/'+p.tourismSlug+'/',(p.id==='aqualava'?'Playa Blanca':'Costa Teguise')+' · Turismo de Canarias'):p.stops.map(s=>photos.includes(s)?`<button data-stop="${s}">${tripNames(s)}</button>`:atlasLink(venues.find(v=>v.name===s).url,s)).join(' → ')}</div>
  <p>${p.tip}</p><div class="personalLinks">${planLink(p)}
  ${p.park?atlasLink(p.park,tr('Horarios y entradas','Hours & tickets','Öffnungszeiten & Tickets')):''}
  ${p.id==='oeste'?`<a href="/atardeceres/">${sunsetTitle}</a>`:p.id==='vinedos'?`<a href="/experiencias/#bodegas">${experienceLabels.bodegas}</a>`:''}
  </div></div></article>`).join('')}</div>`
 for(const button of personalSection.querySelectorAll('[data-stop]'))button.onclick=()=>openPlace(photos.indexOf(button.dataset.stop))
}
function personalAnswer(text){
 const q=normalize(text)
 const parks=/parques? acuaticos?|aqualava|aqua ?parks?|water ?parks?|wasserpark|wasserparks|toboganes/.test(q)
 const group=/mal tiempo|si llueve|dia de lluvia|dia de viento|rainy day|bad weather|schlechtwetter|bei regen|bei wind/.test(q)?'lluvia':
 /en pareja|romantic|para dos|for couples|zu zweit|romantisch/.test(q)?'pareja':
 /con ninos|con peques|en familia|with (kids|children)|mit kindern/.test(q)?'familia':''
 if(!parks&&(!group||!/plan|que (hacer|ver)|ideas?|recomiend|activida|what to do|activities|recommend|unternehmen|ausflug|tipps/.test(q)))return false
 if(parks)message(personalPlans.filter(p=>p.park).map(p=>p.stops[0]+' · '+p.tip).join('\n\n')+'\n\n'+parkInfo)
 else message(planGroups[group]+'\n'+personalPlans.filter(p=>p.group===group).map(p=>p.title+' · '+p.hours).join('\n'))
 const button=document.createElement('button')
 button.textContent=(parks?parkTitle:personalTitle)+' →'
 button.onclick=()=>{$('chat').close();visitPage('planes-para-ti',{hash:parks?parkKey:group})}
 $('log').append(button)
 $('log').scrollTop=$('log').scrollHeight
 return true
}
