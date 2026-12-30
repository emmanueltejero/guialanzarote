// Keep venue and operator keys separate from the numeric place IDs used by the route planner.
const extraKey='gacomarSavedExtras'
const extraSaved=new Set(guideStore.list(extraKey).filter(key=>typeof key==='string'))
const extraCatalog=new Map()
function registerFavorite(key,name,group,area,links){
 extraCatalog.set(key,{name,group,area,links})
}
function saveLabel(name){
 return tr('Guardar','Save','Speichern',"Enregistrer","Salva")+' · '+name
}
function extraHeart(key){
 const {name}=extraCatalog.get(key)
 return `<button class="extraHeart" data-extra="${key}" aria-label="${saveLabel(name)}" aria-pressed="${extraSaved.has(key)}" title="${name}">${icon('heart')}</button>`
}
function updateSavedCount(){
 const count=fav.size+extraSaved.size
 $('saved').setAttribute('aria-label',tr('Guardados','Saved places','Favoriten',"Lieux enregistrés","Luoghi salvati")+' ('+count+')')
 $('saved').dataset.count=count||''
}
function renderExtras(query){
 const shelf=$('savedExtras')
 shelf.replaceChildren()
 shelf.hidden=!onlySaved||category!=='Todo'
 if(shelf.hidden)return 0
 const matches=[...extraCatalog].filter(([key,v])=>extraSaved.has(key)&&normalize([v.name,v.group,v.area].join(' ')).includes(query))
 shelf.hidden=!matches.length
 for(const [key,{name,group,area,links}] of matches){
  const card=document.createElement('article')
  card.innerHTML=`${extraHeart(key)}<b>${group}</b><h3>${name}</h3><p>${area}</p><div>${links}${shareWhatsApp(name,key)}</div>`
  shelf.append(card)
 }
 return matches.length
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button[data-extra]')
 if(!button)return
 const key=button.dataset.extra
 if(!extraSaved.delete(key))extraSaved.add(key)
 guideStore.setItem(extraKey,JSON.stringify([...extraSaved]))
 for(const heart of document.querySelectorAll('button[data-extra]')){
  if(heart.dataset.extra===key)heart.setAttribute('aria-pressed',extraSaved.has(key))
 }
 if(onlySaved)render()
 else updateSavedCount()
})
