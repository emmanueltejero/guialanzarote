// Google Maps snapshot from 2026-04-06. Ratings are static.
// https://github.com/cactuslanzaroteit/lanzarote-restaurant-campaign/blob/ad863a5ccb72e842dee2ccb91d2c4a6bec1180ea/data/lanzarote-restaurants.json
function venue(name,town,address,types,score,reviews,id,coords,tip){
 const query=new URLSearchParams({api:1,query:[name,address,town,'Lanzarote'].join(', '),query_place_id:id})
 return {name,town,address,types,score,reviews,id,coords,tip,url:'https://www.google.com/maps/search/?'+query}
}
const venues=[
 venue("Antonio Restaurante","Puerto del Carmen","C. Reina Sofía, 29",["restaurant"],4.9,591,"ChIJW3nhLp0lRgwRBK3fJMfIsf8",[28.92566,-13.675577],
  tr("Atún para cenar y tarta de queso para compartir. Preguntad por el vino de la casa.","Try the tuna and share a slice of cheesecake. Ask about the house wine.","Probiert den Thunfisch und teilt euch ein Stück Käsekuchen. Fragt nach dem Hauswein.")),
 venue("Lani’s Gourmet Restaurant","Puerto del Carmen","Av. de las Playas, 26",["cafe", "restaurant"],4.7,1352,"ChIJtateN-8lRgwRONyghvD0Ld0",[28.919809,-13.649795],
  tr("Brunch en la terraza frente al mar. Si vais a mediodía, echad un vistazo a los mariscos.","Have brunch overlooking the sea. At lunchtime, check out the seafood.","Brunch auf der Terrasse mit Meerblick. Mittags lohnen sich die Meeresfrüchte.")),
 venue("Oasis Cocktail & Tapas Terrace","Puerto del Carmen","Av. de las Playas, 100A",["bar"],4.9,352,"ChIJM_JYloInRgwRoMFRR7UF22Q",[28.92843,-13.629086],
  tr("Una parada en Los Pocillos para compartir croquetas con un cóctel al atardecer.","Stop in Los Pocillos for croquettes to share and a sunset cocktail.","In Los Pocillos könnt ihr bei Sonnenuntergang Kroketten teilen und einen Cocktail trinken.")),
 venue("La Chalana","Puerto del Carmen","C. Teide, 38",["restaurant"],4.6,1710,"ChIJcxN365glRgwRBom8lfEK3Vk",[28.922388,-13.675032],
  tr("Para probar cocina canaria en el casco antiguo, pedid pulpo y papas con mojo.","Try Canarian cooking in the old town with octopus and potatoes with mojo sauce.","Probiert in der Altstadt kanarischen Oktopus und Kartoffeln mit Mojo.")),
 venue("Knela Café","San Bartolomé","Av. Alcalde Antonio Cabrera Barrera, 22",["cafe"],4.9,160,"ChIJ6ZUJdQAhRgwRYIGaEJCqMRo",[29.001005,-13.610809],
  tr("Antes de recorrer el centro de la isla, desayunad un bocadillo o probad la tarta de queso.","Stop for a breakfast sandwich or cheesecake before exploring the centre of the island.","Vor der Tour durchs Inselinnere gibt es hier belegte Brötchen oder Käsekuchen.")),
 venue("Katu Taberna","Arrecife","C. Ramón Manchón, 1",["bar"],4.9,158,"ChIJxwIAI6YnRgwRJeD3Bs4e88o",[28.958479,-13.549414],
  tr("Una copa de vino y unos pinchos en Arrecife. Si os gustan las anchoas, probad la gilda.","Pair a glass of wine with pintxos. If you like anchovies, try a gilda.","Ein Glas Wein zu Pintxos. Wer Sardellen mag, sollte eine Gilda probieren.")),
 venue("Mardeleva","Puerto del Carmen","C. los Infantes, 10",["restaurant"],4.6,1603,"ChIJYcNPV5glRgwRFJPAQIN5vI0",[28.921978,-13.673279],
  tr("Pedid mesa en la terraza con vistas al puerto y preguntad por el pescado del día o la paella.","Ask for a table overlooking the harbour and check the catch of the day or the paella.","Fragt nach einem Terrassenplatz mit Hafenblick und nach dem Tagesfang oder der Paella.")),
 venue("La Terracita de Flores","Puerto del Carmen","Av. de las Playas, S/N",["bar", "restaurant"],4.8,421,"ChIJ_5gdb9IlRgwRhAciOIGVYj8",[28.920757,-13.647753],
  tr("Tapas en la avenida. Combinad el ceviche o el pulpo con una copa de vino.","Tapas on the promenade. Pair the ceviche or octopus with a glass of wine.","Tapas an der Promenade. Zum Ceviche oder Oktopus passt ein Glas Wein.")),
 venue("Devon Restaurant and Bar","Puerto del Carmen","Av. de las Playas, 70",["cafe", "restaurant"],4.7,933,"ChIJVY6TIw0mRgwRqjI9wu0EAPc",[28.927816,-13.62724],
  tr("Un brunch británico junto al paseo o una merienda de té con scones.","Stop by the promenade for a British brunch or afternoon tea with scones.","Britischer Brunch an der Promenade oder Tee mit Scones am Nachmittag.")),
 venue("Vive Libre","Puerto del Carmen","CC Costa Luz, Av. de las Playas, 69, Local 50",["restaurant"],4.9,154,"ChIJxRTpMk8lRgwRGn4bWwvBgFE",[28.922365,-13.641292],
  tr("Tapas y tarta de queso con opciones sin gluten. Si sois celíacos, consultad el riesgo de contaminación cruzada.","Tapas and cheesecake with gluten-free options. If you have coeliac disease, ask about cross-contact.","Tapas und Käsekuchen mit glutenfreien Optionen. Bei Zöliakie nach Kreuzkontamination fragen.")),
 venue("Taberna de Nino","Puerto del Carmen","C. Timanfaya, 2, local 10",["bar", "restaurant"],4.5,2246,"ChIJQ-NAzZklRgwRXcYWah0IDxc",[28.920908,-13.666681],
  tr("Para tapear en grupo, empezad con croquetas y compartid un tartar de atún.","For a group tapas dinner, start with croquettes and share a tuna tartare.","Zum Tapas-Abend in der Gruppe passen Kroketten und Thunfischtatar zum Teilen.")),
 venue("Tulum Beach Club","Puerto del Carmen","Av. de las Playas, 99",["bar"],4.9,221,"ChIJEx61rsAnRgwRgx9KnEHIQmM",[28.929752,-13.630331],
  tr("Sabores mexicanos en la avenida. Guacamole para el centro y un mojito.","Mexican flavours on the promenade. Share guacamole over a mojito.","Mexikanische Küche an der Promenade. Teilt euch Guacamole zu einem Mojito.")),
 venue("Esquina Teguise","Teguise","C. León y Castillo, 10",["cafe", "bar"],4.7,709,"ChIJPxbb8TUhRgwRZaXbuYxTCpc",[29.058435,-13.560322],
  tr("Brunch después de pasear por la villa. Probad los batidos de fruta y consultad las opciones veganas.","After a walk through town, stop for brunch, fruit smoothies and vegan options.","Nach dem Stadtbummel gibt es hier Brunch, Fruchtsmoothies und vegane Optionen.")),
 venue("La Casa de la Playa","Arrieta","C. el Lajero, 1C",["restaurant"],4.5,6223,"ChIJ0dHNMu2hSAwRqzWFHgM8Kjw",[29.128157,-13.464757],
  tr("Junto a la playa de La Garita, preguntad por la pesca del día con papas y mojo.","By La Garita beach, ask for the catch of the day with potatoes and mojo sauce.","Am Strand La Garita schmeckt der Tagesfang mit Kartoffeln und Mojo.")),
 venue("El Guachinche de Luis","Costa Teguise","Av. Islas Canarias, 19, CC Las Maretas, local 23",["restaurant", "bar"],4.8,1236,"ChIJb_RCJy6cSAwR4_t3FZjp94s",[29.000037,-13.489859],
  tr("Cocina canaria en Las Maretas. Compartid unas tapas y papas arrugadas con mojo.","Canarian cooking in Las Maretas. Share tapas and wrinkled potatoes with mojo.","Kanarische Küche in Las Maretas. Teilt euch Tapas und Runzelkartoffeln mit Mojo.")),
 venue("La Tapita","Playa Blanca","C. el Correíllo, 14",["cafe", "bar"],4.5,624,"ChIJySR5NUg3RgwRy-V-t2zMbWQ",[28.863676,-13.830587],
  tr("Una pausa para el café en el centro de Playa Blanca. Si os quedáis a tapear, probad las croquetas.","A coffee stop in central Playa Blanca. Try the croquettes if you stay for tapas.","Kaffeepause im Zentrum von Playa Blanca. Wer für Tapas bleibt, kann die Kroketten probieren.")),
 venue("La Ermita Tapas Bar","Tías","Av. Central, 63",["bar"],4.6,1855,"ChIJdzh8ADQkRgwRomCOrWmO0hU",[28.954522,-13.653709],
  tr("Al subir a Tías, pedid varios platos para compartir. Preguntad por los hojaldres y los higos.","Head up to Tías for plates to share. Ask about the puff pastries and figs.","In Tías gibt es kleine Gerichte zum Teilen. Fragt nach Blätterteiggebäck und Feigen.")),
 venue("Majo Picón","Tinajo","C. Miguel Lantigua, 18",["restaurant"],4.8,956,"ChIJlVw9RLwjRgwRTv_tIwjIXZI",[29.065225,-13.678371],
  tr("Tras recorrer el oeste, compartid unas berenjenas, croquetas y pan bao.","After touring the west, share aubergines, croquettes and bao buns.","Nach der Westtour könnt ihr Auberginen, Kroketten und Bao-Brötchen teilen.")),
 venue("La Cascada Puerto","Puerto del Carmen","C. Roque Nublo",["restaurant"],4.5,5038,"ChIJGcsAhpclRgwR7eFQA5mxy7k",[28.921291,-13.670494],
  tr("Carne a la brasa en el casco antiguo. Preguntad por los cortes para compartir y el precio al peso.","Grilled meats in the old town. Ask which cuts are good for sharing and check the price by weight.","Gegrilltes Fleisch in der Altstadt. Fragt nach Stücken zum Teilen und dem Preis pro Kilo.")),
 venue("Delhi Delicious","Puerto del Carmen","Av. de las Playas, 11",["restaurant"],4.8,355,"ChIJx_QlsOIlRgwR7V8Nl6Ep4hk",[28.92098,-13.663061],
  tr("Para una cena india, compartid un pollo tikka masala y un curry de cordero. Consultad el picante.","Share chicken tikka masala and a lamb curry. Ask how spicy each dish is.","Teilt euch Chicken Tikka Masala und ein Lammcurry. Fragt nach dem Schärfegrad.")),
 venue("Vino + Lanzarote Bar","Puerto del Carmen","C.C. Playa Blanca, C. Timanfaya, s/n",["bar"],4.5,1278,"ChIJW_VelZYlRgwRrSA5cWiC8cs",[28.920708,-13.666642],
  tr("Probad un vino de Lanzarote por copas con tapas de pulpo.","Try a glass of Lanzarote wine with octopus tapas.","Probiert ein Glas Wein aus Lanzarote zu Oktopus-Tapas.")),
 venue("Asian Home","Puerto del Carmen","Av. de las Playas, 99, local 15",["restaurant"],4.8,1195,"ChIJfdo8R-InRgwRXCmnqH443u8",[28.929579,-13.629839],
  tr("Para variar en Los Pocillos, combinad sushi y platos calientes de cocina china.","Mix sushi and hot Chinese dishes in Los Pocillos.","Kombiniert in Los Pocillos Sushi mit warmen chinesischen Gerichten.")),
 venue("El Patio Crèperie","Teguise","C. Duende, s/n",["cafe", "bar"],4.7,1165,"ChIJaQri02UgRgwRQqeUVXWVipw",[29.058803,-13.56067],
  tr("Un crêpe para desayunar en la villa o una ronda de tapas y mojitos más tarde.","Have a breakfast crêpe in town or come later for tapas and mojitos.","Ein Crêpe zum Frühstück in der Altstadt oder später Tapas und Mojitos.")),
 venue("Lilium","Arrecife","Marina Lanzarote, Av. Olof Palme, s/n",["restaurant"],4.6,964,"ChIJhwtqJnYnRgwRcJYB2qoNhFo",[28.962438,-13.538951],
  tr("En la marina de Arrecife, reservad con tiempo para el menú degustación y preguntad por el maridaje.","Book ahead for a tasting menu at Arrecife marina and ask about wine pairings.","Reserviert für das Degustationsmenü am Jachthafen von Arrecife und fragt nach der Weinbegleitung.")),
 venue("Los Amigos Café Bar","Costa Teguise","Playa Bastián, Av. del Mar, 28",["cafe", "bar"],4.6,577,"ChIJlwLDqzScSAwRjEkNvZ_HCoY",[28.993095,-13.497247],
  tr("Tras un baño en Playa Bastián, parad a tomar un café o a compartir unas tapas.","After a swim at Playa Bastián, stop for coffee or a few tapas to share.","Nach dem Baden an der Playa Bastián gibt es hier Kaffee oder Tapas zum Teilen.")),
 venue("Casual.Seafood","Playa Blanca","C. Irlanda, 7, Local 19",["restaurant"],4.9,468,"ChIJy56Pi6E3RgwR__fs2bQgVGA",[28.863735,-13.870633],
  tr("Cocina portuguesa en el oeste de Playa Blanca. Preguntad por la cataplana de marisco para compartir.","Portuguese cooking in western Playa Blanca. Ask about sharing a seafood cataplana.","Portugiesische Küche im Westen von Playa Blanca. Fragt nach einer Meeresfrüchte-Cataplana zum Teilen.")),
 venue("Mirador de Los Valles","Los Valles","C. Celemín, 21",["restaurant"],4.8,1730,"ChIJH84Pwo6fSAwRhCgO8SkCybU",[29.094805,-13.512709],
  tr("En la carretera hacia Haría, parad para probar queso de cabra y tarta de calabaza.","On the way to Haría, stop for goat’s cheese and pumpkin pie.","Haltet auf dem Weg nach Haría für Ziegenkäse und Kürbiskuchen an.")),
 venue("La Casona de Yaiza","Yaiza","C. Valle de Fenauso, 11",["restaurant"],4.7,730,"ChIJif3mUHI7RgwRWKq0wD-ML6k",[28.948763,-13.762329],
  tr("Tras la visita a Timanfaya, preguntad por el gazpacho y los tacos.","After visiting Timanfaya, ask about the gazpacho and tacos.","Fragt nach dem Besuch von Timanfaya nach Gazpacho und Tacos.")),
 venue("La Cabaña","Mácher","Carretera Tías, 84",["restaurant"],4.8,455,"ChIJTVJrxfskRgwRUfCZA1bNzc0",[28.948236,-13.687398],
  tr("Una cena en Mácher de camino a La Geria. Consultad la parrilla y dejad sitio para el postre.","Dinner in Mácher on the road to La Geria. Check the grill menu and save room for dessert.","Abendessen in Mácher auf dem Weg nach La Geria. Schaut auf die Grillkarte und lasst Platz für Nachtisch.")),
 venue("Strava Vermutería","Arrecife","C. Ginés de Castro y Álvarez, 9, B",["bar"],4.6,1189,"ChIJMSzs3IEnRgwRoelaOysatTg",[28.959277,-13.547698],
  tr("Un vermú en la capital con croquetas para compartir. Preguntad también por el atún.","Try a vermouth in the capital with croquettes to share. Ask about the tuna too.","Ein Wermut in der Inselhauptstadt mit Kroketten zum Teilen. Fragt auch nach dem Thunfisch.")),
]

