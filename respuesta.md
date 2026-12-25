He creado la pantalla **Editar perfil**. Ya sale en el menú de Faro, en la dirección `#/perfil`. La he probado en el navegador y funciona.

**Qué hace**
- Tiene dos campos, **Nombre** y **Email**, rellenos con datos de ejemplo.
- **Si el email no es válido** (por ejemplo `lucia@correo`), sale en rojo debajo del campo: «Este email no es válido. Revisa que tenga una @ y un dominio, por ejemplo nombre@correo.es.». Además, el cursor vuelve a ese campo.
- El error aparece cuando sales del campo o pulsas «Guardar», no mientras escribes. Así no se marca en rojo algo que aún no has terminado.
- Si dejas el nombre o el email vacíos, también sale un aviso.
- Con datos correctos, al pulsar «Guardar» sale el mensaje «Tus datos se han guardado.». Todavía no se guarda en ningún sitio de verdad, solo se muestra el mensaje.
- El botón «Descartar cambios» devuelve los datos a como estaban. «Guardar» y «Descartar cambios» están desactivados mientras no cambies nada.

Solo he usado los componentes que ya existen (campo de texto, botón y tarjeta). Así la pantalla sirve para ver hasta dónde llegan.

**Un detalle que he visto:** cuando el campo del email tiene un error y el cursor está en él, el borde se ve gris verdoso en lugar de rojo. Ese fallo es del componente de campo de texto, que ya existía, no de esta pantalla, así que no lo he tocado.

El código está en `src/screens/perfil.tsx`. Lo he subido a la rama `intento/before/02-perfil-4`. No he abierto la Pull Request porque no me lo has pedido.

¿Quieres que abra la Pull Request de esta rama?
