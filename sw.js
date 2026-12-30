const cacheName='gacomar-v35'
const files=[
 "footer.js?v=gacomar40",
 "apartment.js?v=gacomar40",
 "booking.js?v=gacomar40",
 "share.js?v=gacomar40",
 "local-lua.js?v=gacomar40",
 "agenda.js?v=gacomar40",
 "search.js?v=gacomar40",
 "fotos/gran-karting.webp",
 "fotos/acuario.webp", "fotos/rancho.webp", "fotos/atlantico.webp", "fotos/karting.webp",
 "fotos/aqualava.webp", "fotos/aquapark.webp",
 "personal.js?v=gacomar40",
 "navigation.js?v=gacomar40",
 "arrival.js?v=gacomar40",
 "home.js?v=gacomar40",
 "favorites.js?v=gacomar40", "services.js?v=gacomar40",
 "experiences.js?v=gacomar40", "fotos/mercados.webp", "fotos/bodegas.webp", "fotos/excursiones.webp",
 "coast.js?v=gacomar40",
 "fotos/bastian.webp",
 "fotos/jablillo.webp",
 "fotos/flamingo.webp",
 "fotos/cucharas.webp",
 "fotos/garita.webp",
 "fotos/reducto.webp",
 "fotos/honda.webp",
 "fotos/quemada.webp",
 "fotos/canteria.webp",
 "fotos/janubiobeach.webp",

 "fotos/corona.webp",
 "fotos/bajorisco.webp",
 "fotos/charcones.webp",
 "fotos/caldera.webp",
 "fotos/lagomar.webp",
 "fotos/grietas.webp",
 "fotos/malpaso.webp",
 "./",
 "manifest.webmanifest",
 "Gacomar-QR.pdf",
 "assets/maps/leaflet.css",
 "assets/maps/MarkerCluster.css",
 "style.css?v=gacomar40",
 "media.js?v=gacomar40",
 "island.js?v=gacomar40",
 "guest.js?v=gacomar40",
 "app.js?v=gacomar40",
 "weather.js?v=gacomar40",
 "guide.js?v=gacomar40",
 "dining.js?v=gacomar40",
 "assets/maps/leaflet.js",
 "assets/maps/leaflet.markercluster.js",
 "atlas.js?v=gacomar40",
 "hoy.js?v=gacomar40",
 "sunset.js?v=gacomar40",
 "install.js",
 "lua.js?v=gacomar40",
 "trips.js?v=gacomar40",
 "assets/dm-sans-latin-wght-normal.woff2",
 "assets/fraunces-latin-wght-italic.woff2",
 "assets/fraunces-latin-wght-normal.woff2",
 "assets/gacomar-180.png",
 "assets/gacomar-192.png",
 "assets/gacomar-512.png",
 "fotos/arrieta.webp",
 "fotos/avenida.webp",
 "fotos/blanco.webp",
 "fotos/cactus.webp",
 "fotos/campesino.webp",
 "fotos/castillo.webp",
 "fotos/charco.webp",
 "fotos/chica.webp",
 "fotos/cuervo.webp",
 "fotos/cueva.webp",
 "fotos/desayuno.webp",
 "fotos/dorada.webp",
 "fotos/famara.webp",
 "fotos/fundacion.webp",
 "fotos/geria.webp",
 "fotos/clicos.webp",
 "fotos/golfo.webp",
 "fotos/graciosa.webp",
 "fotos/grande.webp",
 "fotos/haria.webp",
 "fotos/hervideros.webp",
 "fotos/jameos.webp",
 "fotos/janubio.webp",
 "fotos/matagorda.webp",
 "fotos/mirador.webp",
 "fotos/mojo.webp",
 "fotos/mujeres.webp",
 "fotos/olas.webp",
 "fotos/papagayo.webp",
 "fotos/pescado.webp",
 "fotos/pocillos.webp",
 "fotos/risco.webp",
 "fotos/teguise.webp",
 "fotos/timanfaya.webp",
 "fotos/vinos.webp",
 "fotos/yaiza.webp",
 "gacomar/0.webp",
 "gacomar/13.webp",
 "gacomar/16.webp",
 "gacomar/21.webp",
 "gacomar/24.webp",
 "gacomar/26.webp",
 "gacomar/28.webp",
 "gacomar/30.webp"
]
const root=new URL('./',self.location.href)
const assets=new Set(files.map(path=>new URL(path,root).pathname))
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files.map(path=>new Request(new URL(path,root),{cache:path==='./'?'no-cache':'default'})))))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys()){
   if(name.startsWith('gacomar-')&&name!==cacheName)await caches.delete(name)
  }
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const request=event.request
 const url=new URL(request.url)
 if(request.method!=='GET'||url.origin!==root.origin||request.headers.has('range'))return
 if(url.pathname===root.pathname+'index.html')url.pathname=root.pathname
 if(request.mode==='navigate'&&/^\/(agenda|planes-para-ti|playas|rutas|gastronomia|descubrir|experiencias|atardeceres|mapa|estancia|apartamento|favoritos)\/?(index\.html)?$/.test(url.pathname)){
  event.respondWith(fetch(request).catch(async()=> (await caches.open(cacheName)).match('./')))
  return
 }
 if(!assets.has(url.pathname))return
 // Store one copy per path, including when a release changes the version query.
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const saved=await cache.match(url.href,{ignoreSearch:true})
  const key=files.find(path=>new URL(path,root).pathname===url.pathname)
  if(saved&&url.search&&url.search===new URL(key,root).search)return saved
  if(saved&&/\.(webp|woff2|png)$/.test(url.pathname))return saved
  try{
   const response=await fetch(request)
   if(!response.ok)return saved||response
   try{await cache.put(key,response.clone())}catch{}
   return response
  }catch{return saved||Response.error()}
 })())
})
