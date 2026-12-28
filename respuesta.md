He creado la pantalla **Editar perfil**. Aparece sola en el menú de la app y también en Storybook, en «Pantallas/Editar perfil». Los cambios están en la rama `intento/after/02-perfil-10`. No he abierto ninguna PR.

**Qué hace**
- Tiene dos campos, **Nombre** y **Correo**, con datos de ejemplo ya escritos, y un botón **Guardar cambios**.
- **Si el correo no es válido** (le falta la @, el dominio o tiene espacios), aparece debajo del campo, en rojo y con un icono, el mensaje «Escribe un correo con @, como nombre@correo.com.». El lector de pantalla lo lee en voz alta.
- **Cuándo sale el error:** al salir del campo o al pulsar Guardar, como manda el contrato de Input. Si se pulsa Guardar con el correo mal, el cursor vuelve al campo para corregirlo. Mientras se escribe, el error se quita cuando el correo ya está bien, pero nunca aparece a mitad de escribir.
- **Si todo está bien**, sale un aviso verde, «Perfil guardado», que se puede cerrar. Los datos todavía no se guardan en ningún sitio, porque no hay nada conectado.

**Cómo está hecha**
- Solo con componentes que ya tiene Faro (Input, Button y Toast), y los colores y medidas salen de sus tokens. No he creado ningún componente ni ningún token, así que no hay nada que tenga que aprobar una persona.
- Tiene sus historias de Storybook, entre ellas la de **Teclado**, que recorre la pantalla solo con el teclado: enviar con error, corregir, guardar y cerrar el aviso. También tiene pruebas de lógica para los correos válidos y no válidos.

**Comprobaciones:** pasan `npm test`, `npm run build`, `npm run lint`, `npm run tokens -- --check`, `npm run figma-map -- --check` y los cinco checks de `npm run checks`. Los checks han actualizado `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`, que van en el mismo commit.

**Una decisión mía:** solo se comprueba el correo, como pediste. Si el nombre se deja vacío, se guarda igual. Si quieres que el nombre también sea obligatorio, se añade en un momento.