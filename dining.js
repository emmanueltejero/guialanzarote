// Google Maps snapshot from 2026-04-06. Ratings are static.
// https://github.com/cactuslanzaroteit/lanzarote-restaurant-campaign/blob/ad863a5ccb72e842dee2ccb91d2c4a6bec1180ea/data/lanzarote-restaurants.json
function venue(name,town,address,types,score,reviews,id,coords,tip,cuisine,price,features){
 const query=new URLSearchParams({api:1,query:[name,address,town,'Lanzarote'].join(', ')})
 if(coords)query.set('query_place_id',id)
 return {name,town,address,types,score,reviews,id,coords,tip,cuisines:cuisine.split(' '),price,features,url:'https://www.google.com/maps/search/?'+query}
}
const hariaTowns=['Haría','Arrieta','Órzola','Punta Mujeres','Máguez','Ye','Mala','Guinate','Tabayesco']
const hariaLabel=tr('Haría · todo el municipio','Haría · entire municipality','Haría · gesamte Gemeinde',"Haría · toute la commune","Haría · tutto il comune")
const venues=[
 venue("Antonio Restaurante","Puerto del Carmen","C. Reina Sofía, 29",["restaurant"],4.9,591,"ChIJW3nhLp0lRgwRBK3fJMfIsf8",[28.92566,-13.675577],
  tr("Atún para cenar y tarta de queso para compartir. Preguntad por el vino de la casa.","Try the tuna and share a slice of cheesecake. Ask about the house wine.","Probiert den Thunfisch und teilt euch ein Stück Käsekuchen. Fragt nach dem Hauswein.","Goûtez le thon, partagez un cheesecake et demandez le vin maison.","Provate il tonno, dividete una cheesecake e chiedete il vino della casa."), "med", "€€", []),
 venue("Lani’s Gourmet Restaurant","Puerto del Carmen","Av. de las Playas, 26",["cafe", "restaurant"],4.7,1352,"ChIJtateN-8lRgwRONyghvD0Ld0",[28.919809,-13.649795],
  tr("Brunch en la terraza frente al mar. Si vais a mediodía, echad un vistazo a los mariscos.","Have brunch overlooking the sea. At lunchtime, check out the seafood.","Brunch auf der Terrasse mit Meerblick. Mittags lohnen sich die Meeresfrüchte.","Brunch face à la mer et fruits de mer à midi.","Brunch vista mare e frutti di mare a pranzo."), "fish med", "€€", ["breakfast", "terrace", "sea"]),
 venue("Oasis Cocktail & Tapas Terrace","Puerto del Carmen","Av. de las Playas, 100A",["bar"],4.9,352,"ChIJM_JYloInRgwRoMFRR7UF22Q",[28.92843,-13.629086],
  tr("Una parada en Los Pocillos para compartir croquetas con un cóctel al atardecer.","Stop in Los Pocillos for croquettes to share and a sunset cocktail.","In Los Pocillos könnt ihr bei Sonnenuntergang Kroketten teilen und einen Cocktail trinken.","À Los Pocillos, croquettes à partager et cocktail au soleil couchant.","A Los Pocillos, crocchette da condividere e cocktail al tramonto."), "tapas", "", ["terrace"]),
 venue("La Chalana","Puerto del Carmen","C. Teide, 38",["restaurant"],4.6,1710,"ChIJcxN365glRgwRBom8lfEK3Vk",[28.922388,-13.675032],
  tr("Para probar cocina canaria en el casco antiguo, pedid pulpo y papas con mojo.","Try Canarian cooking in the old town with octopus and potatoes with mojo sauce.","Probiert in der Altstadt kanarischen Oktopus und Kartoffeln mit Mojo.","Cuisine canarienne dans la vieille ville, poulpe et pommes de terre au mojo.","Cucina canaria nel centro storico, polpo e patate con mojo."), "local", "€20–30", ["terrace"]),
 venue("Knela Café","San Bartolomé","Av. Alcalde Antonio Cabrera Barrera, 22",["cafe"],4.9,160,"ChIJ6ZUJdQAhRgwRYIGaEJCqMRo",[29.001005,-13.610809],
  tr("Antes de recorrer el centro de la isla, desayunad un bocadillo o probad la tarta de queso.","Stop for a breakfast sandwich or cheesecake before exploring the centre of the island.","Vor der Tour durchs Inselinnere gibt es hier belegte Brötchen oder Käsekuchen.","Sandwich ou cheesecake avant de découvrir le centre de l’île.","Panino o cheesecake prima di esplorare il centro dell’isola."), "cafe", "€1–10", ["breakfast"]),
 venue("Katu Taberna","Arrecife","C. Ramón Manchón, 1",["bar"],4.9,158,"ChIJxwIAI6YnRgwRJeD3Bs4e88o",[28.958479,-13.549414],
  tr("Una copa de vino y unos pinchos en Arrecife. Si os gustan las anchoas, probad la gilda.","Pair a glass of wine with pintxos. If you like anchovies, try a gilda.","Ein Glas Wein zu Pintxos. Wer Sardellen mag, sollte eine Gilda probieren.","Vin et pintxos. Pour les amateurs d’anchois, essayez la gilda.","Vino e pintxos. Se amate le acciughe provate la gilda."), "tapas", "€10–20", ["terrace"]),
 venue("Mardeleva","Puerto del Carmen","C. los Infantes, 10",["restaurant"],4.6,1603,"ChIJYcNPV5glRgwRFJPAQIN5vI0",[28.921978,-13.673279],
  tr("Pedid mesa en la terraza con vistas al puerto y preguntad por el pescado del día o la paella.","Ask for a table overlooking the harbour and check the catch of the day or the paella.","Fragt nach einem Terrassenplatz mit Hafenblick und nach dem Tagesfang oder der Paella.","Demandez une table sur le port, la pêche du jour ou la paella.","Chiedete un tavolo vista porto, il pescato del giorno o la paella."), "fish", "€€", ["terrace", "sea"]),
 venue("La Terracita de Flores","Puerto del Carmen","Av. de las Playas, S/N",["bar", "restaurant"],4.8,421,"ChIJ_5gdb9IlRgwRhAciOIGVYj8",[28.920757,-13.647753],
  tr("Tapas en la avenida. Combinad el ceviche o el pulpo con una copa de vino.","Tapas on the promenade. Pair the ceviche or octopus with a glass of wine.","Tapas an der Promenade. Zum Ceviche oder Oktopus passt ein Glas Wein.","Sur la promenade, ceviche ou poulpe avec un verre de vin.","Sul lungomare, ceviche o polpo con un calice di vino."), "tapas", "€20–30", ["terrace"]),
 venue("Devon Restaurant and Bar","Puerto del Carmen","Av. de las Playas, 70",["cafe", "restaurant"],4.7,933,"ChIJVY6TIw0mRgwRqjI9wu0EAPc",[28.927816,-13.62724],
  tr("Cocina británica junto al paseo. Preguntad por los scones con té.","British cooking by the promenade. Ask about tea and scones.","Britische Küche an der Promenade. Fragt nach Tee und Scones.","Cuisine britannique sur la promenade. Demandez le thé et les scones.","Cucina britannica sul lungomare. Chiedete tè e scones."), "british", "€10–20", ["terrace"]),
 venue("Vive Libre","Puerto del Carmen","CC Costa Luz, Av. de las Playas, 69, Local 50",["restaurant"],4.9,154,"ChIJxRTpMk8lRgwRGn4bWwvBgFE",[28.922365,-13.641292],
  tr("Tapas y tarta de queso con opciones sin gluten. Si sois celíacos, consultad el riesgo de contaminación cruzada.","Tapas and cheesecake with gluten-free options. If you have coeliac disease, ask about cross-contact.","Tapas und Käsekuchen mit glutenfreien Optionen. Bei Zöliakie nach Kreuzkontamination fragen.","Tapas et cheesecake avec options sans gluten. En cas de maladie cœliaque, vérifiez les risques de contamination croisée.","Tapas e cheesecake con opzioni senza glutine. In caso di celiachia verificate il rischio di contaminazione crociata."), "tapas", "€10–20", ["terrace"]),
 venue("Taberna de Nino","Puerto del Carmen","C. Timanfaya, 2, local 10",["bar", "restaurant"],4.5,2246,"ChIJQ-NAzZklRgwRXcYWah0IDxc",[28.920908,-13.666681],
  tr("Para tapear en grupo, empezad con croquetas y compartid un tartar de atún.","For a group tapas dinner, start with croquettes and share a tuna tartare.","Zum Tapas-Abend in der Gruppe passen Kroketten und Thunfischtatar zum Teilen.","En groupe, partagez des croquettes et un tartare de thon.","In gruppo dividete crocchette e tartare di tonno."), "tapas", "€20–30", ["terrace"]),
 venue("Tulum Beach Club","Puerto del Carmen","Av. de las Playas, 99",["bar"],4.9,221,"ChIJEx61rsAnRgwRgx9KnEHIQmM",[28.929752,-13.630331],
  tr("Sabores mexicanos en la avenida. Guacamole para el centro y un mojito.","Mexican flavours on the promenade. Share guacamole over a mojito.","Mexikanische Küche an der Promenade. Teilt euch Guacamole zu einem Mojito.","Saveurs mexicaines sur la promenade, guacamole et mojito.","Sapori messicani sul lungomare, guacamole e mojito."), "mex", "€20–30", ["terrace"]),
 venue("Esquina Teguise","Teguise","C. León y Castillo, 10",["cafe", "bar"],4.7,709,"ChIJPxbb8TUhRgwRZaXbuYxTCpc",[29.058435,-13.560322],
  tr("Brunch después de pasear por la villa. Probad los batidos de fruta y consultad las opciones veganas.","After a walk through town, stop for brunch, fruit smoothies and vegan options.","Nach dem Stadtbummel gibt es hier Brunch, Fruchtsmoothies und vegane Optionen.","Après la balade, brunch et smoothies de fruits. Options véganes.","Dopo la passeggiata, brunch e frullati di frutta. Opzioni vegane."), "cafe", "€10–20", ["breakfast", "terrace"]),
 // Additional coastal records from the same repository, data/lanzarote-restaurants-final.json
 venue("Bar Cafetería El Pisquito", "Arrieta", "C. la Noria, 6", ["bar", "cafe", "restaurant"], 4.8, 2811, "ChIJYxS4s42hSAwRzkNH6em8NwI", [29.1324058, -13.4600797],
  tr("Preguntad por las raciones de pescado para compartir.", "Ask about fish dishes to share.", "Fragt nach Fischgerichten zum Teilen.","Demandez les plats de poisson à partager.","Chiedete i piatti di pesce da condividere."), "fish", "€20–30", ["terrace"]),
 venue("Restaurante Amanecer", "Arrieta", "C. la Garita, 46", ["restaurant"], 4.6, 6049, "ChIJl4kqp42hSAwR02I8K7OG0Gg", [29.1314243, -13.4609659],
  tr("Después de La Garita, preguntad por el pescado del día y el precio por kilo.", "After La Garita, ask about the catch of the day and the price per kilo.", "Nach La Garita nach Tagesfang und Kilopreis fragen.","Après La Garita, demandez la pêche du jour et le prix au kilo.","Dopo La Garita chiedete il pescato del giorno e il prezzo al chilo."), "fish", "€20–30", ["terrace"]),
 venue("Restaurante La Maresía", "Órzola", "C. la Quemadita, 18", ["restaurant"], 4.6, 1935, "ChIJCZ6Ev5-mSAwR7H3-CmY31Yk", [29.2225825, -13.4527179],
  tr("Si volvéis de La Graciosa, confirmad antes la hora de cierre de la cocina.", "Returning from La Graciosa? Check when the kitchen closes.", "Bei der Rückkehr von La Graciosa vorher die Küchenzeiten prüfen.","Au retour de La Graciosa, vérifiez l’heure de fermeture de la cuisine.","Di ritorno da La Graciosa verificate quando chiude la cucina."), "fish", "€20–30", ["terrace"]),
 venue("La Puerta Verde","Haría","Calle Fajardo",["restaurant"],null,null,"haria-puerta-verde",null,
  tr("Una parada en el casco de Haría tras visitar la Casa Museo César Manrique. Consultad la carta del día.","Stop in Haría village after the César Manrique House Museum. Check the daily menu.","Nach dem César-Manrique-Hausmuseum im Ortskern von Haría die Tageskarte ansehen.","À Haría après la maison-musée César Manrique, consultez le menu du jour.","Ad Haría dopo la casa museo César Manrique, consultate il menù del giorno."),"med","",[]),
 venue("Tacande","Haría","Plaza León y Castillo",["restaurant"],null,null,"haria-tacande",null,
  tr("Para comer en la plaza después del mercadillo del sábado, consultad disponibilidad antes de ir.","For lunch on the square after Saturday’s market, check availability ahead.","Für ein Mittagessen am Platz nach dem Samstagsmarkt vorher anfragen.","Pour déjeuner sur la place après le marché du samedi, réservez à l’avance.","Per pranzare in piazza dopo il mercato del sabato verificate la disponibilità."),"creative","",[]),
 venue("La Casa de la Playa","Arrieta","C. el Lajero, 1C",["restaurant"],4.5,6223,"ChIJ0dHNMu2hSAwRqzWFHgM8Kjw",[29.128157,-13.464757],
  tr("Junto a la playa de La Garita, preguntad por la pesca del día con papas y mojo.","By La Garita beach, ask for the catch of the day with potatoes and mojo sauce.","Am Strand La Garita schmeckt der Tagesfang mit Kartoffeln und Mojo.","Près de La Garita, poisson du jour et pommes de terre au mojo.","Vicino a La Garita, pesce del giorno e patate con mojo."), "fish local", "€20–30", ["breakfast", "terrace", "sea"]),
 venue("El Guachinche de Luis","Costa Teguise","Av. Islas Canarias, 19, CC Las Maretas, local 23",["restaurant", "bar"],4.8,1236,"ChIJb_RCJy6cSAwR4_t3FZjp94s",[29.000037,-13.489859],
  tr("Cocina canaria en Las Maretas. Compartid unas tapas y papas arrugadas con mojo.","Canarian cooking in Las Maretas. Share tapas and wrinkled potatoes with mojo.","Kanarische Küche in Las Maretas. Teilt euch Tapas und Runzelkartoffeln mit Mojo.","À Las Maretas, tapas et pommes de terre canariennes au mojo.","A Las Maretas, tapas e patate canarie con mojo."), "local tapas", "€10–20", ["breakfast", "terrace"]),
 venue("La Tapita","Playa Blanca","C. el Correíllo, 14",["cafe", "bar"],4.5,624,"ChIJySR5NUg3RgwRy-V-t2zMbWQ",[28.863676,-13.830587],
  tr("Una pausa para el café en el centro de Playa Blanca. Si os quedáis a tapear, probad las croquetas.","A coffee stop in central Playa Blanca. Try the croquettes if you stay for tapas.","Kaffeepause im Zentrum von Playa Blanca. Wer für Tapas bleibt, kann die Kroketten probieren.","Pause café au centre de Playa Blanca. Essayez les croquettes.","Pausa caffè nel centro di Playa Blanca. Provate le crocchette."), "tapas", "€10–20", ["terrace"]),
 venue("La Ermita Tapas Bar","Tías","Av. Central, 63",["bar"],4.6,1855,"ChIJdzh8ADQkRgwRomCOrWmO0hU",[28.954522,-13.653709],
  tr("Al subir a Tías, pedid varios platos para compartir. Preguntad por los hojaldres y los higos.","Head up to Tías for plates to share. Ask about the puff pastries and figs.","In Tías gibt es kleine Gerichte zum Teilen. Fragt nach Blätterteiggebäck und Feigen.","À Tías, partagez les plats et demandez les feuilletés et les figues.","A Tías dividete i piatti e chiedete le sfoglie e i fichi."), "tapas", "€10–20", []),
 venue("Majo Picón","Tinajo","C. Miguel Lantigua, 18",["restaurant"],4.8,956,"ChIJlVw9RLwjRgwRTv_tIwjIXZI",[29.065225,-13.678371],
  tr("Tras recorrer el oeste, compartid unas berenjenas, croquetas y pan bao.","After touring the west, share aubergines, croquettes and bao buns.","Nach der Westtour könnt ihr Auberginen, Kroketten und Bao-Brötchen teilen.","Après la côte ouest, aubergines, croquettes et pains bao à partager.","Dopo la costa ovest, melanzane, crocchette e panini bao da dividere."), "tapas", "€20–30", []),
 venue("La Cascada Puerto","Puerto del Carmen","C. Roque Nublo",["restaurant"],4.5,5038,"ChIJGcsAhpclRgwR7eFQA5mxy7k",[28.921291,-13.670494],
  tr("Carne a la brasa en el casco antiguo. Preguntad por los cortes para compartir y el precio al peso.","Grilled meats in the old town. Ask which cuts are good for sharing and check the price by weight.","Gegrilltes Fleisch in der Altstadt. Fragt nach Stücken zum Teilen und dem Preis pro Kilo.","Grillades dans la vieille ville. Vérifiez les morceaux à partager et le prix au poids.","Grigliata nel centro storico. Verificate tagli da condividere e prezzo al peso."), "grill", "€€", ["terrace"]),
 venue("Delhi Delicious","Puerto del Carmen","Av. de las Playas, 11",["restaurant"],4.8,355,"ChIJx_QlsOIlRgwR7V8Nl6Ep4hk",[28.92098,-13.663061],
  tr("Para una cena india, compartid un pollo tikka masala y un curry de cordero. Consultad el picante.","Share chicken tikka masala and a lamb curry. Ask how spicy each dish is.","Teilt euch Chicken Tikka Masala und ein Lammcurry. Fragt nach dem Schärfegrad.","Poulet tikka masala et curry d’agneau. Demandez le niveau de piment.","Pollo tikka masala e curry d’agnello. Chiedete quanto sono piccanti."), "indian", "€20–30", ["terrace"]),
 venue("Vino + Lanzarote Bar","Puerto del Carmen","C.C. Playa Blanca, C. Timanfaya, s/n",["bar"],4.5,1278,"ChIJW_VelZYlRgwRrSA5cWiC8cs",[28.920708,-13.666642],
  tr("Probad un vino de Lanzarote por copas con tapas de pulpo.","Try a glass of Lanzarote wine with octopus tapas.","Probiert ein Glas Wein aus Lanzarote zu Oktopus-Tapas.","Un verre de vin de Lanzarote et des tapas de poulpe.","Un calice di vino di Lanzarote e tapas di polpo."), "tapas", "€20–30", ["terrace"]),
 venue("Asian Home","Puerto del Carmen","Av. de las Playas, 99, local 15",["restaurant"],4.8,1195,"ChIJfdo8R-InRgwRXCmnqH443u8",[28.929579,-13.629839],
  tr("Para variar en Los Pocillos, combinad sushi y platos calientes de cocina china.","Mix sushi and hot Chinese dishes in Los Pocillos.","Kombiniert in Los Pocillos Sushi mit warmen chinesischen Gerichten.","Sushis et plats chauds chinois à Los Pocillos.","Sushi e piatti caldi cinesi a Los Pocillos."), "asian", "€20–30", ["terrace"]),
 venue("El Patio Crèperie","Teguise","C. Duende, s/n",["cafe", "bar"],4.7,1165,"ChIJaQri02UgRgwRQqeUVXWVipw",[29.058803,-13.56067],
  tr("Un crêpe para merendar en la villa o una ronda de tapas y mojitos más tarde.","Have an afternoon crêpe in town or come later for tapas and mojitos.","Ein Crêpe am Nachmittag in der Altstadt oder später Tapas und Mojitos.","Crêpe au goûter ou tapas et mojitos en soirée.","Crêpe a merenda o tapas e mojito la sera."), "cafe", "", ["terrace"]),
 venue("Lilium","Arrecife","Marina Lanzarote, Av. Olof Palme, s/n",["restaurant"],4.6,964,"ChIJhwtqJnYnRgwRcJYB2qoNhFo",[28.962438,-13.538951],
  tr("En la marina de Arrecife, reservad con tiempo para el menú degustación y preguntad por el maridaje.","Book ahead for a tasting menu at Arrecife marina and ask about wine pairings.","Reserviert für das Degustationsmenü am Jachthafen von Arrecife und fragt nach der Weinbegleitung.","Réservez un menu dégustation au port d’Arrecife et demandez les accords mets-vins.","Prenotate un menù degustazione al porto di Arrecife e chiedete gli abbinamenti con i vini."), "creative", "€€€", ["terrace"]),
 venue("Los Amigos Café Bar","Costa Teguise","Playa Bastián, Av. del Mar, 28",["cafe", "bar"],4.6,577,"ChIJlwLDqzScSAwRjEkNvZ_HCoY",[28.993095,-13.497247],
  tr("Tras un baño en Playa Bastián, parad a tomar un café o a compartir unas tapas.","After a swim at Playa Bastián, stop for coffee or a few tapas to share.","Nach dem Baden an der Playa Bastián gibt es hier Kaffee oder Tapas zum Teilen.","Après la baignade à Playa Bastián, café ou tapas à partager.","Dopo un bagno a Playa Bastián, caffè o tapas da dividere."), "tapas", "€10–20", ["terrace"]),
 venue("Casual.Seafood","Playa Blanca","C. Irlanda, 7, Local 19",["restaurant"],4.9,468,"ChIJy56Pi6E3RgwR__fs2bQgVGA",[28.863735,-13.870633],
  tr("Cocina portuguesa en el oeste de Playa Blanca. Preguntad por la cataplana de marisco para compartir.","Portuguese cooking in western Playa Blanca. Ask about sharing a seafood cataplana.","Portugiesische Küche im Westen von Playa Blanca. Fragt nach einer Meeresfrüchte-Cataplana zum Teilen.","Cuisine portugaise à l’ouest de Playa Blanca. Demandez la cataplana de fruits de mer.","Cucina portoghese nella zona ovest di Playa Blanca. Chiedete la cataplana di frutti di mare."), "fish portuguese", "€30–40", ["terrace"]),
 venue("Mirador de Los Valles","Los Valles","C. Celemín, 21",["restaurant"],4.8,1730,"ChIJH84Pwo6fSAwRhCgO8SkCybU",[29.094805,-13.512709],
  tr("En la carretera hacia Haría, parad para probar queso de cabra y tarta de calabaza.","On the way to Haría, stop for goat’s cheese and pumpkin pie.","Haltet auf dem Weg nach Haría für Ziegenkäse und Kürbiskuchen an.","Sur la route de Haría, fromage de chèvre et tarte au potiron.","Sulla strada per Haría, formaggio di capra e torta di zucca."), "local", "€20–30", ["terrace"]),
 venue("La Casona de Yaiza","Yaiza","C. Valle de Fenauso, 11",["restaurant"],4.7,730,"ChIJif3mUHI7RgwRWKq0wD-ML6k",[28.948763,-13.762329],
  tr("Tras la visita a Timanfaya, preguntad por el gazpacho y los tacos.","After visiting Timanfaya, ask about the gazpacho and tacos.","Fragt nach dem Besuch von Timanfaya nach Gazpacho und Tacos.","Après Timanfaya, demandez le gaspacho et les tacos.","Dopo Timanfaya chiedete gazpacho e tacos."), "world", "€30–40", ["terrace"]),
 venue("La Cabaña","Mácher","Carretera Tías, 84",["restaurant"],4.8,455,"ChIJTVJrxfskRgwRUfCZA1bNzc0",[28.948236,-13.687398],
  tr("Una cena en Mácher de camino a La Geria. Consultad la parrilla y dejad sitio para el postre.","Dinner in Mácher on the road to La Geria. Check the grill menu and save room for dessert.","Abendessen in Mácher auf dem Weg nach La Geria. Schaut auf die Grillkarte und lasst Platz für Nachtisch.","Dîner à Mácher vers La Geria. Grillades et dessert.","Cena a Mácher verso La Geria. Grigliata e dolce."), "grill", "€€", ["terrace"]),
 venue("Strava Vermutería","Arrecife","C. Ginés de Castro y Álvarez, 9, B",["bar"],4.6,1189,"ChIJMSzs3IEnRgwRoelaOysatTg",[28.959277,-13.547698],
  tr("Un vermú en la capital con croquetas para compartir. Preguntad también por el atún.","Try a vermouth in the capital with croquettes to share. Ask about the tuna too.","Ein Wermut in der Inselhauptstadt mit Kroketten zum Teilen. Fragt auch nach dem Thunfisch.","Dans la capitale, vermouth et croquettes. Demandez aussi le thon.","Nella capitale, vermut e crocchette. Chiedete anche il tonno."), "tapas", "€20–30", ["terrace"]),
 venue("El Laurel", "Puerto del Carmen", "C. Bajamar, 17", ["bar", "restaurant"], 4.6, 324, "ChIJCYtBc3glRgwRRayWMY9GDu0", [28.921088, -13.67025],
  tr("Compartid albóndigas y berenjenas en el casco antiguo.","Share meatballs and aubergines in the old town.","Teilt euch Fleischbällchen und Auberginen in der Altstadt.","Boulettes et aubergines à partager dans la vieille ville.","Polpette e melanzane da condividere nel centro storico."), "tapas", "€10–20", []),
 venue("Lost World Restaurant", "Puerto del Carmen", "CC Biosfera, Av. Juan Carlos I, 15, planta 5", ["cafe", "restaurant"], 4.8, 605, "ChIJq1l2OCUlRgwR98CPUA_w7jw", [28.923437, -13.668611],
  tr("Desayuno en la azotea del Biosfera entre dinosaurios, un plan para familias.","A family breakfast among dinosaurs on the Biosfera rooftop.","Familienfrühstück zwischen Dinosauriern auf dem Dach des Biosfera.","Petit déjeuner en famille parmi les dinosaures sur le toit du Biosfera.","Colazione in famiglia tra i dinosauri sul tetto del Biosfera."), "world", "€10–20", ["breakfast", "terrace"]),
 venue("El Cangrejo Rojo", "Puerto del Carmen", "C. Roque Nublo, 11", ["restaurant"], 4.6, 2588, "ChIJReJ715klRgwRcGbrJhnXHYw", [28.921, -13.671214],
  tr("Preguntad por las zamburiñas y el arroz negro para compartir.","Ask about scallops and black rice to share.","Fragt nach Kammmuscheln und schwarzem Reis zum Teilen.","Demandez les noix de Saint-Jacques et le riz noir à partager.","Chiedete capesante e riso nero da dividere."), "fish", "€€", ["terrace"]),
 venue("Tamasha Puerto del Carmen", "Puerto del Carmen", "Av. de las Playas, 76", ["restaurant"], 4.6, 624, "ChIJh5dMuLUlRgwRbWWScOTddcg", [28.919741, -13.645474],
  tr("Después del paseo, combinad papadums y curry a vuestro gusto.","After the walk, pair poppadoms with a curry of your choice.","Nach dem Spaziergang Papadams und ein Curry nach Wahl probieren.","Après la marche, papadums et curry au choix.","Dopo la passeggiata, papadum e curry a scelta."), "indian", "€20–30", ["terrace"]),
 venue("FUFU", "Puerto del Carmen", "Av. de las Playas", ["restaurant"], 4.9, 644, "ChIJs3s1c0knRgwRxcqmgyw8tew", [28.92957, -13.629968],
  tr("En Los Pocillos, preguntad por el pato y los platos para compartir.","In Los Pocillos, ask about duck and sharing dishes.","In Los Pocillos nach Ente und Gerichten zum Teilen fragen.","À Los Pocillos, demandez le canard et les plats à partager.","A Los Pocillos chiedete l’anatra e i piatti da condividere."), "asian", "€10–20", ["terrace"]),
 venue("Lomo Alto", "Puerto del Carmen", "C. Hierro, 2", ["restaurant"], 4.7, 1265, "ChIJ1Wx5ZpclRgwRs03Hyfnke24", [28.920478, -13.670418],
  tr("Pedid una mesa en el casco antiguo y consultad los cortes de carne.","Book in the old town and ask about the cuts of meat.","In der Altstadt reservieren und nach Fleischzuschnitten fragen.","Réservez dans la vieille ville et demandez les morceaux de viande disponibles.","Prenotate nel centro storico e chiedete i tagli di carne disponibili."), "grill", "€20–30", ["terrace"]),
 venue("Atlantico Lounge", "Puerto del Carmen", "Av. de las Playas, 36", ["bar", "restaurant"], 4.6, 769, "ChIJ1aoNf8YlRgwR07sLN5rBDLw", [28.92033, -13.647877],
  tr("Un cóctel en la terraza al atardecer. Pedid mesa con vistas.","Try a sunset cocktail on the terrace. Request a table with a view.","Cocktails bei Sonnenuntergang auf der Terrasse. Nach einem Tisch mit Aussicht fragen.","Cocktail au coucher du soleil en terrasse. Demandez une table avec vue.","Cocktail al tramonto in terrazza. Chiedete un tavolo con vista."), "med", "€€€", ["terrace", "sea"]),
 venue("La Toscana", "Costa Teguise", "Avenida Jablillo Centro comercial Teguise Playa", ["cafe", "restaurant"], 4.7, 642, "ChIJFY8JLjGcSAwRRznYnvvk2Vo", [28.99482, -13.48926],
  tr("Una parada para desayunar cerca del Jablillo o compartir una pizza al mediodía.","Breakfast near El Jablillo or pizza to share at lunchtime.","Frühstück nahe El Jablillo oder mittags eine Pizza teilen.","Petit déjeuner près d’El Jablillo ou pizza à partager à midi.","Colazione vicino a El Jablillo o pizza da dividere a pranzo."), "italian", "€10–20", ["breakfast", "terrace"]),
 venue("La Bohemia", "Costa Teguise", "Av. de las Islas Canarias, 11", ["restaurant"], 4.5, 2992, "ChIJWcHpGC6cSAwRE_yy9CzymFU", [29.000469, -13.490279],
  tr("Tras recorrer el paseo, preguntad por el solomillo a la brasa.","After a seafront stroll, ask about grilled fillet steak.","Nach dem Strandspaziergang nach gegrilltem Filetsteak fragen.","Après le front de mer, demandez le filet grillé.","Dopo il lungomare chiedete il filetto alla griglia."), "grill", "€20–30", ["terrace"]),
 venue("Divine India", "Costa Teguise", "Av. del Mar, 28, local 5", ["restaurant"], 4.8, 604, "ChIJuS-FuzWdSAwRpjgL58raWoo", [28.994152, -13.498892],
  tr("Probad las pakoras de cebolla y el pollo a la mantequilla cerca de Playa Bastián.","Try onion bhajis and butter chicken near Playa Bastián.","Nahe Playa Bastián Zwiebel-Bhajis und Butter Chicken probieren.","Bhajis aux oignons et poulet au beurre près de Playa Bastián.","Bhaji di cipolle e pollo al burro vicino a Playa Bastián."), "indian", "€20–30", ["terrace"]),
 venue("Dolmen Restaurant", "Costa Teguise", "C. de las Tabaibas, 1", ["restaurant"], 4.8, 385, "ChIJL9kzfDOcSAwRz4lIo2QduCk", [28.994046, -13.495083],
  tr("Explorad los sabores de Cerdeña y preguntad por las opciones veganas.","Explore Sardinian flavours and ask about vegan options.","Sardische Küche entdecken und nach veganen Gerichten fragen.","Saveurs sardes. Demandez les options véganes.","Sapori sardi. Chiedete le opzioni vegane."), "italian", "€30–40", ["terrace"]),
 venue("Montmartre Bistro", "Costa Teguise", "Av. de las Palmeras", ["restaurant"], 4.8, 169, "ChIJ19is3qSdSAwRH8zrG2iOh7c", [28.995203, -13.50067],
  tr("Para una cena francesa, consultad si hay sopa de cebolla y solomillo Wellington.","Ask about onion soup and beef Wellington for a French dinner.","Für ein französisches Abendessen nach Zwiebelsuppe und Beef Wellington fragen.","Dîner français avec soupe à l’oignon et bœuf Wellington.","Cena francese con zuppa di cipolle e filetto alla Wellington."), "french", "€20–30", []),
 venue("Faro 35", "Playa Blanca", "C. Irlanda, 7", ["bar", "restaurant"], 4.6, 348, "ChIJz5_HFig3RgwRZ4BglAEA2_Y", [28.863498, -13.869868],
  tr("Al oeste de Playa Blanca, compartid calamares y croquetas.","Share squid and croquettes in western Playa Blanca.","Im Westen von Playa Blanca Tintenfisch und Kroketten teilen.","Calamars et croquettes à l’ouest de Playa Blanca.","Calamari e crocchette nella zona ovest di Playa Blanca."), "tapas", "€20–30", ["terrace"]),
 venue("La Chalanita", "Playa Blanca", "Av. Marítima, 73", ["restaurant"], 4.5, 1068, "ChIJ8XoMKkg3RgwRMbH3LtEK8ag", [28.862263, -13.830664],
  tr("Preguntad por la lubina y dejad hueco para las crêpes Suzette.","Ask about sea bass and leave room for crêpes Suzette.","Nach Wolfsbarsch fragen und Platz für Crêpes Suzette lassen.","Demandez le bar et gardez de la place pour les crêpes Suzette.","Chiedete la spigola e lasciate spazio per le crêpes Suzette."), "fish", "€€", ["terrace", "sea"]),
 venue("La Cocina de Colacho", "Playa Blanca", "C. Velázquez, 15", ["restaurant"], 4.8, 486, "ChIJzwsAT8gwRgwRd69aYYo_3G4", [28.862055, -13.812408],
  tr("Reservad para una cena de degustación y confirmad el precio del menú.","Book a tasting dinner and confirm the menu price.","Für ein Degustationsmenü reservieren und den Preis erfragen.","Réservez le menu dégustation et confirmez son prix.","Prenotate il menù degustazione e confermate il prezzo."), "creative", "€100+", []),
 venue("Citurna Casual Food", "Playa Blanca", "C. el Moral, 1", ["restaurant"], 4.8, 1554, "ChIJwdpn8rM3RgwR1oc9ti-h_hE", [28.863325, -13.801061],
  tr("Compartid platos de fusión, como el pollo al estilo coreano.","Share fusion dishes such as Korean-style chicken.","Fusion-Gerichte wie Hähnchen auf koreanische Art teilen.","Partagez des plats fusion comme le poulet à la coréenne.","Dividete piatti fusion come il pollo alla coreana."), "world", "€€", ["terrace"]),
 venue("Bar Andalucía 1960", "Arrecife", "C. Inspector Luis Martín, 5", ["bar", "restaurant"], 4.6, 941, "ChIJueOMwoEnRgwR88o0z4qMKRY", [28.95896, -13.547947],
  tr("Una ronda de tapas en el centro. Preguntad por las croquetas caseras.","A tapas stop in town. Ask about homemade croquettes.","Tapas in der Innenstadt. Nach hausgemachten Kroketten fragen.","Pause tapas en ville. Demandez les croquettes maison.","Pausa tapas in città. Chiedete le crocchette della casa."), "tapas", "€10–20", ["terrace"]),
 venue("Carbón Carbón", "Arrecife", "Marina Lanzarote, Av. Olof Palme, Sn, Local B33", ["restaurant"], 4.5, 286, "ChIJbwUyBM6dSAwRhkwl4HgqMak", [28.962149, -13.539152],
  tr("Tras un paseo por la marina, consultad los cortes a la brasa y los vinos.","After a marina stroll, ask about grilled cuts and wine.","Nach dem Hafenbummel nach Grillfleisch und Wein fragen.","Après le port, demandez les grillades et les vins.","Dopo il porto chiedete le grigliate e i vini."), "grill", "", ["terrace"]),
 venue("Bodega Santa Bárbara", "Teguise", "C. la Cruz, 5", ["bar", "restaurant"], 4.5, 730, "ChIJsfI-8WUgRgwRJ15mgsLJrDs", [29.060029, -13.560114],
  tr("Durante la visita a la villa, compartid hummus, pan de pita y albóndigas.","Share hummus, pita and meatballs during a visit to town.","Beim Stadtbummel Hummus, Pita und Fleischbällchen teilen.","Houmous, pita et boulettes à partager en ville.","Hummus, pita e polpette da condividere in città."), "tapas", "€20–30", ["terrace"]),
 venue("Finca de la Florida", "San Bartolomé", "C. El Parral, 1", ["cafe", "restaurant"], 4.6, 116, "ChIJDZJ1PSshRgwRkoV4hIflGW8", [29.008962, -13.6312],
  tr("Antes de salir hacia La Geria, consultad si el hotel admite desayunos de visitantes.","Before visiting La Geria, ask if non-guests can have breakfast at the hotel.","Vor dem Ausflug nach La Geria fragen, ob externe Gäste im Hotel frühstücken können.","Avant La Geria, vérifiez si le petit déjeuner de l’hôtel est ouvert aux visiteurs.","Prima di La Geria verificate se la colazione dell’hotel è aperta agli esterni."), "med", "€20–30", ["breakfast", "terrace"]),
]

