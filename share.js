// Public catalogue keys only. Never include the visitor's URL, history or location.
function shareWhatsApp(name,key){
 const type=key.split('-')[0]
 const path=({place:'descubrir',food:'gastronomia',plan:'planes-para-ti',event:'agenda'})[type]||'experiencias'
 const url='https://gacomarlanzarote.com/'+path+'/#ficha='+encodeURIComponent(key)
 const label=tr('Compartir por WhatsApp','Share via WhatsApp','Über WhatsApp teilen',"Partager sur WhatsApp","Condividi su WhatsApp")
 const text=name+' · Gacomar Lanzarote\n'+url
 return `<a class="waShare" data-share="${encodeURIComponent(key)}" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener noreferrer" aria-label="${label} · ${name.replaceAll('"','&quot;')}"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M9 10.5 15 7M9 13.5 15 17"/></svg>${label}</a>`
}
function openSharedCard(hash){
 if(!hash.startsWith('ficha='))return
 let key
 try{key=decodeURIComponent(hash.slice(6))}catch{return}
 const type=key.split('-')[0],id=key.slice(type.length+1)
 let root
 if(type==='place'){
  const i=photos.indexOf(id)
  if(i>=0)openPlace(i)
  return
 }
 if(type==='event'){
  const e=[...weekly,...performances].find(item=>eventKey(item)===key)
  if(!e)return
  $('agendaFrom').value=e.date||localDay()
  $('agendaSpan').value=e.date?'1':'7'
  $('agendaKind').value=e.kind
  renderAgenda()
  root=agendaRoot
 }else if(type==='market'){
  renderExperiences('mercados')
  root=experiences
 }else if(extraCatalog.has(key)){
  if(type==='food'){
   clearDining()
   renderDining(true)
   root=$('diningList')
  }else if(type==='plan'){
   showPersonal(id)
   root=personalSection
  }else{
   renderExperiences(type)
   root=experiences
  }
 }
 const card=root?.querySelector('[data-share="'+CSS.escape(encodeURIComponent(key))+'"]')?.closest('article')
 if(!card)return
 card.classList.add('sharedCard')
 card.tabIndex=-1
 card.focus({preventScroll:true})
 card.scrollIntoView({block:'center',behavior:'instant'})
}
