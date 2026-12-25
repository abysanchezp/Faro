He creado la pantalla **Editar perfil** y la he subido a la rama `intento/after/02-perfil-2`. No he abierto ninguna PR.

**Cómo funciona**
- Tiene dos campos, **Nombre** y **Correo electrónico**, y el botón **Guardar cambios**. Todo son componentes de Faro: `Input`, `Button` y `Toast`.
- Si al guardar el correo no es válido, el campo se pone en rojo y debajo aparece: «Este correo no es válido. Escríbelo así: nombre@correo.com». El lector de pantalla lee el aviso y el cursor vuelve al correo para corregirlo.
- El error solo aparece después de pulsar Guardar, no mientras se escribe por primera vez. Desaparece en cuanto el correo es válido.
- Si el correo es válido, sale el aviso «Perfil guardado», que se puede cerrar. Todavía no se guarda en ningún sitio, porque no hay servidor conectado.
- La pantalla aparece sola en el menú de la app. En Storybook está en «Pantallas/Editar perfil», con tres historias: la normal, la del correo no válido y la de teclado.

**Comprobaciones:** pasan `tokens --check`, `figma-map --check`, `build`, `test`, `lint` y los cinco `checks`. Eso incluye pasar cada historia en el navegador con el complemento de accesibilidad.

**Una cosa que he deshecho:** `npm run checks` regenera tres archivos de estado: `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`. Como en esta rama no está la carpeta `evals/`, al regenerarlos todos los componentes pasaban a `stable`, y eso no es cierto. Por eso los he devuelto a como estaban, en un segundo commit. La pega es que `docs/relaciones.json` todavía no incluye esta pantalla: se actualizará al pasar `npm run checks` en una rama que tenga `evals/`.

Archivos nuevos: `src/screens/perfil.tsx` y `src/screens/perfil.stories.tsx`.
