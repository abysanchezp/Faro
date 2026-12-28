He creado la pantalla **Editar perfil**. Ya sale en el menú de la app con su nombre y en Storybook como «Pantallas/Editar perfil».

**Qué hace:**
- Tiene dos campos, **Nombre** y **Correo**, rellenos con datos de ejemplo, y un botón **Guardar cambios**.
- **Si el correo no es válido**, el campo se pone en rojo y debajo aparece: «Escribe un correo con este formato: nombre@correo.com.». El error sale al salir del campo o al pulsar Guardar, nunca mientras se escribe. En cuanto el correo está bien escrito, el error se quita. Así lo pide la ficha del campo de texto de Faro.
- Si el nombre se queda vacío, pide «Escribe tu nombre.».
- Si todo está bien, aparece un aviso verde «Perfil guardado». Al cerrarlo, el cursor vuelve al botón Guardar, para que quien usa el teclado no pierda su sitio.

**Cómo está hecho:** solo usa piezas que Faro ya tiene (el campo de texto, el botón y el aviso) y sus medidas y colores oficiales. No he creado ni cambiado ningún componente, así que no hay nada que tenga que aprobar una persona.

**Comprobaciones:** pasan las cinco reglas de Faro (`npm run checks`), las pruebas (180 de 180), la compilación, el lint y las comprobaciones de tokens y de Figma. Las cinco historias de la pantalla también pasan en el navegador: la prueba de teclado y las de correo no válido, validación y nombre vacío. Además, he abierto la app y he hecho una captura con el error a la vista.

**Antes de abrir la PR:** el aviso de guardado es de mentira. La pantalla todavía no envía los datos a ningún sitio, porque Faro solo dibuja la interfaz. Además, he subido los tres archivos que reescribe `npm run checks` (`docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`).

Todo está en la rama `intento/after/02-perfil-6`, ya subida. No he abierto la Pull Request.