const installButton=$('installGuide')
const installDialog=$('installHelp')
const standalone=matchMedia('(display-mode: standalone)')
let installPrompt
let offlineReady=false
const onlineOnly=tr('El tiempo, el callejero y las rutas externas necesitan internet.','Weather, street maps and external directions need internet.','Wetter, Straßenkarten und externe Navigation benötigen Internet.',"Internet requis pour la météo, les plans et les itinéraires externes.","Meteo, mappe stradali e percorsi esterni richiedono internet.")
function displayInstall(){
 installButton.hidden=standalone.matches||navigator.standalone===true
 installButton.textContent=tr('Instalar guía','Install guide','Reiseführer installieren',"Installer le guide","Installa la guida")
 $('appState').textContent=!navigator.onLine?tr('Sin conexión. ','Offline. ','Offline. ',"Hors ligne. ","Offline. ")+onlineOnly:
  offlineReady?tr('Guía y fotos disponibles sin conexión.','Guide and photos available offline.','Reiseführer und Fotos offline verfügbar.',"Guide et photos accessibles hors ligne.","Guida e foto disponibili offline."):
  tr('Lleva la guía en tu móvil.','Keep the guide on your phone.','Der Reiseführer für dein Handy.',"Gardez le guide sur votre téléphone.","Tieni la guida sul telefono.")
}
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 installPrompt=event
})
window.addEventListener('appinstalled',()=>{
 installPrompt=null
 installButton.hidden=true
})
standalone.addEventListener('change',displayInstall)
window.addEventListener('offline',displayInstall)
window.addEventListener('online',()=>{
 displayInstall()
 showWeather('',true)
})
installDialog.querySelector('button').ariaLabel=closeLabel
installDialog.querySelector('button').onclick=()=>installDialog.close()
installDialog.querySelector('small').textContent=onlineOnly
installButton.onclick=async()=>{
 if(installPrompt){
  const prompt=installPrompt
  installPrompt=null
  try{await prompt.prompt();return}catch{}
 }
 installDialog.querySelector('p').textContent=tr(
  'iPhone o iPad\nAbre la guía en Safari, pulsa Compartir y elige «Añadir a pantalla de inicio». Si aparece «Abrir como app web», actívalo y pulsa Añadir.\n\nAndroid\nEn Chrome, abre el menú ⋮ y elige «Añadir a pantalla de inicio» o «Instalar aplicación».',
  'iPhone or iPad\nIn Safari, tap Share, then Add to Home Screen. Enable Open as Web App if shown and tap Add.\n\nAndroid\nIn Chrome, open ⋮ and choose Add to Home screen or Install app.',
  'iPhone oder iPad\nIn Safari auf Teilen und dann „Zum Home-Bildschirm“ tippen. Falls verfügbar, „Als Web-App öffnen“ aktivieren und auf Hinzufügen tippen.\n\nAndroid\nIn Chrome im Menü ⋮ „Zum Startbildschirm hinzufügen“ oder „App installieren“ wählen.',"iPhone ou iPad · Dans Safari, touchez Partager puis Sur l’écran d’accueil. Activez le mode app web si proposé et touchez Ajouter.\n\nAndroid · Dans Chrome, ouvrez ⋮ puis Ajouter à l’écran d’accueil ou Installer.","iPhone o iPad · In Safari toccate Condividi e Aggiungi alla schermata Home. Attivate la modalità app web se disponibile e toccate Aggiungi.\n\nAndroid · In Chrome aprite ⋮ e scegliete Aggiungi a schermata Home o Installa.")
 installDialog.showModal()
}
displayInstall()
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{
  offlineReady=true
  displayInstall()
 }).catch(()=>{$('appState').textContent=tr('Sin copia local. Vuelve a abrir la guía con internet.','No offline copy. Reopen the guide online.','Keine Offline-Kopie. Öffne den Reiseführer erneut mit Internet.',"Aucune copie hors ligne. Rouvrez le guide en ligne.","Copia offline assente. Riaprite la guida online.")})
}
