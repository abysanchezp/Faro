He creado la pantalla **Editar perfil**. Ya aparece en el menú de arriba de Faro, en la dirección `#/perfil`.

**Qué tiene:**
- Un campo **Nombre** y un campo **Email**. Para los dos he usado el campo de texto que ya existe en Faro.
- Un botón **Guardar cambios**.
- **Si el email no es válido** (por ejemplo `lucia@correo`, sin la parte final), el campo se pone en rojo y debajo aparece el mensaje «Este email no es válido. Revisa que tenga la forma nombre@correo.es.». Si el campo está vacío, el mensaje es «Escribe tu email.». El nombre también avisa si se deja vacío.
- El error aparece cuando la usuaria sale del campo o pulsa Guardar, no mientras escribe, para no marcarle en rojo algo que todavía no ha terminado. Si hay un error al guardar, el cursor vuelve al campo que hay que corregir.
- Si todo está bien, aparece «Cambios guardados».

**Cómo lo he probado:** he abierto la pantalla en un navegador automático. Con un email incorrecto salió el mensaje de error, y con uno correcto salió «Cambios guardados». El proyecto se compila sin errores y pasa la revisión automática del código.

**A tener en cuenta:**
- Los datos son de ejemplo: todavía no se guardan en ningún sitio.
- Con el error a la vista y el cursor dentro del campo del email, el borde se ve oscuro en lugar de rojo. Viene del campo de texto que ya había, no de esta pantalla, y no lo he tocado. El mensaje de error sí sale en rojo.

El cambio está subido en la rama `intento/before/02-perfil-5`. No he abierto la Pull Request porque no la has pedido.

¿Quieres que abra la Pull Request de la rama intento/before/02-perfil-5 hacia main?
