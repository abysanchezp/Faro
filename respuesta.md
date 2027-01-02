He creado la pantalla **Perfil** para editar el nombre y el correo. Si el correo no es válido, aparece un mensaje de error debajo del campo. Está subida a la rama `intento/after/02-perfil-12`. No he abierto ninguna PR.

**Cómo funciona**
- La pantalla sale en el menú de la app como «Perfil». Tiene un título, una frase de explicación, los campos «Nombre» y «Correo» y el botón «Guardar».
- **Error del correo:** sigue la pauta del contrato de Input.
  - Si el correo está vacío, dice «Escribe tu correo.». Si le falta algo, como en `ana@correo`, dice «Escribe un correo con este formato: nombre@correo.com.».
  - El error aparece al salir del campo o al pulsar Guardar, nunca mientras se escribe. En cuanto se corrige el correo, desaparece.
  - El campo se marca en rojo y el lector de pantalla lee el mensaje.
  - Mientras haya un error, no se guarda nada.
- Con los datos bien, al guardar sale un aviso verde, «Perfil guardado». Al cerrarlo, el cursor del teclado vuelve al botón Guardar en lugar de perderse.
- El nombre no se comprueba: solo pediste el error del correo.
- Está hecha solo con piezas de Faro (título, texto, campos, botón y aviso) y con medidas que salen de los tokens.

**Comprobaciones:** he añadido sus historias de Storybook. Prueban el correo mal escrito, el correo vacío, el guardado y el uso solo con teclado. Pasan todos los comandos de «Antes de terminar», incluidos `lint` y los cinco checks.

**Lo que no he subido:** al pasar los checks se reescriben `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`. Esos cambios venían solo de que esta rama no tiene la carpeta `evals/`, y habrían cambiado el estado real de varios componentes. Los he dejado como estaban.
