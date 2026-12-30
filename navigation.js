// GitHub Pages serves each directory directly. Keep the current document for
// internal navigation so chat, map state and unsaved form inputs survive.
const pageNames={
 apartamento:apartmentTitle,
 agenda:agendaTitle,
 'planes-para-ti':personalTitle,
 inicio:tr('Inicio','Home','Start',"Accueil","Inizio"),playas:labels.Playas,rutas:routesTitle,gastronomia:foodTitle,
 descubrir:tr('Explorar','Explore','Entdecken',"Explorer","Esplora"),experiencias:tr('Experiencias','Experiences','Erlebnisse',"Expériences","Esperienze"),
 atardeceres:sunsetTitle,mapa:tr('Mapa','Map','Karte',"Carte","Mappa"),estancia:tr('Mi estancia','My stay','Aufenthalt',"Mon séjour","Soggiorno"),
 favoritos:tr('Favoritos','Saved','Favoriten',"Favoris","Preferiti")
}
const pageSections={
 apartamento:["apartment"],
 agenda:["agenda"],
 'planes-para-ti':['personal'],
 inicio:['forecast','heroCover','shortcuts','bookHome','hoy','descubrir','instalar'],
 playas:['playas','places'],rutas:['plans'],gastronomia:['food'],descubrir:['shortcuts','descubrir','places'],
 experiencias:['experiencias'],atardeceres:['atardecer'],mapa:['mapa'],estancia:['guest','movilidad','practical'],favoritos:['places']
}
const legacyPages={
 top:'inicio',hoy:'inicio',descubrir:'descubrir',places:'descubrir',rincones:'descubrir',clicos:'descubrir',
 playas:'playas','catalogo-playas':'playas',plans:'rutas',cueva:'rutas',food:'gastronomia',
 mercados:'experiencias',excursiones:'experiencias',bodegas:'experiencias',experiencias:'experiencias',
 atardecer:'atardeceres',mapa:'mapa',servicios:'mapa',guest:'estancia',practical:'estancia',llegada:'estancia'
}
const pagePath=key=>key==='inicio'?'/':'/'+key+'/'
const dock=document.createElement('nav')
dock.id='mobileDock'
dock.setAttribute('aria-label',tr('Navegación principal','Main navigation','Hauptnavigation',"Navigation principale","Navigazione principale"))
dock.innerHTML=[['inicio','house'],['descubrir','compass'],['lua','sparkles'],['mapa','map'],['favoritos','heart']].map(([key,symbol])=>
 key==='lua'?`<button id="dockLua" aria-haspopup="dialog">${icon(symbol)}Lúa</button>`:
 `<a href="${pagePath(key)}">${icon(symbol)}${pageNames[key]}</a>`).join('')
document.body.append(dock)
$('dockLua').onclick=()=>ask()
const pageBar=document.createElement('div')
pageBar.id='pageBar'
pageBar.innerHTML=`<a href="/">${icon('arrow-left')}${pageNames.inicio}</a><h1></h1><button>${icon('sun')}${tr('Tiempo','Weather','Wetter',"Météo","Meteo")}</button>`
pageBar.querySelector('button').onclick=()=>showWeather()
document.querySelector('main').prepend(pageBar)
const homeTitle=tr('Guía de Lanzarote','Lanzarote travel guide','Lanzarote-Reiseführer','Guide de Lanzarote','Guida di Lanzarote')+' · Gacomar'
let currentPage
function visitPage(key,options={}){
 const hash=options.hash||''
 const path=pagePath(key)+(hash?'#'+hash:'')
 if(!options.restore&&path!==location.pathname+location.hash){
  history.pushState({filter:options.filter},'',path)
 }
 currentPage=key
 const slot=key==="apartamento"?$("aptBooking"):stayTarget
 if($("reserva").parentNode!==slot)slot.append($("reserva"))
 const sections=pageSections[key]
 for(const el of document.querySelectorAll('main > :not(dialog)')){
  el.hidden=el===pageBar?key==='inicio':!sections.includes(el.id)
 }
 document.body.dataset.page=key
 document.title=key==='inicio'?homeTitle:pageNames[key]+' · Gacomar Lanzarote'
 pageBar.querySelector('h1').textContent=pageNames[key]
 for(const a of document.querySelectorAll('header a,#mobileDock a')){
  const active=a.pathname===pagePath(key)
  if(active)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 $('explore').classList.toggle('active',key==='descubrir')
 onlySaved=key==='favoritos'
 category=key==='playas'?'Playas':options.filter||'Todo'
 expanded=false
 $('find').value=''
 render()
 if(key==='mapa'){
  atlas.invalidateSize()
  fitAtlas()
 }
 if(key==="agenda")renderAgenda()
 if(key==='planes-para-ti')showPersonal(hash)
 if(key==='experiencias')renderExperiences(Object.hasOwn(experienceLabels,hash)?hash:'mercados')
 if(key==="gastronomia"&&hash==="haria"){clearDining();$("diningTown").value="haria-all";renderDining(true)}
 if(hash==='playas')loadCoast()
 if(hash==='servicios')showServices()
 else if(hash==='llegada')$('llegada').scrollIntoView()
 else if(hash==="reserva"&&["apartamento","estancia"].includes(key))$("reserva").scrollIntoView()
 else if(key==="estancia"&&(hash==='movilidad'||mobilityTopics.some(t=>t[0]===hash)))$(hash).scrollIntoView()
 else if(hash==='catalogo-playas'||options.catalog)$('places').scrollIntoView()
 else if(hash==='hoy'||hash==='practical')$(hash).scrollIntoView()
 else window.scrollTo(0,0)
 if(!options.restore)(key==='inicio'?document.querySelector('.brand'):pageBar.querySelector('h1')).focus({preventScroll:true})
}
pageBar.querySelector('h1').tabIndex=-1
function restorePage(){
 const hash=location.hash.slice(1)
 const slug=location.pathname.split('/')[1]
 const key=Object.hasOwn(legacyPages,hash)?legacyPages[hash]:Object.hasOwn(pageNames,slug)?slug:'inicio'
 const filter=({rincones:'Especiales',cact:'CACT',naturaleza:'Naturaleza',puerto:'Puerto'})[hash]||history.state?.filter
 if($('detail').open&&hash!=='clicos')$('detail').close()
 visitPage(key,{restore:true,hash,filter,catalog:!!filter||hash==='places'})
 openSharedCard(hash)
}
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href]')
 if(!link||link.target||link.origin!==location.origin||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 const key=Object.keys(pageNames).find(k=>pagePath(k)===link.pathname)
 if(!key)return
 event.preventDefault()
 visitPage(key,{hash:link.hash.slice(1)})
})
window.addEventListener('popstate',restorePage)
restorePage()
const skipToContent=document.createElement('button')
skipToContent.className='skipContent'
skipToContent.textContent=tr('Saltar al contenido','Skip to content','Zum Inhalt','Aller au contenu','Vai al contenuto')
skipToContent.onclick=()=>$('content').focus()
document.body.prepend(skipToContent)