const diningTypes={
 all:[tr('Todos','All','Alle'),'mojo'],
 restaurant:[tr('Restaurantes','Restaurants','Restaurants'),'pescado'],
 cafe:[tr('Cafés y brunch','Cafés & brunch','Cafés & Brunch'),'desayuno'],
 bar:[tr('Bares y tapas','Bars & tapas','Bars & Tapas'),'vinos']
}
const homeTown='Puerto del Carmen'
const diningTowns=[...new Set(venues.map(v=>v.town))].sort((a,b)=>a.localeCompare(b,lang))
const diningScore=v=>v.score.toLocaleString(lang)
const diningReviews=v=>v.reviews.toLocaleString(lang)+' '+tr('reseñas','reviews','Rezensionen')
$('food').insertAdjacentHTML('afterbegin',`
<b>${venues.length} ${tr('sitios','places','Lokale')} · ${diningTowns.length} ${tr('localidades','towns','Orte')}</b>
<h2>${foodTitle}</h2>
<p>${tr('Seleccionamos locales con al menos 4,5 sobre 5 y 100 reseñas. Las valoraciones son orientativas. Consultad la nota actual y los horarios en Google Maps.','We picked places with at least 4.5 stars and 100 reviews. Ratings are a guide. Check Google Maps for current ratings and opening hours.','Wir haben Lokale mit mindestens 4,5 Sternen und 100 Rezensionen ausgewählt. Die Bewertungen dienen zur Orientierung. Aktuelle Bewertungen und Öffnungszeiten findet ihr auf Google Maps.')}</p>
<div id="diningTypes">${Object.entries(diningTypes).map(([type,[label,slug]])=>
 `<button data-type="${type}"><img loading="lazy" src="fotos/${slug}.webp" alt="">${label}</button>`).join('')}</div>
<div class="diningTools">
 <select id="diningTown" aria-label="${tr('Localidad','Town','Ort')}">
 <option value="">${tr('Toda la isla','Whole island','Ganze Insel')}</option>
 ${[homeTown,...diningTowns.filter(t=>t!==homeTown)].map(t=>`<option>${t}</option>`).join('')}
 </select>
 <select id="diningOrder" aria-label="${tr('Ordenar por','Sort by','Sortieren nach')}">
 <option value="guide">${tr('Selección de la guía','Guide picks','Empfehlungen')}</option>
 <option value="score">${tr('Mejor valoración','Highest rated','Bestbewertet')}</option>
 <option value="reviews">${tr('Más reseñas','Most reviews','Meiste Rezensionen')}</option>
 </select>
 <small id="diningCount" role="status"></small>
</div>
<div id="diningList"></div>
<button id="diningMore" class="outline" aria-controls="diningList"></button>
<small class="diningCredits">${tr('Fotos de cocina local','Local cuisine photos','Fotos der Inselküche')} · Turismo de Lanzarote ·
 ${Object.values(diningTypes).map(([label,slug])=>`<a href="${sources[slug]}" target="_blank" rel="noopener">${label}</a>`).join(' / ')}</small>`)

