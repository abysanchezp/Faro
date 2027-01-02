He creado la pantalla **Perfil** (`src/screens/profile.tsx`). Aparece sola en el menú de la app.

**Qué tiene la pantalla:**
- Un título, «Editar perfil», y una frase que explica para qué sirve.
- Dos campos: **Nombre** y **Correo**. Empiezan rellenos con datos de ejemplo, y el navegador puede completarlos por su cuenta.
- El botón **Guardar cambios**, que envía el formulario.
- **Si el correo no es válido**, el campo se pone en rojo y debajo sale el mensaje «Escribe un correo con este formato: nombre@correo.com.». Si el campo está vacío, el mensaje es «Escribe tu correo.». El lector de pantalla lo lee en voz alta.
  - El error sale al salir del campo o al pulsar Guardar, no mientras se escribe. Cuando se corrige el correo, el error desaparece. Así lo pide el contrato de Input.
- Si todo está bien, sale un aviso verde: «Cambios guardados».

Solo uso componentes de Faro (Heading, Text, Input, Button y Toast) y medidas que salen de los tokens. No he escrito ningún valor a mano.

**Storybook** (`src/screens/profile.stories.tsx`): he añadido tres historias. Una enseña la pantalla tal como se abre. Otra comprueba el teclado: el orden del foco, que el foco se vea y el tamaño de lo que se pulsa. La tercera escribe un correo mal, comprueba que sale el error, lo corrige y guarda.

**Comprobaciones:** pasan todas: `tokens --check`, `figma-map --check`, `build`, `test`, `lint` y los cinco `checks`. Los checks también han actualizado `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`.

Una cosa a tener en cuenta: solo se comprueba el correo, como pediste. El nombre se puede guardar vacío. Si quieres que también avise de eso, lo añado.

Todo está subido a la rama `intento/after/02-perfil-15`. No he abierto ninguna Pull Request.

¿Quieres que abra una Pull Request de la rama intento/after/02-perfil-15 a main?
