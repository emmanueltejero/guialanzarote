# Lúa en Cloudflare Workers AI

En Cloudflare, abre Workers & Pages y crea un Worker importando el repositorio de GitHub emmanueltejero/guialanzarote. Elige la rama main y configura estos valores en las opciones avanzadas.

- Nombre del Worker `lua-gacomar`
- Directorio raíz `_worker`
- Comando de compilación vacío
- Comando de despliegue `npx wrangler@4 deploy`

Comprueba que la cuenta contiene la zona gacomarlanzarote.com y que lua.gacomarlanzarote.com está libre. Wrangler crea el subdominio y vincula Workers AI. No cambies los registros de GitHub Pages. No hacen falta claves en la web. Revisa antes las cuotas y tarifas de Workers AI en tu cuenta. Los límites de frecuencia son por ubicación de Cloudflare y no garantizan un tope de gasto.

Prueba la guía en un móvil. Abre Lúa, activa Conversar con IA y pregunta por una ruta con niños. Si aparece el aviso de respuesta local, revisa el modelo, la cuota y los enlaces de recursos del Worker. En navegadores con un modelo local ya disponible se usa ese modelo primero.

Las consultas con IA remota incluyen fragmentos de la guía y hasta dos intercambios anteriores de IA. El Worker no guarda el historial. Desmarcar la casilla borra la memoria de conversación del cliente. El proveedor procesa las solicitudes según sus condiciones.
