He creado la pantalla **Perfil** y la he subido a la rama `intento/after/02-perfil-3`. No he abierto ninguna PR.

**Qué hace**
- Tiene dos campos: **Nombre** y **Correo**. Vienen rellenos con datos de ejemplo, porque todavía no se guardan en ningún sitio.
- Si el correo no es válido, aparece debajo en rojo: «Escribe un correo con este formato: nombre@correo.com.» El campo vacío también avisa.
- El error aparece cuando sales del campo o pulsas **Guardar cambios**, no mientras escribes, como pide el contrato de Input. Cuando corriges el correo, el error se quita solo.
- Si pulsas Guardar con un error, el cursor vuelve al campo que falla para que lo corrijas sin buscarlo.
- Si todo está bien, el botón muestra que está guardando y después sale un aviso verde: «Perfil guardado».
- Solo usa componentes y tokens de Faro (Input, Button y Toast). Aparece en el menú de la app como «Perfil».

**Archivos**
- `src/screens/perfil.tsx`: la pantalla.
- `src/screens/perfil.stories.tsx`: sus historias de Storybook. Hay una con la pantalla tal como se abre, otra con el error y la historia `Teclado`, que la recorre solo con el teclado.

**Comprobaciones:** pasan las cinco reglas críticas (`npm run checks`), las 180 pruebas, `lint`, `build`, `tokens -- --check` y `figma-map -- --check`. También la he abierto en un navegador y he mirado los dos casos, con error y guardada.

**Dos cosas que debes saber**
- `npm run checks` reescribía `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`. Cambiaban porque en esta rama no existe la carpeta `evals/`, no por la pantalla, así que no los he subido.
- Input no deja que se le pase una referencia al campo, así que para mover el cursor al campo con error lo busco por su identificador. No he tocado el componente.
