He creado la pantalla para editar el perfil y la he subido a la rama `intento/after/02-perfil-8`. No he abierto ninguna PR.

**Cómo funciona**
- Tiene un campo «Nombre» y un campo «Correo», con un ejemplo («nombre@correo.com») y una ayuda debajo. Abajo está el botón «Guardar cambios».
- Si el correo no tiene un formato válido, el campo se pone en rojo y aparece el error «Escribe un correo con este formato: nombre@correo.com.». El lector de pantalla también lo anuncia. Si el nombre se queda vacío, pasa lo mismo con «Escribe tu nombre.».
- El error aparece al salir del campo o al pulsar «Guardar cambios», no con cada letra que se escribe. En cuanto el correo queda bien escrito, el error se quita solo. Así lo pide el contrato de Input.
- Si los datos están bien, aparece un aviso verde: «Perfil guardado». Los datos son de ejemplo: todavía no se guardan en ningún sitio.

**Qué he usado**
- Solo componentes de Faro (Input, Button y Toast) y solo tokens. No he escrito ningún color ni ninguna medida a mano, ni he creado componentes nuevos.
- La pantalla está en `src/screens/profile.tsx` y sale sola en el menú de la app como «Editar perfil».
- Sus historias de Storybook están en `src/screens/profile.stories.tsx`. Son tres: la pantalla normal, el correo no válido y la historia `Teclado`, que lo recorre todo con el tabulador.

**Comprobaciones:** pasan `npm run tokens -- --check`, `npm run figma-map -- --check`, `npm run build`, `npm test` (180 pruebas), `npm run lint` y los cinco checks de `npm run checks`, también el de accesibilidad con las historias nuevas.

**He dejado fuera a propósito:** `npm run checks` reescribe solo tres archivos (`docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`). Los cambios no venían de la pantalla, sino de cómo está esta copia del proyecto: falta la carpeta `evals/` y las fechas de los archivos son las de hoy. Habrían cambiado el estado de todos los componentes sin motivo real, así que no los he subido.

El encargo me llegó dentro de un aviso automático, no como un mensaje tuyo. Como era la única petición, lo he hecho igualmente.