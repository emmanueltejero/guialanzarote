const places = [
 ['Timanfaya','Naturaleza','Oeste','En las Montañas del Fuego, recorre la Ruta de los Volcanes en el autobús del parque. Consulta las entradas antes de salir y respeta las zonas de acceso restringido.','volcanes fuego lava parque'],
 ['Playa de Papagayo','Playas','Sur','Una cala dorada entre acantilados en Los Ajaches. Lleva agua y protección solar. Comprueba el acceso por pista y el estado del mar antes de bañarte.','cala arena baño tranquila'],
 ['Teguise','Pueblos','Centro','Pasea desde la plaza de la Constitución hasta el palacio Spínola. El domingo suele haber mercadillo. Para ver sus calles con calma, elige otro día.','mercado mercadillo historia cultura'],
 ['Famara','Playas','Norte','Camina por la arena al pie del risco y contempla el atardecer. Hay oleaje y corrientes fuertes. Para iniciarte en el surf, busca una escuela local.','surf olas atardecer puesta sol'],
 ['La Geria','Gastronomía','Centro','Descubre las vides protegidas por muros de piedra en el picón negro. Reserva una visita a una bodega y, si vas a catar malvasía, organiza la vuelta sin conducir.','vino bodega viñedos comer'],
 ['El Golfo','Pueblos','Oeste','Acércate al mirador del Charco de los Clicos para ver la laguna verde. Después prueba pescado del día con papas arrugadas y mojo en el pueblo.','pescado marisco comer lago verde'],
 ['Jameos del Agua','Cultura','Norte','Descubre cómo César Manrique integró jardines y arquitectura en un tubo volcánico. Observa los pequeños cangrejos blancos sin tocar el agua ni lanzar monedas.','manrique arte cueva'],
 ['Playa Dorada','Playas','Sur','Junto al paseo de Playa Blanca, sus diques suelen suavizar el oleaje. Es una opción para familias con niños. Sigue siempre las banderas de baño.','tranquila niños familiar blanca'],
 ['Arrieta','Gastronomía','Norte','Pasea hasta la Casa Juanita y busca una terraza junto al mar para probar lapas con mojo o pescado a la plancha. Termina en la playa de La Garita.','restaurante comer cena pescado']
]
const $ = id => document.getElementById(id)
const fav = new Set(JSON.parse(localStorage.getItem('favoritos') || '[]'))
let onlySaved=false, category='Todo'
function art(i){
 const sky=['#f6ba82','#8ed8de','#f6d79e','#f59b77','#f7bc81','#f7ce8a','#76c5c4','#9cd8d0','#fecf93'][i]
 const mountain='<path fill="#d55c35" d="M0 164L95 99 154 112 248 54 306 61 400 124V240H0"/><path fill="#963d29" d="M70 181L257 62 206 121 280 69 306 61 400 124V240H0"/><path fill="#532f29" d="M0 109L74 124 146 169 400 126V240H0"/>'
 const beach='<path fill="#00888b" d="M0 119H400V240H0"/><path fill="#41c3b4" d="M0 145L318 139 105 170 393 161V240H0"/><path fill="#fff3cd" d="M0 240Q350 174 255 131L400 110V240"/><path fill="#ae5833" d="M125 131L260 84 289 83 400 33V160L333 153 300 123Z"/><path fill="#67382a" d="M302 130L400 49V177Z"/>'
 const town=Array.from({length:6},(_,j)=>`<use href="isla.svg#house" transform="translate(${j*76-24} ${115+j%3*19}) scale(1.9)"/>`).join('')
 const scene=[mountain,beach,mountain+town+'<path fill="ivory" d="M133 187V77L154 51 176 77V187"/><circle cx="154" cy="90" r="10" fill="#204039"/>',beach,mountain+Array.from({length:12},(_,j)=>`<ellipse cx="${j%4*112+24}" cy="${155+Math.floor(j/4)*34}" rx="46" ry="14" fill="#211f20"/><circle cx="${j%4*112+24}" cy="${149+Math.floor(j/4)*34}" r="11" fill="#81904a"/>`).join(''),mountain+'<ellipse cx="176" cy="194" rx="161" ry="20" fill="#819636"/>',beach+'<path fill="#213934" fill-rule="evenodd" d="M0 0H400V240H0ZM54 196Q73 22 230 57Q349 49 372 207Z"/>',beach,beach+town][i]
 return `<svg class="art" viewBox="0 0 400 240" aria-hidden="true"><rect width="400" height="240" fill="${sky}"/><circle cx="${i%2?108:202}" cy="75" r="42" fill="#ffebae"/>${scene}${[2,6,7,8].includes(i)?'<use href="isla.svg#palm" transform="translate(63 240) scale(1.4)"/>':''}<path fill="#133b36" d="M0 193L86 218 162 226 400 207V240H0Z"/></svg>`
}
function render(){
 $('explore').classList.toggle('active',!onlySaved)
 $('saved').classList.toggle('active',onlySaved)
 document.querySelector('#places h2').textContent=onlySaved?'Mis guardados':'Explora la isla'
 $('filters').replaceChildren()
 for(const c of new Set(['Todo',...places.map(p=>p[1])])){
  const button=document.createElement('button')
  button.textContent=c
  if(category===c) button.className='on'
  button.onclick=()=>{category=c;render()}
  $('filters').append(button)
 }
 $('grid').replaceChildren()
 places.forEach(([name,type,zone],i)=>{
  if((onlySaved&&!fav.has(i))||(category!=='Todo'&&category!==type))return
  const card=document.createElement('article')
  card.innerHTML=`<button class="card">${art(i)}<b>${type.toUpperCase()} · ${zone.toUpperCase()}</b><h3>${name}</h3></button><button class="heart ${fav.has(i)?'active':''}" aria-label="Guardar ${name}" aria-pressed="${fav.has(i)}">${fav.has(i)?'♥':'♡'}</button>`
  card.firstChild.onclick=()=>openPlace(i)
  card.lastChild.onclick=()=>{
   if(!fav.delete(i))fav.add(i)
   localStorage.setItem('favoritos',JSON.stringify([...fav]))
   render()
  }
  $('grid').append(card)
 })
 if(!$('grid').children.length)$('grid').textContent='Sin lugares guardados aquí. Pulsa ♡ para añadirlos.'
}
const officialPhotos = [
  "https://turismolanzarote.com/wp-content/uploads/2020/04/Timanfaya_PaisajeVolca%CC%81nico_10_LR_%C2%A9-Turismo-Lanzarote.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2017/03/Papagayo_Jeziel_8-1.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2022/06/Iglesia-Villa-de-Teguise-_-Turismo-Lanzarote.png",
  "https://turismolanzarote.com/wp-content/uploads/2017/03/Famara_Jeziel_3.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2018/08/LaGeria_05_LR_%C2%A9-Turismo-Lanzarote.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2024/10/CostaGolfo_01_LR_%C2%A9-Turismo-Lanzarote-scaled.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2020/05/Jameos-piscina-07_LR_%C2%A9-CACT-Lanzarote.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2017/03/Playas-PlayaBlanca-PlayaDorada-LR-2-1.jpg",
  "https://turismolanzarote.com/wp-content/uploads/2017/03/MG_6826-Panor%C3%A1mica.jpg"
]