for(const v of venues){
 registerFavorite('food-'+v.id,v.name,foodTitle,v.town+' · '+v.address,`<a href="${v.url}" target="_blank" rel="noopener">Google Maps ↗</a>`)
}
const diningTypes={
 all:[tr('Todos','All','Alle',"Tout","Tutto"),'mojo'],
 restaurant:[tr('Restaurantes','Restaurants','Restaurants',"Restaurants","Ristoranti"),'pescado'],
 cafe:[tr('Cafés y brunch','Cafés & brunch','Cafés & Brunch',"Cafés et brunch","Caffè e brunch"),'desayuno'],
 bar:[tr('Bares y tapas','Bars & tapas','Bars & Tapas',"Bars et tapas","Bar e tapas"),'vinos']
}
const cuisines={
 local:tr('Canaria','Canarian','Kanarisch',"Canarienne","Canaria"),tapas:'Tapas',fish:tr('Pescado y marisco','Fish & seafood','Fisch und Meeresfrüchte',"Poissons et fruits de mer","Pesce e frutti di mare"),
 med:tr('Mediterránea','Mediterranean','Mediterran',"Méditerranéenne","Mediterranea"),grill:tr('Brasas','Grill','Grill',"Grillades","Griglia"),
 cafe:tr('Café y repostería','Coffee & pastries','Kaffee und Gebäck',"Café et pâtisseries","Caffè e dolci"),creative:tr('De autor','Creative cuisine','Kreative Küche',"Cuisine créative","Cucina creativa"),
 indian:tr('India','Indian','Indisch',"Indienne","Indiana"),asian:tr('China y japonesa','Chinese & Japanese','Chinesisch und Japanisch',"Chinoise et japonaise","Cinese e giapponese"),
 italian:tr('Italiana','Italian','Italienisch',"Italienne","Italiana"),mex:tr('Mexicana','Mexican','Mexikanisch',"Mexicaine","Messicana"),
 portuguese:tr('Portuguesa','Portuguese','Portugiesisch',"Portugaise","Portoghese"),french:tr('Francesa','French','Französisch',"Française","Francese"),
 british:tr('Británica','British','Britisch',"Britannique","Britannica"),world:tr('Internacional','International','International',"Internationale","Internazionale")
}
const mealFeatures={
 breakfast:tr('Desayunos','Breakfast','Frühstück',"Petit déjeuner","Colazione"),
 terrace:tr('Terraza','Terrace','Terrasse',"Terrasse","Terrazza"),
 sea:tr('Vistas al mar','Sea views','Meerblick',"Vue sur mer","Vista mare")
}
const priceLevels={
 '€':tr('Económico','Budget','Günstig',"Économique","Economico"),
 '€€':tr('Moderado','Mid-range','Mittel',"Prix moyens","Fascia media"),
 '€€€':tr('Especial','Premium','Gehoben',"Haut de gamme","Fascia alta")
}
function priceLevel(price){
 if(!price||/^€+$/.test(price))return price
 const start=parseInt(price.slice(1),10)
 return start<20?'€':start<30?'€€':'€€€'
}
const resetFoodLabel=tr('Limpiar filtros','Clear filters','Filter löschen',"Effacer les filtres","Azzera filtri")
function mealTags(v){
 return [...v.cuisines.map(c=>cuisines[c]),...v.features.map(f=>mealFeatures[f])].join(' · ')
}
const homeTown='Puerto del Carmen'
const diningTowns=[...new Set(venues.map(v=>v.town))].sort((a,b)=>a.localeCompare(b,lang))
const diningScore=v=>v.score.toLocaleString(lang)
const diningReviews=v=>v.reviews.toLocaleString(lang)+' '+tr('reseñas','reviews','Rezensionen',"avis","recensioni")
$('food').insertAdjacentHTML('afterbegin',`
<b>${venues.length} ${tr('sitios','places','Lokale',"lieux","luoghi")} · ${diningTowns.length} ${tr('localidades','towns','Orte',"localités","località")}</b>
<h2>${foodTitle}</h2>
<p>${tr('Las valoraciones son orientativas. Consultad la nota actual y los horarios en Google Maps.','Ratings are a guide. Check Google Maps for current ratings and opening hours.','Die Bewertungen dienen zur Orientierung. Aktuelle Bewertungen und Öffnungszeiten findet ihr auf Google Maps.',"Notes indicatives. Vérifiez les notes et horaires actuels sur Google Maps.","Valutazioni indicative. Controllate voti e orari aggiornati su Google Maps.")}</p>
<div id="diningTypes">${Object.entries(diningTypes).map(([type,[label,slug]])=>
 `<button data-type="${type}"><img loading="lazy" src="fotos/${slug}.webp" alt="">${label}</button>`).join('')}</div>
<div class="diningTools">
 <select id="diningTown" aria-label="${tr('Localidad','Town','Ort',"Localité","Località")}">
 <option value="">${tr('Toda la isla','Whole island','Ganze Insel',"Toute l’île","Tutta l’isola")}</option>
 <option value="haria-all">${hariaLabel}</option>
 ${[homeTown,...diningTowns.filter(t=>t!==homeTown)].map(t=>`<option>${t}</option>`).join('')}
 </select>
 <select id="diningOrder" aria-label="${tr('Ordenar por','Sort by','Sortieren nach',"Trier par","Ordina per")}">
 <option value="guide">${tr('Selección de la guía','Guide picks','Empfehlungen',"Sélection du guide","Scelte della guida")}</option>
 <option value="score">${tr('Mejor valoración','Highest rated','Bestbewertet',"Mieux notés","Voto più alto")}</option>
 <option value="reviews">${tr('Más reseñas','Most reviews','Meiste Rezensionen',"Plus d’avis","Più recensioni")}</option>
 </select>
 <select id="diningPrice" aria-label="${tr('Presupuesto','Budget','Budget',"Économique","Economico")}">
 <option value="">${tr('Presupuesto','Budget','Budget',"Économique","Economico")}</option>
 ${Object.entries(priceLevels).map(([key,title])=>`<option value="${key}">${key} · ${title}</option>`).join('')}
 </select>
 <select id="diningCuisine" aria-label="${tr('Cocina','Cuisine','Küche',"Cuisine","Cucina")}">
 <option value="">${tr('Todas las cocinas','All cuisines','Alle Küchen',"Toutes les cuisines","Tutte le cucine")}</option>
 ${Object.entries(cuisines).sort((a,b)=>a[1].localeCompare(b[1],lang)).map(([key,title])=>`<option value="${key}">${title}</option>`).join('')}
 </select>
</div>
<div class="mealChoices">
 ${Object.entries(mealFeatures).map(([key,title])=>`<button data-feature="${key}" aria-pressed="false">${title}</button>`).join('')}
 <button id="clearFood">${resetFoodLabel}</button>
 <small id="diningCount" role="status"></small>
</div>
<small class="mealNote">${tr('Precios orientativos por persona. Confirma la carta y pide mesa con vistas al reservar.','Indicative prices per person. Check the menu and request a view when booking.','Richtpreise pro Person. Speisekarte prüfen und bei der Reservierung nach Aussicht fragen.',"Prix indicatifs par personne. Vérifiez le menu et demandez une table avec vue à la réservation.","Prezzi indicativi a persona. Controllate il menù e chiedete un tavolo con vista alla prenotazione.")}</small>
<div id="diningList"></div>
<button id="diningMore" class="outline" aria-controls="diningList"></button>
<small class="diningCredits">${tr('Fotos de cocina local','Local cuisine photos','Fotos der Inselküche',"Photos de cuisine locale","Foto della cucina locale")} · Turismo de Lanzarote ·
 ${Object.values(diningTypes).map(([label,slug])=>`<a href="${sources[slug]}" target="_blank" rel="noopener">${label}</a>`).join(' / ')}</small>`)

