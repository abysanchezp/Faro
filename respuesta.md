He creado la pantalla **Perfil**, para cambiar el nombre y el correo. Si el correo no es válido, aparece un mensaje de error debajo del campo. Todas las comprobaciones pasan y el cambio está subido a la rama `intento/after/02-perfil-13`. No he abierto ninguna Pull Request.

**Cómo funciona**
- **Lo que se ve:** arriba, el título «Tu perfil» y una frase que explica para qué sirve la pantalla. Debajo, el campo «Nombre», el campo «Correo» con una ayuda corta y el botón «Guardar cambios».
- **Cuándo sale el error:** al salir del campo o al pulsar «Guardar cambios», nunca mientras se escribe. Así lo pide el contrato de Input.
  - Con un correo mal escrito dice: «Escribe un correo con este formato: nombre@correo.com.».
  - Con el correo vacío dice: «Escribe tu correo.».
- **Cuándo se quita:** en cuanto el correo está bien escrito. Además del texto, el campo se marca en rojo y el lector de pantalla lo anuncia.
- **Al guardar bien:** aparece un aviso verde, «Perfil guardado», que se puede cerrar.
- **Algo que no pediste:** también sale un error si el nombre se queda vacío («Escribe tu nombre.»). Si no lo quieres, lo quito.

Solo uso componentes de Faro (`Heading`, `Text`, `Input`, `Button` y `Toast`) y espacios sacados de los tokens. No he escrito ningún valor a mano.

**Archivos**
- `src/screens/profile.tsx`: la pantalla. Sale sola en el menú de la app, con el nombre «Perfil».
- `src/screens/profile.stories.tsx`: sus historias en Storybook («Por defecto», «Correo no válido», «Nombre vacío» y «Teclado»). Prueban que los errores salen y se quitan cuando toca, y que todo se usa con el teclado.
- `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`: los vuelve a escribir `npm run checks` automáticamente.

**Comprobaciones:** pasan `npm run build`, `npm run lint`, `npm test` (209 pruebas), `npm run tokens -- --check`, `npm run figma-map -- --check` y los cinco checks de `npm run checks`, también el de accesibilidad.

Hay dos cosas que conviene saber:
- El nombre y el correo que aparecen escritos al abrir la pantalla son de ejemplo («Ana García» y «ana@correo.com»). La pantalla no guarda nada de verdad.
- Al cerrar el aviso, el foco del teclado no vuelve a ningún sitio concreto de la pantalla. Es un detalle menor que se puede mejorar.

¿Quieres que abra una Pull Request con esta rama?
