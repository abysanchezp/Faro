He creado la pantalla **Editar perfil**. Aparece sola en el menú de la app de Faro, en la dirección `#/perfil`.

**Qué hay en la pantalla**
- Una tarjeta con un título y una frase que explica para qué sirven los datos.
- Dos campos, **Nombre** y **Email**, cada uno con su icono.
- Dos botones: **Guardar cambios** y **Descartar**, que vuelve a poner los datos de antes.

**Cómo funciona el error del email**
- El email se comprueba cuando sales del campo o cuando pulsas Guardar. Mientras escribes no aparece nada en rojo, para no avisarte antes de tiempo.
- Si el email no es válido, el campo se pone en rojo y aparece debajo: «El email no es válido. Revisa que tenga este formato: nombre@correo.es». Si está vacío, el mensaje es «Escribe tu email.».
- Al pulsar Guardar con un error, el cursor salta al campo del email para que puedas corregirlo enseguida.
- La comprobación es sencilla: pide algo, una @, algo, un punto y algo, sin espacios.
- Si todo está bien, aparece la etiqueta verde «Cambios guardados». Los lectores de pantalla también la anuncian.

**Lo he probado** en el navegador: con `lucia@correo` sale el error y el cursor va al campo, y con `lucia@correo.es` se guarda. El proyecto se compila y pasa la revisión automática de estilo de código.

**Ten en cuenta**
- **Los datos no se guardan en ningún sitio.** Igual que la pantalla del asistente, es una pantalla de ejemplo: al recargar vuelven los datos de ejemplo.
- **El nombre no se comprueba.** Se puede guardar vacío porque pediste el error solo para el email. Si quieres, añado un aviso «Escribe tu nombre».
- **No he creado componentes nuevos.** He usado solo los que ya existían (tarjeta, campo, botón y etiqueta). Mis únicos estilos a mano son el ancho de la pantalla y la separación entre elementos.

El cambio está guardado en la rama `eval/before/02-perfil-3` y subido. No he abierto una Pull Request. ¿Quieres que la abra?