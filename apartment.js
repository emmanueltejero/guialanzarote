const stayTarget=document.createElement('div')
$('reserva').before(stayTarget)
const apartment=document.createElement('section')
apartment.id='apartment'
$('guest').before(apartment)
const apartmentPhotos=[7,2,0,6,5,3,1,4]
const apartmentFAQ=[
 [tr('¿Cómo reservo?','How do I book?','Wie buche ich?','Comment réserver ?','Come posso prenotare?'),bookingNote],
 [tr('¿Cuántas personas pueden alojarse?','How many guests can stay?','Wie viele Gäste können übernachten?','Combien de personnes peuvent séjourner ici ?','Quante persone possono soggiornare?'),guestInfo[3][2]],
 [tr('¿Dónde puedo aparcar?','Where can I park?','Wo kann ich parken?','Où se garer ?','Dove posso parcheggiare?'),guestInfo[6][2]],
 [guestInfo[5][1],guestInfo[5][2]]
]
apartment.innerHTML=`
 <div class="aptIntro">
  <div><b>PUERTO DEL CARMEN · LANZAROTE</b><h2>Gacomar</h2>
  <p>${$('guest').querySelector('p').textContent}</p></div>
  <a href="/apartamento/#reserva">${bookingCTA} ↓</a>
 </div>
 <div class="aptGallery">${apartmentPhotos.map(i=>`<button><img loading="lazy" src="gacomar/${rooms[i][0]}.webp" alt=""><span>${rooms[i][1]}</span></button>`).join('')}</div>
 <div class="aptInfo">
  <div><h3>${tr('En el apartamento','Inside the apartment','Ausstattung','Dans l’appartement','Nell’appartamento')}</h3>
   ${[1,2,4].map(i=>`<h4>${guestInfo[i][1]}</h4><p>${guestInfo[i][2]}</p>`).join('')}
  </div>
  <aside><h3>${tr('Ubicación','Location','Lage','Emplacement','Posizione')}</h3>
   <p>${gacAddress}</p>
   <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gacAddress)}">Google Maps ↗</a>
   <h3>${tr('Preguntas frecuentes','Frequently asked questions','Häufige Fragen','Questions fréquentes','Domande frequenti')}</h3>
   ${apartmentFAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
  </aside>
 </div>
 <p>${$('guest').querySelector(':scope > p:last-of-type').textContent}</p>
 <div id="aptBooking"></div>
 <a href="/estancia/">${tr('Ya tengo reserva · Mi estancia','Already booked · My stay','Bereits gebucht · Mein Aufenthalt','Déjà réservé · Mon séjour','Ho già prenotato · Il mio soggiorno')} →</a>`
let albumIndex=0
function showPhoto(n){
 albumIndex=(n+apartmentPhotos.length)%apartmentPhotos.length
 const [id,title]=rooms[apartmentPhotos[albumIndex]]
 const image=album.querySelector('img')
 image.src='gacomar/'+id+'.webp'
 image.alt=title
 album.querySelector('p').textContent=(albumIndex+1)+' / '+rooms.length+' · '+title
 if(!album.open)album.showModal()
}
apartment.querySelectorAll('.aptGallery button').forEach((btn,i)=>btn.onclick=()=>showPhoto(i))
document.querySelectorAll('#guest .gallery button').forEach((btn,i)=>btn.onclick=()=>showPhoto(apartmentPhotos.indexOf(i)))
for(const delta of [-1,1]){
 const btn=document.createElement('button')
 btn.innerHTML=icon(delta<0?'arrow-left':'arrow-right')
 btn.setAttribute('aria-label',$(delta<0?'prev':'next').getAttribute('aria-label'))
 btn.onclick=()=>showPhoto(albumIndex+delta)
 album.append(btn)
}
album.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')showPhoto(albumIndex+(e.key==='ArrowLeft'?-1:1))
}
