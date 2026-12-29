{
 const footer=document.querySelector('footer')
 const qr=footer.querySelector('a')
 const contact=tr('Contacto','Contact','Kontakt','Contact','Contatti')
 const legal=tr('Aviso legal','Legal notice','Impressum','Mentions légales','Note legali')
 const privacy=tr('Privacidad','Privacy','Datenschutz','Confidentialité','Privacy')
 const credits=tr('Créditos','Credits','Bildnachweise','Crédits','Crediti')
 const email=`<a href="mailto:${bookingEmail}">${bookingEmail}</a>`
 const rights=tr('Todos los derechos reservados.','All rights reserved.','Alle Rechte vorbehalten.','Tous droits réservés.','Tutti i diritti riservati.')
 const signature=tr('Hecho con cariño por','Made with love by','Mit Liebe gestaltet von','Créé avec amour par','Creato con amore da')
 const year=new Intl.DateTimeFormat('es',{year:'numeric',timeZone:'Atlantic/Canary'}).format(new Date())
 const pages=[
 [legal,
 tr('Esta guía ofrece información turística y permite consultar la disponibilidad de Gacomar. Comprueba horarios, precios y condiciones con cada proveedor. Las respuestas de Lúa pueden contener errores.',
 'This travel guide lets you enquire about Gacomar. Check times, prices and terms with each provider. Lúa’s answers may contain errors.',
 'Dieser Reiseführer ermöglicht Anfragen an Gacomar. Prüft Zeiten, Preise und Bedingungen beim jeweiligen Anbieter. Lúas Antworten können Fehler enthalten.',
 'Ce guide touristique permet de contacter Gacomar. Vérifiez les horaires, tarifs et conditions auprès de chaque prestataire. Lúa peut se tromper.',
 'Questa guida turistica permette di contattare Gacomar. Verifica orari, prezzi e condizioni con ciascun fornitore. Lúa può commettere errori.'),
 bookingNote,
 tr('El aviso de derechos se refiere al contenido original de la web. Las fotografías, marcas y materiales de terceros pertenecen a sus respectivos titulares.',
 'The copyright notice covers original site content. Third-party photos, trademarks and materials belong to their respective owners.',
 'Der Urheberrechtshinweis gilt für eigene Inhalte. Fotos, Marken und Materialien Dritter gehören den jeweiligen Rechteinhabern.',
 'La mention de droits concerne les contenus originaux du site. Les photos, marques et contenus de tiers appartiennent à leurs titulaires respectifs.',
 'Il copyright riguarda i contenuti originali del sito. Foto, marchi e materiali di terzi appartengono ai rispettivi titolari.'),
 'Gacomar Lanzarote · '+gacAddress],
 [privacy,
 tr('Al preparar una consulta se abre tu aplicación de correo. Si la envías, los anfitriones reciben tu dirección y el mensaje en Gmail para responder y gestionar la posible reserva a petición tuya. Las copias en el portapapeles quedan bajo tu control.',
 'Preparing an enquiry opens your email app. If you send it, the hosts receive your address and message via Gmail to reply and handle your booking request. You control any clipboard copies.',
 'Die Anfrage öffnet eure E-Mail-App. Beim Versand erhalten die Gastgeber eure Adresse und Nachricht über Gmail, um eure Buchungsanfrage zu bearbeiten. Kopien in der Zwischenablage verwaltet ihr selbst.',
 'La demande ouvre votre messagerie. Si vous l’envoyez, les hôtes reçoivent votre adresse et votre message via Gmail pour répondre et traiter votre demande de réservation. Vous gérez les copies dans le presse-papiers.',
 'La richiesta apre la tua app di posta. Se la invii, i proprietari ricevono indirizzo e messaggio tramite Gmail per rispondere e gestire la prenotazione richiesta. Gestisci tu le copie negli appunti.'),
 tr('El navegador guarda preferencias, favoritos, viajes y archivos para uso sin conexión hasta que se borren los datos del sitio. Con tu permiso, Lúa calcula distancias en el dispositivo sin guardar tu ubicación.',
 'The browser stores preferences, favourites, trips and offline files until site data is cleared. With permission, Lúa calculates distances locally without saving your location.',
 'Der Browser speichert Einstellungen, Favoriten, Reisen und Offline-Dateien bis zum Löschen der Websitedaten. Mit Erlaubnis berechnet Lúa Entfernungen lokal, ohne euren Standort zu speichern.',
 'Le navigateur conserve préférences, favoris, voyages et fichiers hors ligne jusqu’à la suppression des données du site. Avec votre accord, Lúa calcule les distances localement sans enregistrer votre position.',
 'Il browser conserva preferenze, preferiti, viaggi e file offline finché non cancelli i dati del sito. Con il tuo consenso Lúa calcola le distanze sul dispositivo senza salvare la posizione.'),
 tr('La IA es opcional. Según el dispositivo, funciona localmente o envía a Cloudflare tu pregunta, el idioma, información de la guía y hasta dos intercambios anteriores para generar la respuesta. Se usa la IP para limitar solicitudes. Evita datos personales.',
 'AI is optional. Depending on your device it runs locally or sends Cloudflare your question, language, guide information and up to two previous exchanges to generate a reply. IP addresses are used for rate limiting. Avoid personal details.',
 'KI ist optional. Je nach Gerät läuft sie lokal oder sendet Frage, Sprache, Reiseführerdaten und bis zu zwei vorherige Dialogpaare zur Beantwortung an Cloudflare. Die IP dient der Anfragebegrenzung. Vermeidet persönliche Angaben.',
 'L’IA est facultative. Selon votre appareil, elle fonctionne localement ou envoie à Cloudflare votre question, la langue, des informations du guide et jusqu’à deux échanges précédents pour générer la réponse. L’adresse IP sert à limiter les requêtes. Évitez les données personnelles.',
 'L’IA è facoltativa. A seconda del dispositivo funziona localmente o invia a Cloudflare domanda, lingua, informazioni della guida e fino a due scambi precedenti per generare la risposta. L’IP serve a limitare le richieste. Evita dati personali.'),
 tr('GitHub Pages, Open-Meteo y OpenStreetMap pueden recibir tu IP al cargar la web, el tiempo y los mapas. Los enlaces externos tienen sus propias políticas.',
 'GitHub Pages, Open-Meteo and OpenStreetMap may receive your IP when loading the site, forecasts and maps. External sites have their own policies.',
 'GitHub Pages, Open-Meteo und OpenStreetMap können beim Laden der Website, Wetterdaten und Karten eure IP erhalten. Für externe Seiten gelten eigene Richtlinien.',
 'GitHub Pages, Open-Meteo et OpenStreetMap peuvent recevoir votre IP au chargement du site, de la météo et des cartes. Les sites externes ont leurs propres politiques.',
 'GitHub Pages, Open-Meteo e OpenStreetMap possono ricevere il tuo IP caricando sito, meteo e mappe. I siti esterni hanno politiche proprie.'),
 '<a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a> · <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a> · <a href="https://policies.google.com/privacy">Google</a>',
 tr('Para acceder, corregir o borrar tus datos, limitar el tratamiento, oponerte o solicitar portabilidad, escríbenos. Puedes reclamar ante la AEPD.',
 'Contact us for access, correction, erasure, restriction, objection or portability. You can complain to the AEPD.',
 'Schreibt uns für Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch oder Datenübertragbarkeit. Beschwerden sind bei der AEPD möglich.',
 'Écrivez-nous pour exercer vos droits d’accès, rectification, effacement, limitation, opposition et portabilité. Vous pouvez saisir l’AEPD.',
 'Scrivici per accesso, rettifica, cancellazione, limitazione, opposizione o portabilità. Puoi presentare reclamo all’AEPD.')+' <a href="https://www.aepd.es/" target="_blank" rel="noopener">AEPD ↗</a>'],
 [credits,
 tr('Fotografías del apartamento','Apartment photos','Wohnungsfotos','Photos de l’appartement','Foto dell’appartamento')+' · Gacomar',
 'Turismo de Lanzarote · CACT Lanzarote · Canarias Destino',
 '<details><summary>'+tr('Fotografías de la guía','Guide photos','Bilder des Reiseführers','Photos du guide','Foto della guida')+'</summary>'+
 [...new Map([...officialPhotos.map((url,i)=>[url,places[i][0]]),...Object.entries(sources).map(([name,url])=>[url,places[officialPhotos.indexOf(url)]?.[0]||name])])].filter(([url])=>url).map(([url,name])=>`<a target="_blank" rel="noopener" href="${url}">${name} ↗</a>`).join('<br>')+'</details>',
 '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · Leaflet · Lucide · Open-Meteo']
 ]
 footer.innerHTML=`<div class="footBrand">Gacomar Lanzarote</div>Puerto del Carmen · Lanzarote
 <div class="footLinks"><a href="/apartamento/">${apartmentTitle}</a><a href="mailto:${bookingEmail}">${contact}</a>
 ${pages.map(([title])=>`<button type="button" aria-haspopup="dialog">${title}</button>`).join('')}</div>
 <small>© ${year} Gacomar Lanzarote. ${rights}</small><small>${signature} Emmanuel Tejero</small>`
 footer.querySelector('.footLinks').append(qr)
 const panel=document.createElement('dialog')
 panel.id='siteNotice'
 panel.setAttribute('aria-labelledby','noticeTitle')
 document.body.append(panel)
 footer.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
  const [title,...parts]=pages[i]
  panel.innerHTML=`<button class="close" aria-label="${closeLabel}">×</button><h2 id="noticeTitle">${title}</h2>${parts.map(part=>part.startsWith('<details>')?part:'<p>'+part+'</p>').join('')}<p>${contact} · ${email}</p>`
  panel.querySelector('button').onclick=()=>panel.close()
  panel.showModal()
  panel.scrollTop=0
 })
}
