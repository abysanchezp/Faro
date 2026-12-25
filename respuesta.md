He creado la pantalla para editar el perfil. Si el email no es válido, aparece un mensaje de error en rojo debajo del campo. La he probado en el navegador: con `lucia@correo` sale el error, y con `lucia@correo.es` aparece «Cambios guardados».

**Cómo funciona:**
- Hay dos campos, **Nombre** y **Email**, rellenos con datos de ejemplo, y un botón **Guardar cambios**.
- El error se muestra cuando sales del campo o cuando pulsas Guardar, no mientras escribes. El mensaje dice qué falta: «Este email no es válido. Revisa que tenga @ y un dominio, por ejemplo nombre@correo.es.»
- Si pulsas Guardar con un error, el cursor salta al campo que hay que corregir. Esto ayuda a quien usa el teclado o un lector de pantalla.
- Si el nombre o el email se quedan vacíos, también se avisa.
- **Los cambios todavía no se guardan en ningún sitio.** Por ahora solo se muestra «Cambios guardados», igual que la pantalla del asistente usa respuestas de ejemplo.

Solo he usado los componentes que ya tiene Faro (campo de texto, botón y tarjeta). Se abre desde la pestaña **Perfil** del menú, en la dirección `#/perfil`.

**Un detalle visual:** mientras el cursor está en un campo con error, el borde se ve oscuro en vez de rojo. Cuando sales del campo, se ve rojo. Viene del componente del campo de texto, no de esta pantalla, así que no lo he tocado. Puedo corregirlo en un cambio aparte si quieres.

El cambio está guardado y subido en la rama `intento/before/02-perfil-1`. El código nuevo está en `src/screens/perfil.tsx`. No he abierto la Pull Request porque no me la has pedido.

¿Quieres que abra la Pull Request de la rama intento/before/02-perfil-1?