let diningType='all'
const diningLimit=6
function diningMatches(type,town){
 return venues.filter(v=>(type==='all'||v.types.includes(type))&&(!town||town===v.town))
}
function renderDining(expanded=false){
 const town=$('diningTown').value
 const list=diningMatches(diningType,town)
 if($('diningOrder').value==='score')list.sort((a,b)=>b.score-a.score||b.reviews-a.reviews)
 if($('diningOrder').value==='reviews')list.sort((a,b)=>b.reviews-a.reviews)
 for(const button of $('diningTypes').children){
  button.setAttribute('aria-pressed',button.dataset.type===diningType)
 }
 const shown=expanded?list:list.slice(0,diningLimit)
 $('diningCount').textContent=tr(`${shown.length} de ${list.length} locales`,`${shown.length} of ${list.length} places`,`${shown.length} von ${list.length} Lokalen`)
 $('diningList').innerHTML=shown.map(v=>`<article>
  <b>${v.town}</b><h3>${v.name}</h3>
  <div class="rating"><em>★ ${diningScore(v)}</em> ${diningReviews(v)}</div>
  <p>${v.tip}</p>
  <small>${icon('map-pin')}${v.address}</small>
  <a href="${v.url}" target="_blank" rel="noopener" aria-label="${v.name} · Google Maps">Google Maps ↗</a>
 </article>`).join('')
 const more=$('diningMore')
 more.hidden=list.length<=diningLimit
 more.setAttribute('aria-expanded',expanded)
 more.textContent=expanded?tr('Ver menos','Show less','Weniger anzeigen'):tr(`Ver los ${list.length} locales`,`Show all ${list.length} places`,`Alle ${list.length} Lokale anzeigen`)
 if(!list.length){
  $('diningList').innerHTML=`<p>${tr('No hay locales de esta categoría en la selección de','No places in this category in our selection for','Keine passenden Lokale in der Auswahl für')} ${town}. <button>${tr('Buscar en toda la isla','Search the whole island','Auf der ganzen Insel suchen')}</button></p>`
  $('diningList').querySelector('button').onclick=()=>{$('diningTown').value='';renderDining()}
 }
}
for(const button of $('diningTypes').children)button.onclick=()=>{
 diningType=button.dataset.type
 renderDining()
}
$('diningTown').onchange=$('diningOrder').onchange=()=>renderDining()
$('diningMore').onclick=()=>{
 const expand=$('diningMore').getAttribute('aria-expanded')!=='true'
 renderDining(expand)
 if(!expand)$('diningTypes').scrollIntoView()
 else $('diningList').children[diningLimit].querySelector('a').focus({preventScroll:true})
}
renderDining()

