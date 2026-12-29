;(()=>{
 const title=tr('Buscar en la guía','Search the guide','Reiseführer durchsuchen',"Rechercher dans le guide","Cerca nella guida")
 const trigger=document.createElement('button')
 trigger.id='guideSearch'
 trigger.setAttribute('aria-label',title)
 trigger.title=title
 trigger.setAttribute('aria-haspopup','dialog')
 trigger.innerHTML='<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>'
 $('saved').before(trigger)
 const panel=document.createElement('dialog')
 panel.id='searchPanel'
 panel.setAttribute('aria-labelledby','lookupTitle')
 panel.innerHTML=`<div><h2 id="lookupTitle">${title}</h2><button aria-label="${closeLabel}">×</button></div>
 <input autofocus type="search" autocomplete="off" aria-label="${title}" placeholder="${tr('Playa, restaurante, wifi…','Beach, restaurant, Wi-Fi…','Strand, Restaurant, WLAN…',"Plage, restaurant, Wi-Fi…","Spiaggia, ristorante, Wi-Fi…")}">
 <p role="status"></p><div id="lookupList"></div>`
 document.body.append(panel)
 const input=panel.querySelector('input'), list=$('lookupList')
 const clean=s=>normalize(s).replace(/wi-fi|wlan/g,'wifi').replace(/[^a-z0-9ß]+/g,' ').trim()
 const entries=[]
 function add(name,group,keywords,go){
  entries.push({name,group,go,key:clean(name),text:clean([name,group,...keywords].join(' '))})
 }
 function reveal(node){
  node.tabIndex=-1
  node.focus({preventScroll:true})
  node.scrollIntoView({block:'center'})
 }
 for(const [key,name] of Object.entries(pageNames))add(name,'Gacomar',key==="agenda"?["eventos concerts conciertos veranstaltungen espectáculos exposición"]:[],()=>visitPage(key))
 for(const e of [...performances,...weekly.filter(e=>e.kind!=="market")]){
  if(e.date&&e.date<localDay())continue
  add(e.name,agendaTitle,[e.place,agendaKinds[e.kind]],()=>{
   $("agendaFrom").value=e.date||localDay()
   $("agendaSpan").value=e.date?"1":"7"
   $("agendaKind").value=e.kind
   visitPage("agenda")
  })
 }
 add(weatherLabel,'Gacomar',['clima meteo forecast viento wind'],()=>$('forecast').click())
 add(apartmentTitle+" Gacomar",bookingTitle,["apartamento apartment"],()=>visitPage("apartamento"))
 add(bookingTitle,pageNames.estancia,[bookingCTA,"Gacomar email contacto reservar booking"],()=>visitPage("estancia",{hash:"reserva"}))
 add(mobilityTitle,pageNames.estancia,[],()=>visitPage("estancia",{hash:"movilidad"}))
 for(const [id,name,,tip] of mobilityTopics)add(name,mobilityTitle,[tip,({aparcar:"parking aparcamiento",alquilar:"rent a car Cabrera Medina Autos Guayre Autos Elizabeth",guaguas:"bus autobús IntercityBus"})[id]],()=>visitPage("estancia",{hash:id}))
 add(hariaLabel,foodTitle,["comer restaurantes Haría"],()=>visitPage("gastronomia",{hash:"haria"}))
 add(arrivalTitle,pageNames.estancia,['bus taxi guagua transfer'],()=>visitPage('estancia',{hash:'llegada'}))
 places.forEach(([name,type,zone,tip],i)=>add(name,labels[type]+' · '+labels[zone],[type,tip,isCentre(i)?'CACT':''],()=>openPlace(i)))
 tours.forEach(t=>add(t.title,routesTitle,[modes[t.mode],...getStops(t).map(i=>places[i]?.[0])],()=>openTour(t)))
 for(const [key,{name,group,area}] of extraCatalog){
  const [kind]=key.split('-')
  const v=venues.find(v=>'food-'+v.id===key)
  const tags=v?[...v.types.map(t=>diningTypes[t][0]),mealTags(v),v.tip]:[]
  add(name,v?v.town+' · '+group:group,[area,v&&hariaTowns.includes(v.town)?'Haría restaurantes comer':'',...tags,v?.types.includes('cafe')?'cafeterías':''],()=>{
   if(v){visitPage('gastronomia');clearDining();renderDining(true)}
   else if(kind==='plan')visitPage('planes-para-ti',{hash:key.slice(5)})
   else visitPage('experiencias',{hash:kind})
   reveal(document.querySelector('[data-extra="'+CSS.escape(key)+'"]').closest('article'))
  })
 }
 islandMarkets.forEach(([name,days,time,place],i)=>add(name,experienceLabels.mercados,[place,...days.map(d=>dayNames[d])],()=>{
  visitPage('experiencias',{hash:'mercados'})
  reveal($('experienceCards').children[i])
 }))
 atlasItems.filter(i=>i.type==='pharmacy').forEach(i=>add(i.name,serviceTitle,[i.address],()=>showServices('service-pharmacy')))
 services.forEach(([key,,name,alias])=>add(name,serviceTitle,[alias],()=>showServices('service-'+key)))
 guestInfo.forEach(([,name,body],i)=>add(name,pageNames.estancia,[body],()=>{
  visitPage('estancia')
  const item=$('guest').querySelectorAll('details')[i]
  item.open=true
  reveal(item.querySelector('summary'))
 }))
 practical.forEach(([,name,body],i)=>add(name,pageNames.estancia,[body],()=>{
  visitPage('estancia')
  reveal($('practical').querySelectorAll('article')[i])
 }))
 function renderSearch(){
  const q=clean(input.value), words=q.split(' ')
  const score=e=>e.key===q?0:e.key.startsWith(q)?1:e.key.includes(q)?2:3
  const hits=q?entries.filter(e=>words.every(w=>e.text.includes(w))).sort((a,b)=>score(a)-score(b)):
   entries.filter(e=>[weatherLabel,arrivalTitle,pageNames.playas,foodTitle,personalTitle,routesTitle].includes(e.name))
  panel.querySelector('p').textContent=!q?tr('Accesos rápidos','Quick links','Schnellzugriff',"Accès rapide","Accessi rapidi"):hits.length?
   tr('Resultados','Results','Treffer',"Résultats","Risultati")+' · '+hits.length:tr('Sin resultados. Prueba otro término.','No results. Try another word.','Keine Treffer. Versuche ein anderes Wort.',"Aucun résultat. Essayez un autre mot.","Nessun risultato. Provate un’altra parola.")
  list.replaceChildren(...hits.map(e=>{
   const b=document.createElement('button'), small=document.createElement('small')
   small.textContent=e.group
   b.append(e.name,small)
   b.onclick=()=>{panel.close();e.go()}
   return b
  }))
  list.scrollTop=0
 }
 trigger.onclick=()=>{input.value='';renderSearch();panel.showModal();input.focus()}
 panel.querySelector('button').onclick=()=>panel.close()
 input.oninput=renderSearch
 input.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Enter')list.firstElementChild?.click()
  if(e.key==='ArrowDown'){e.preventDefault();list.firstElementChild?.focus()}
 }
 list.onkeydown=e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault()
   const next=e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||input
   next?.focus()
  }
 }
})()
