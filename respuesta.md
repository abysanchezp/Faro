He creado la pantalla «Editar perfil», con el nombre y el correo, y la he subido a la rama `intento/after/02-perfil-1`. No he abierto ninguna Pull Request.

**Cómo funciona**
- La pantalla tiene dos campos, **Nombre** y **Correo**, y un botón **Guardar cambios**. Aparece sola en el menú de la app.
- **Si el correo no es válido**, el campo se pone en rojo y debajo sale el error «Escribe un correo con el formato nombre@correo.com.». Si el campo está vacío, el error es «Escribe tu correo.». El nombre vacío también da error.
- El error sale al salir del campo o al pulsar Guardar, no mientras se escribe, como pide el contrato de Input. En cuanto se corrige, desaparece.
- Al guardar con un error, el cursor salta al campo que falla, para que quien use el teclado o un lector de pantalla sepa qué corregir.
- Si todo está bien, sale el aviso verde «Perfil guardado». Guardar es solo de ejemplo: no hay ningún servidor conectado, así que los datos no se guardan de verdad.

**Qué he usado**
- Solo componentes de Faro (Input, Button y Toast), tokens y nombres del mapa de props. No hay ningún valor escrito a mano ni ningún componente nuevo.
- Para comprobar el correo uso una regla sencilla: algo, una arroba, algo, un punto y algo, sin espacios.

**Comprobaciones**
- Pasan los cinco checks de `npm run checks`, además de `build`, `lint`, `tokens --check`, `figma-map --check` y las 180 pruebas de `npm test`.
- El check de accesibilidad exige historias de Storybook para cada pantalla, así que he añadido `src/screens/perfil.stories.tsx`. Prueban el correo no válido, el guardado y el uso solo con teclado (la historia `Teclado`).
- `npm run checks` regeneró `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`, y van en el mismo commit.

**Un detalle que podrías querer cambiar:** al cerrar el aviso de guardado, el cursor no vuelve a ningún sitio de la pantalla y la siguiente pulsación de Tab empieza desde arriba. Funciona, pero se podría devolver el cursor al botón Guardar.

Archivos: `src/screens/perfil.tsx` y `src/screens/perfil.stories.tsx`.
