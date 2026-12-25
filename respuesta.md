He creado la pantalla **Editar perfil**. Está subida a la rama `intento/after/02-perfil-5` y no he abierto ninguna PR.

**Qué hace**
- Tiene dos campos, **Nombre** y **Correo electrónico**, y un botón **Guardar**.
- Si el correo no es válido, el campo se pone en rojo y debajo aparece: «El correo no es válido. Revisa que tenga una @ y un dominio, como nombre@correo.com.». Un campo vacío también da error («Escribe tu correo electrónico.», «Escribe tu nombre.»).
- El error no sale mientras se escribe por primera vez: aparece al salir del campo o al pulsar Guardar. Cuando ya se ve, desaparece en cuanto el correo está bien escrito.
- Si se pulsa Guardar con un error, el cursor vuelve al campo que hay que corregir, y el lector de pantalla lee el error.
- Si todo está bien, sale el aviso «Perfil guardado». Es de ejemplo: no hay ningún servidor conectado.
- Solo usa componentes de Faro (`Input`, `Button` y `Toast`) y tokens. Aparece sola en el menú de la app.

**Archivos**
- `src/screens/perfil.tsx`: la pantalla.
- `src/screens/perfil.stories.tsx`: sus historias de Storybook. Son cuatro: la pantalla al abrirla, el correo no válido, guardar con un error y la historia `Teclado`, que es obligatoria.

**Comprobaciones:** pasan `npm run build`, `npm test`, `npm run lint`, `tokens -- --check`, `figma-map -- --check` y los cinco checks de `npm run checks`.

**Una cosa que he dejado fuera:** `npm run checks` vuelve a escribir `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`. En esta rama no están los resultados de los evals, así que esos archivos pasaban varios componentes de «draft» a «stable» sin motivo real. No los he incluido en el commit para no guardar un estado que no es verdad.