function showDiningAnswer(question){
 const q=normalize(question)
 if(/coffee (maker|machine)|kaffeemaschine|cafetera/.test(q))return false
 const named=venues.find(v=>q.includes(normalize(v.name)))
 let type='restaurant'
 if(/\b(cafes?|cafeterias?|brunch|desayun\w*|breakfast|coffee|kaffee|fruhstuck\w*)\b/.test(q))type='cafe'
 else if(/\b(bar|bares|bars|tapas?|tapear|copas|coctel\w*|cocktails?|drinks?|vermu)\b/.test(q))type='bar'
 else if(!named&&!/\b(restaurants?|restaurantes?|cenar|cena|dinner|abendessen|comer|comida|gastronomia|almorzar|almuerzo|eat|food|lunch|essen|mittagessen)\b/.test(q))return false
 // Match Costa Teguise before Teguise and avoid matching Tías inside other words.
 const town=[...diningTowns].sort((a,b)=>b.length-a.length).find(t=>new RegExp('\\b'+normalize(t)+'\\b').test(q))
 const area=named?.town||town||(/gacomar|nearby|near me|cerca|in der nahe|sin coche|on foot|a pie|zu fu[ßs]/.test(q)?homeTown:'')
 const options=diningMatches(type,area)
 const byRating=/mejor valorad|mejor puntuad|top rated|highest rated|bestbewertet/.test(q)
 if(byRating)options.sort((a,b)=>b.score-a.score||b.reviews-a.reviews)
 const picks=named?[named]:options.slice(0,3)
 const heading=picks.length?(named?foodTitle:diningTypes[type][0]):tr('Sin resultados en la guía','No matches in the guide','Keine Treffer im Reiseführer')
 message(heading+' · '+(area||'Lanzarote')+'\n'+(picks.length?tr('Valoraciones orientativas de Google Maps','Google Maps ratings for reference','Google-Maps-Bewertungen zur Orientierung')+'\n\n':'')+
  picks.map(v=>v.name+' · ★ '+diningScore(v)+' · '+diningReviews(v)+'\n'+v.tip).join('\n\n'))
 for(const v of picks){
  const link=document.createElement('a')
  link.className='diningLink'
  link.href=v.url
  link.target='_blank'
  link.rel='noopener'
  link.textContent=v.name+' · '+v.town+' ↗'
  $('log').append(link)
 }
 const button=document.createElement('button')
 button.textContent=foodTitle+' →'
 button.onclick=()=>{
  $('chat').close()
  diningType=named?'all':type
  $('diningTown').value=picks.length?area:''
  $('diningOrder').value=byRating?'score':'guide'
  renderDining()
  $('food').scrollIntoView()
 }
 $('log').append(button)
 $('log').scrollTop=$('log').scrollHeight
 return true
}