let diningType='all'
const diningLimit=6
function diningMatches(type,town){
 return venues.filter(v=>(type==='all'||v.types.includes(type))&&(town==='haria-all'?hariaTowns.includes(v.town):!town||town===v.town))
}
function renderDining(expanded=false){
 const town=$('diningTown').value
 const price=$('diningPrice').value
 const cuisine=$('diningCuisine').value
 const list=diningMatches(diningType,town).filter(v=>
  (!price||priceLevel(v.price)===price)&&(!cuisine||v.cuisines.includes(cuisine))&&
  [...chosenFeatures].every(f=>v.features.includes(f)))
 for(const button of featureButtons)button.setAttribute('aria-pressed',chosenFeatures.has(button.dataset.feature))
 if($('diningOrder').value==='score')list.sort((a,b)=>b.score-a.score||b.reviews-a.reviews)
 if($('diningOrder').value==='reviews')list.sort((a,b)=>b.reviews-a.reviews)
 for(const button of $('diningTypes').children){
  button.setAttribute('aria-pressed',button.dataset.type===diningType)
 }
 const shown=expanded?list:list.slice(0,diningLimit)
 $('diningCount').textContent=tr(`${shown.length} de ${list.length} locales`,`${shown.length} of ${list.length} places`,`${shown.length} von ${list.length} Lokalen`,`${shown.length} sur ${list.length} adresses`,`${shown.length} su ${list.length} locali`)
 $('diningList').innerHTML=shown.map(v=>`<article>
  ${extraHeart('food-'+v.id)}<b>${v.town}${v.price?' · '+v.price:''}</b><h3>${v.name}</h3>
  ${v.score?`<div class="rating"><em>★ ${diningScore(v)}</em> ${diningReviews(v)}</div>`:''}
  <div class="mealTags">${mealTags(v)}</div>
  <p>${v.tip}</p>
  <small>${icon('map-pin')}${v.address}</small>
  <a href="${v.url}" target="_blank" rel="noopener" aria-label="${v.name} · Google Maps">Google Maps ↗</a>
  ${shareWhatsApp(v.name,'food-'+v.id)}
 </article>`).join('')
 const more=$('diningMore')
 more.hidden=list.length<=diningLimit
 more.setAttribute('aria-expanded',expanded)
 more.textContent=expanded?tr('Ver menos','Show less','Weniger anzeigen',"Réduire","Mostra meno"):tr(`Ver los ${list.length} locales`,`Show all ${list.length} places`,`Alle ${list.length} Lokale anzeigen`,`Voir les ${list.length} adresses`,`Vedi tutti i ${list.length} locali`)
 if(!list.length){
  $('diningList').innerHTML=`<p>${tr('Ningún local coincide. Prueba otra combinación.','No matches. Try different filters.','Keine Treffer. Andere Filter ausprobieren.',"Aucun résultat. Changez les filtres.","Nessun risultato. Cambiate filtri.")}</p>`
 }
}
const featureButtons=document.querySelectorAll('#food [data-feature]')
const chosenFeatures=new Set()
function clearDining(){
 diningType='all'
 chosenFeatures.clear()
 for(const select of document.querySelectorAll('.diningTools select'))select.selectedIndex=0
}
$('clearFood').onclick=()=>{clearDining();renderDining()}
for(const button of featureButtons)button.onclick=()=>{
 const key=button.dataset.feature
 if(chosenFeatures.has(key))chosenFeatures.delete(key)
 else chosenFeatures.add(key)
 renderDining()
}
for(const button of $('diningTypes').children)button.onclick=()=>{
 diningType=button.dataset.type
 renderDining()
}
for(const select of document.querySelectorAll('.diningTools select'))select.onchange=()=>renderDining()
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
 const requested=[]
 if(/desayun|breakfast|fruhstuck/.test(q))requested.push('breakfast')
 if(/terraza|terrace|terrasse/.test(q))requested.push('terrace')
 if(/vistas? al mar|sea view|meerblick/.test(q))requested.push('sea')
 const named=venues.find(v=>q.includes(normalize(v.name)))
 let type='restaurant'
 if(/\b(cafes?|cafeterias?|brunch|desayun\w*|breakfast|coffee|kaffee|fruhstuck\w*)\b/.test(q))type='cafe'
 else if(/\b(bar|bares|bars|tapas?|tapear|copas|coctel\w*|cocktails?|drinks?|vermu)\b/.test(q))type='bar'
 else if(!named&&!/\b(restaurants?|restaurantes?|cenar|cena|dinner|abendessen|comer|comida|gastronomia|almorzar|almuerzo|eat|food|lunch|essen|mittagessen)\b/.test(q))return false
 // Match Costa Teguise before Teguise and avoid matching Tías inside other words.
 const town=[...diningTowns].sort((a,b)=>b.length-a.length).find(t=>new RegExp('\\b'+normalize(t)+'\\b').test(q))
 const area=named?.town||(town==='Haría'&&!/casco|pueblo|village|ortskern/.test(q)?'haria-all':town)||(/gacomar|nearby|near me|cerca|in der nahe|sin coche|on foot|a pie|zu fu[ßs]/.test(q)?homeTown:'')
 if(requested.includes('breakfast')&&!/cafeteria|coffee shop|cafe\b/.test(q))type='all'
 const options=diningMatches(type,area).filter(v=>requested.every(f=>v.features.includes(f)))
 const byRating=/mejor valorad|mejor puntuad|top rated|highest rated|bestbewertet/.test(q)
 if(byRating)options.sort((a,b)=>b.score-a.score||b.reviews-a.reviews)
 if(area==='haria-all'&&!byRating)options.sort((a,b)=>{
  const rank=v=>hariaTowns.indexOf(v.town)+hariaTowns.length*venues.filter(other=>other.town===v.town).indexOf(v)
  return rank(a)-rank(b)
 })
 const picks=named?[named]:options.slice(0,3)
 const heading=picks.length?(named?foodTitle:requested.length?requested.map(f=>mealFeatures[f]).join(' · '):diningTypes[type][0]):tr('Sin resultados en la guía','No matches in the guide','Keine Treffer im Reiseführer',"Aucun résultat dans le guide","Nessun risultato nella guida")
 message(heading+' · '+(area==='haria-all'?hariaLabel:area||'Lanzarote')+'\n'+(picks.some(v=>v.score)?tr('Valoraciones orientativas de Google Maps','Google Maps ratings for reference','Google-Maps-Bewertungen zur Orientierung',"Notes Google Maps indicatives","Valutazioni indicative di Google Maps")+'\n\n':'')+
  picks.map(v=>v.name+' · '+v.town+(v.score?' · ★ '+diningScore(v)+' · '+diningReviews(v):'')+'\n'+v.tip).join('\n\n'))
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
  clearDining()
  if(!named)for(const feature of requested)chosenFeatures.add(feature)
  diningType=named?'all':type
  $('diningTown').value=picks.length?area:''
  $('diningOrder').value=byRating?'score':'guide'
  renderDining()
  visitPage('gastronomia')
 }
 $('log').append(button)
 $('log').scrollTop=$('log').scrollHeight
 return true
}
