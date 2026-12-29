const apartmentTitle=tr('Apartamento','Apartment','Ferienwohnung','Appartement','Appartamento')
const bookingEmail='gacomarpuertodelcarmen@gmail.com'
const bookingTitle=tr('Reserva directa','Book direct','Direkt buchen','Réservation directe','Prenotazione diretta')
const bookingCTA=tr('Consultar fechas y precio','Ask about dates and rates','Verfügbarkeit und Preis anfragen','Demander les disponibilités et le tarif','Chiedi disponibilità e prezzo')
const bookingIntro=tr('Escribe directamente a los anfitriones de Gacomar.','Email your Gacomar hosts directly.','Schreibt direkt an eure Gastgeber im Gacomar.','Écrivez directement à vos hôtes de Gacomar.','Scrivi direttamente ai proprietari di Gacomar.')
const bookingLink='/apartamento/'
$('shortcuts').insertAdjacentHTML('afterend',`
<a id="bookHome" href="${bookingLink}">
 <img src="gacomar/30.webp" alt="">
 <span><b>${apartmentTitle} Gacomar</b><small>${bookingCTA} →</small></span>
</a>`)
const checkInLabel=tr('Entrada','Check-in','Anreise','Arrivée','Arrivo')
const checkOutLabel=tr('Salida','Check-out','Abreise','Départ','Partenza')
const guestLabel=tr('Huéspedes','Guests','Gäste','Voyageurs','Ospiti')
const bookingNote=tr('Revisa y envía el mensaje desde tu correo. La reserva solo será válida cuando los anfitriones la confirmen.','Review and send the message in your email app. Your booking is only valid once the hosts confirm it.','Prüft und sendet die Nachricht in eurer E-Mail-App. Die Buchung gilt erst nach Bestätigung durch die Gastgeber.','Vérifiez et envoyez le message dans votre messagerie. La réservation ne sera effective qu’après confirmation de vos hôtes.','Controlla e invia il messaggio dalla tua app di posta. La prenotazione è valida solo dopo la conferma dei proprietari.')
$('guest').querySelector('.gallery').insertAdjacentHTML('afterend',`
<div id="reserva">
 <b>GACOMAR · PUERTO DEL CARMEN</b>
 <h2>${bookingTitle}</h2>
 <p>${bookingIntro} <a href="mailto:${bookingEmail}">${bookingEmail}</a></p>
 <form id="requestStay">
  <label>${checkInLabel}<input type="date" required name="arrival"></label>
  <label>${checkOutLabel}<input type="date" required name="departure"></label>
  <label>${guestLabel}<select name="guests"><option>1</option><option selected>2</option><option>3</option></select></label>
  <button type="submit">${tr('Preparar correo','Prepare email','E-Mail vorbereiten','Préparer l’e-mail','Prepara email')} ↗</button>
  <button type="submit" value="copy">${tr('Copiar consulta','Copy enquiry','Anfrage kopieren','Copier la demande','Copia richiesta')}</button>
 </form>
 <small role="status"></small><textarea hidden readonly aria-label="${bookingCTA}"></textarea>
 <small>${bookingNote}</small>
 <a href="https://www.airbnb.es/rooms/39251557" target="_blank" rel="noopener">Airbnb ↗</a>
</div>`)
const requestStay=$('requestStay')
const {arrival:arrivalField,departure:departureField,guests:guestField}=requestStay.elements
const copyStatus=$('reserva').querySelector('[role=status]')
const copyText=$('reserva').querySelector('textarea')
function updateStayDates(){
 arrivalField.min=localDay()
 const next=new Date((arrivalField.value||arrivalField.min)+'T00:00:00Z')
 next.setUTCDate(next.getUTCDate()+1)
 departureField.min=next.toISOString().slice(0,10)
 copyStatus.textContent=''
 copyText.hidden=true
}
updateStayDates()
requestStay.oninput=updateStayDates
requestStay.onsubmit=async event=>{
 event.preventDefault()
 updateStayDates()
 if(!requestStay.reportValidity())return
 const subject='Gacomar · '+bookingTitle+' · '+arrivalField.value+' – '+departureField.value
 const intro=tr('Hola, ¿está disponible el apartamento Gacomar en estas fechas? ¿Podríais indicarme el precio total y las condiciones de reserva y cancelación? Gracias.','Hello, is Gacomar available for these dates? Could you send me the total price and booking and cancellation terms? Thank you.','Hallo, ist das Apartment Gacomar zu diesen Daten frei? Bitte teilen Sie mir den Gesamtpreis sowie die Buchungs- und Stornobedingungen mit. Vielen Dank.','Bonjour, l’appartement Gacomar est-il disponible à ces dates ? Pourriez-vous m’indiquer le prix total et les conditions de réservation et d’annulation ? Merci.','Buongiorno, l’appartamento Gacomar è disponibile in queste date? Potreste indicarmi il prezzo totale e le condizioni di prenotazione e cancellazione? Grazie.')
 const body=[intro,'',checkInLabel+': '+arrivalField.value,checkOutLabel+': '+departureField.value,guestLabel+': '+guestField.value].join('\r\n')
 if(event.submitter?.value!=='copy'){
  location.href='mailto:'+bookingEmail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  return
 }
 try{
  await navigator.clipboard.writeText(body)
  copyStatus.textContent=tr('Consulta copiada','Enquiry copied','Anfrage kopiert','Demande copiée','Richiesta copiata')
 }catch{
  copyText.value=body
  copyText.hidden=false
  copyText.select()
 }
}
function bookingQuestion(q){
 if(/airbnb|mi reserva\b|my booking|meine buchung|ma reservation|mia prenotazione/.test(q)){
  message(guestInfo[0][2])
  return true
 }
 if(!/gacomar|apartamento|apartment|wohnung|appartement|appartamento|alojamiento|estancia|accommodation|airbnb|^(reserva[r]?|book|buchen|reserver|prenota(re)?)\b( directo?| direct| direttamente| en gacomar)?[?!. ]*$|reserva directa|book direct|direkt buchen|reservation directe|prenotazione diretta/.test(q))return false
 if(!/reserv|book|buch|prenot|disponib|availability|available|verfugbar|precio|price|preis|tarif|prix|prezzo|correo|mail|contact|kontakt/.test(q))return false
 message(bookingIntro+' '+bookingEmail)
 luaAction(bookingCTA,()=>luaPage('estancia',{hash:'reserva'}))
 return true
}