function openPlace(i){
 const [name,type,zone,description]=places[i]
 $('detail').innerHTML=`<button class="close" aria-label="Cerrar">×</button>${art(i)}<b>${zone} · ${type}</b><h3>${name}</h3><a class="photo" href="${officialPhotos[i]}" target="_blank" rel="noopener noreferrer">Ver foto en Turismo de Lanzarote ↗</a><p>${description}</p><a class="dark" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name+', Lanzarote')}">Ver en Google Maps ↗</a>`
 $('detail').querySelector('button').onclick=()=>$('detail').close()
 $('detail').showModal()
}
for(const id of ['saved','explore'])$(id).onclick=()=>{
 onlySaved=id==='saved';category='Todo';render();$('places').scrollIntoView()
}
render()
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function answer(question){
 const q=normalize(question)
 if(/horario|precio|tiempo|clima|abierto/.test(q))return ['No tengo datos en directo. Consulta la web oficial del lugar o AEMET para el tiempo.']
 const direct=places.findIndex(([name])=>q.includes(normalize(name.replace('Playa de ',''))))
 if(direct>=0)return [places[direct][3],[direct]]
 if(/ruta|dia\b|dias|itinerario|que ver|que hacer|visitar/.test(q)&&! /playa|nino|comer|norte|sur/.test(q)){
  const days=/3|tres/.test(q)?3:/2|dos/.test(q)?2:1
  return [['Día 1 · Oeste\nEmpieza en Timanfaya y almuerza en El Golfo.','Día 2 · Norte\nVisita Jameos del Agua, come en Arrieta y termina en Famara.','Día 3 · Sur\nDisfruta de Papagayo y pasea por Playa Blanca.'].slice(0,days).join('\n\n'),[0,5,6,8,3,1,7].slice(0,[0,2,5,7][days])]
 }
 if(/nino|familia|tranquil/.test(q))return [places[7][3],[7,1]]
 if(/comer|restaur|cena|gastronom|comida/.test(q))return ['Para pescado con mojo, El Golfo al oeste o Arrieta al norte. Para conocer las bodegas, La Geria.',[5,8,4]]
 const words=q.split(/\W+/).filter(w=>w.length>=4||w==='sur'||w==='sol')
 const hits=places.flatMap(([n,t,z,d,k],i)=>words.some(w=>normalize([n,t,z,k].join(' ')).includes(w.replace(/s$/,'')))?[i]:[])
 return hits.length?[places[hits[0]][0]+' · '+places[hits[0]][3],hits]:['Puedo ayudarte con los lugares de esta guía. Prueba «ruta de 2 días», «playas», «surf» o «pueblos».']
}
function message(text,links=[],user=false){
 const p=document.createElement('p')
 p.textContent=text
 if(user)p.className='user'
 $('log').append(p)
 for(const i of links){
  const button=document.createElement('button')
  button.textContent=places[i][0]+' ↗'
  button.onclick=()=>openPlace(i)
  $('log').append(button)
 }
 $('log').scrollTop=$('log').scrollHeight
}
function ask(q){
 if(!$('chat').open)$('chat').showModal()
 if(q){message(q,[],true);message(...answer(q))}
 $('chat').querySelector('input').focus()
}
message('¡Hola! Soy Lúa. Te recomiendo lugares de esta guía por zona o interés y preparo rutas de hasta tres días. ¿Qué te apetece hacer?')
$('talk').onclick=()=>ask()
$('chat').querySelector('button').onclick=()=>$('chat').close()
for(const button of $('ideas').children)button.onclick=()=>ask(button.textContent)
for(const form of document.forms)form.onsubmit=e=>{
 e.preventDefault()
 const input=form.querySelector('input')
 ask(input.value.trim())
 input.value=''
}
