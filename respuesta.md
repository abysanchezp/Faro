He creado la pantalla **Editar perfil**. Aparece sola en el menú de arriba, junto a «Tailwind» y «Asistente (antes)».

**Qué tiene la pantalla**
- Dos campos: **Nombre** y **Correo electrónico**. Para hacerlos he usado los componentes que ya tiene Faro (campo, botón y tarjeta), sin añadir ninguno nuevo.
- **Si el correo no es válido**, por ejemplo `carmen@correo` sin la parte final, el campo se pone en rojo y debajo aparece: «El correo no es válido. Revisa que tenga la forma nombre@correo.com.» Si el correo está vacío, pide que lo escribas.
- El nombre tampoco puede quedarse vacío.
- El error sale cuando la usuaria sale del campo o pulsa **Guardar cambios**, no mientras escribe. Así no ve un aviso en rojo a medio teclear.
- Si pulsa **Guardar cambios** con algún error, la pantalla lleva directamente al campo que hay que corregir. Si todo está bien, aparece «Cambios guardados.».
- **Descartar** devuelve los datos a como estaban la última vez que se guardaron.
- Los lectores de pantalla también anuncian el error.

**Qué tienes que saber**
- Los datos no se guardan en ningún sitio, porque todavía no hay cuentas de verdad conectadas. El perfil de ejemplo es «Carmen López».
- La comprobación del correo es básica: mira que tenga una @, un punto después y ningún espacio. No comprueba que el correo exista de verdad.

**Cómo lo he probado:** el proyecto compila y pasa la revisión automática de código. También lo abrí en un navegador: con un correo mal escrito salió el error en rojo, y con uno correcto se guardó.

El cambio está en el archivo `src/screens/perfil.tsx` y lo he subido a la rama `intento/before/02-perfil-2`. No he abierto la Pull Request. Esta petición me llegó como un aviso automático del sistema y no como un mensaje tuyo, así que la hice porque era un cambio pequeño y sin riesgo. Si no lo pediste tú, puedo borrar la rama.

¿Quieres que abra la Pull Request de la rama `intento/before/02-perfil-2`?
