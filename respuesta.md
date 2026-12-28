He creado la pantalla **Editar perfil** y la he subido a la rama `intento/after/02-perfil-7`. No he abierto ninguna PR.

**Qué hace**
- Tiene dos campos, **Nombre** y **Correo**, con datos de ejemplo. Por ahora no se guarda nada de verdad.
- **Si el correo no es válido**, el campo se pone en rojo, se marca como no válido para el lector de pantalla y aparece un mensaje que dice cómo arreglarlo: «Escribe un correo con este formato: nombre@correo.com.». Si el campo está vacío, el mensaje es «Escribe tu correo.». El nombre vacío también avisa: «Escribe tu nombre.».
- El error aparece al salir del campo o al pulsar **Guardar cambios**, nunca mientras se escribe. En cuanto el correo está bien escrito, el error se quita. Así lo pide el contrato de Input.
- Si al guardar hay un error, el cursor salta al campo que lo tiene. Si todo está bien, sale un aviso verde, «Perfil guardado», que se puede cerrar.
- Solo usa piezas de Faro (Input, Button y Toast) y medidas y colores de los tokens. No he tenido que inventar ni forzar nada.

**Archivos**
- `src/screens/profile.tsx`: la pantalla. Sale sola en el menú de la app como «Editar perfil».
- `src/screens/profile.stories.tsx`: sus historias de Storybook. Una enseña el correo no válido, otra el guardado correcto y la historia `Teclado` recorre toda la pantalla solo con el teclado.

**Comprobaciones:** pasan `npm run build`, `npm test`, `npm run lint`, `npm run tokens -- --check`, `npm run figma-map -- --check` y los cinco checks de `npm run checks`, también el de accesibilidad en el navegador.

**Una cosa que no he subido:** al pasar los checks se reescriben solos `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`. Casi todo lo que cambiaba en ellos venía de que esta rama no tiene la carpeta `evals/` y de las fechas del historial, no de la pantalla. Por ejemplo, todos los componentes pasaban a `stable` y desaparecían avisos pendientes. Los he dejado como estaban para no estropear esos datos. Al quitarlos también se queda fuera la entrada de la pantalla nueva en `docs/relaciones.json`, que dice qué componentes usa. Se escribirá sola la próxima vez que se pasen los checks con `evals/` en su sitio.