const agendaTitle=tr('Agenda de Lanzarote','Lanzarote events','Lanzarote-Kalender',"Agenda de Lanzarote","Eventi a Lanzarote")
const agendaKinds={
 all:tr('Todo','All','Alle',"Tout","Tutto"),
 market:experienceLabels.mercados,
 art:tr('Exposiciones','Exhibitions','Ausstellungen',"Expositions","Mostre"),
 night:tr('Música y cena','Music and dinner','Musik und Abendessen',"Musique et dîner","Musica e cena"),
 live:tr('Escena Lanzarote','Escena Lanzarote','Escena Lanzarote',"Escena Lanzarote","Escena Lanzarote")
}
// CACT programme https://www.cactlanzarote.com/es/vi-edicion-de-escena-lanzarote
const performances=[
 ['2027-02-19','Abertura','Richard Mascherin','abertura'],
 ['2027-03-04','Encender el cuerpo','Rocío Molina','encender-el-cuerpo'],
 ['2027-03-13','Peces borrosos','Carmen Fumero Cía & Chang Dance Theatre','peces-borrosos'],
 ['2027-03-20','El pájaro de fuego','London City Ballet','pajaro-de-fuego'],
 ['2027-04-03','Este himno llevará la palabra euforia','La Intrusa','este-himno-llevara-la-palabra-euforia'],
 ['2027-04-22','Hatched Ensemble','Mamela Nyamza','hatched-ensemble'],
 ['2027-05-15','Trama','Lowland · Roser López Espinosa','trama']
].map(([date,name,place,slug])=>({date,name,place,kind:'live',url:'https://escenalanzarote.com/evento/'+slug+'/'}))
const agendaRoot=$('agenda')
const cactEvents='https://www.cactlanzarote.com/'+(lang==='de'?'de/veranstaltungen':lang==='en'?'en/events':'es/eventos')
const weekly=[
 ...islandMarkets.map(([name,days,time,place,slug])=>({name,days,time,place,kind:'market',url:tourism+'comercios/'+slug+'/'})),
 ...[
  ['art','Juan Brito y la Princesa Ico','Casa Museo del Campesino','10:30–17:30','juan-brito-y-la-princesa-ico'],
  ['art','Timanfaya, arte creado por el volcán','Jameos del Agua','10:00–17:30','timanfaya-arte-creado-por-el-volcan'],
  ['night','Noches de Jameos','Jameos del Agua','18:30–20:30','noches-de-jameos']
 ].map(([kind,name,place,time,slug])=>({kind,name,place,time,days:kind==='night'?[5]:[0,1,2,3,4,5,6],url:'https://www.cactlanzarote.com/es/eventos/'+slug}))
]
const agendaDate=(date,n)=>tripDate(date,n).toISOString().slice(0,10)
const agendaFormat=new Intl.DateTimeFormat(lang,{timeZone:'Atlantic/Canary',weekday:'long',day:'numeric',month:'long',year:'numeric'})
const agendaWhen=tr('Desde','From','Ab',"À partir du","Dal")
agendaRoot.innerHTML=`<b>GACOMAR · LANZAROTE</b><h2>${tr('¿Qué pasa estos días?','What’s on?','Was ist los?',"Que se passe-t-il sur l’île ?","Cosa c’è in programma?")}</h2>
<div class="calendarFilters">
<label>${agendaWhen}<input id="agendaFrom" type="date"></label>
<label>${tr('Periodo','Period','Zeitraum',"Période","Periodo")}<select id="agendaSpan"><option value="1">${tr('Un día','One day','Ein Tag',"Un jour","Un giorno")}</option><option value="7" selected>${tr('7 días','7 days','7 Tage',"7 jours","7 giorni")}</option></select></label>
<label>${tr('Actividad','Activity','Aktivität',"Activité","Attività")}<select id="agendaKind">${Object.entries(agendaKinds).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
<button class="outline">${tr('Hoy','Today','Heute',"Aujourd’hui","Oggi")}</button></div>
<p>${tr('Hora canaria. Confirma los horarios habituales, especialmente en festivos.','Canary time. Check regular hours, especially on holidays.','Kanarische Zeit. Regelmäßige Termine besonders an Feiertagen prüfen.',"Heure des Canaries. Vérifiez les horaires, surtout les jours fériés.","Ora delle Canarie. Verificate gli orari, soprattutto nei giorni festivi.")}</p>
<div id="agendaDays" aria-live="polite"></div>
<h3>${tr('Próximos espectáculos','Upcoming shows','Nächste Vorstellungen',"Prochains spectacles","Prossimi spettacoli")} · Escena Lanzarote</h3>
<div id="agendaShows" class="eventGrid"></div>
<div class="moreEvents">${tr('Más programación','More events','Weitere Termine',"Autres événements","Altri eventi")} · ${exploreLink('https://coolturalanzarote.com/','Cooltura Lanzarote')} · ${exploreLink(tourism+tr('agenda-de-eventos/','en/events-calendar/','de/veranstaltungskalender/',"fr/agenda-devenements/","it/eventi/"),'Turismo Lanzarote')} · ${exploreLink(cactEvents,'CACT')} · ${exploreLink('https://culturalanzarote.com/','Cultura Lanzarote')}</div>`
const eventKey=e=>'event-'+e.url.split('/').filter(Boolean).pop()
function agendaCard(e){
 const date=e.date?agendaFormat.format(tripDate(e.date,0)):e.time
 return `<article><b>${date} · ${agendaKinds[e.kind]}</b><h4>${e.name}</h4><p>${e.place}</p>
 ${exploreLink(e.url,e.date?tr('Lugar y entradas','Venue and tickets','Ort und Tickets',"Lieu et billets","Luogo e biglietti"):tr('Confirmar horario','Check times','Zeiten prüfen',"Vérifier les horaires","Verifica orari"))} ${e.date?'':experienceMap(e.place)} ${shareWhatsApp(e.name,eventKey(e))}</article>`
}
function renderAgenda(){
 const from=$('agendaFrom'), today=localDay()
 from.min=today
 if(!from.value||from.value<today)from.value=today
 const kind=$('agendaKind').value
 const matches=e=>kind==='all'||kind===e.kind
 const empty=tr('Sin actividades para esta selección. Prueba otras fechas o consulta la programación oficial.','No listings for this selection. Try other dates or check the official calendar.','Keine passenden Termine. Andere Daten wählen oder das offizielle Programm prüfen.',"Aucun événement. Essayez d’autres dates ou consultez l’agenda officiel.","Nessun evento. Provate altre date o consultate il calendario ufficiale.")
 let html=''
 const end=agendaDate(from.value,+$('agendaSpan').value)
 for(let date=from.value;date<end;date=agendaDate(date,1)){
  const day=tripDate(date,0)
  const items=[...performances.filter(e=>e.date===date),...weekly.filter(e=>e.days.includes(day.getUTCDay())).sort((a,b)=>a.time.localeCompare(b.time))].filter(matches)
  if(items.length)html+=`<h3>${agendaFormat.format(day)}</h3><div class="eventGrid">${items.map(agendaCard).join('')}</div>`
 }
 $('agendaDays').innerHTML=html||`<p>${empty}</p>`
 const shows=performances.filter(e=>e.date>=end&&matches(e))
 $('agendaShows').innerHTML=shows.map(agendaCard).join('')
 $('agendaShows').previousElementSibling.hidden=!shows.length
}
agendaRoot.onchange=renderAgenda
agendaRoot.querySelector('button').onclick=()=>{
 $('agendaFrom').value=localDay()
 $('agendaSpan').value='1'
 renderAgenda()
}
function agendaAnswer(q){
 if(!/\b(agenda|eventos?|events?|conciertos?|concerts?|konzerte?|veranstaltungen?|espectaculos?|escena lanzarote)\b/.test(normalize(q)))return false
 message(tr('Consulta las fechas y confirma los horarios con el organizador.','See dates and confirm times with the organiser.','Termine ansehen und Zeiten beim Veranstalter prüfen.',"Vérifiez les dates et les horaires auprès de l’organisateur.","Confermate date e orari con l’organizzatore."))
 const link=document.createElement('button')
 link.textContent=agendaTitle+' ↗'
 link.onclick=()=>{$('chat').close();visitPage('agenda')}
 $('log').append(link)
 link.scrollIntoView({block:'nearest'})
 return true
}
