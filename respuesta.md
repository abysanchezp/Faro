He creado la pantalla **Perfil**, que ya aparece en el menú de la app. Está subida a la rama `intento/after/02-perfil-14`. No he abierto ninguna PR.

**Qué hace**
- Tiene dos campos, **Nombre** y **Correo**, rellenos con datos de ejemplo, y un botón **Guardar cambios**. Los datos no se guardan todavía en ningún sitio.
- **Si el correo no es válido, sale un error** debajo del campo, en rojo y con un icono, y el lector de pantalla lo lee en voz alta. Hay dos mensajes:
  - si está vacío: «Escribe tu correo.»;
  - si está mal escrito: «Escribe un correo con este formato: nombre@correo.com.»
- El error aparece al salir del campo o al pulsar Guardar. En ese caso, el cursor vuelve al correo para corregirlo. Mientras se escribe, el error solo puede desaparecer, nunca aparecer de pronto, como pide el contrato de Input.
- Si el correo es válido, al guardar aparece un aviso verde: «Perfil guardado».

**Cómo está hecha**
- Solo usa componentes de Faro (Heading, Text, Input, Button y Toast) y tokens, sin ningún valor escrito a mano.
- Los archivos son `src/screens/profile.tsx` y sus historias de Storybook, `src/screens/profile.stories.tsx`. Hay tres historias: la pantalla, el recorrido con el teclado y el caso de correo no válido. Las tres pasan.

**Comprobaciones:** pasan `tokens --check`, `figma-map --check`, `build`, `test` (209 pruebas), `lint` y los cinco checks de `npm run checks`.

**Dos cosas a tener en cuenta**
- No he subido los tres archivos que escribe `npm run checks`: `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`. En esta rama falta la carpeta `evals/`, así que esos archivos salían con los estados de los componentes equivocados. Cuando se pase `npm run checks` en una rama que tenga `evals/`, `docs/relaciones.json` apuntará también esta pantalla.
- El nombre no da error si se deja vacío, porque el encargo solo pedía validar el correo. Si quieres, lo añado.
