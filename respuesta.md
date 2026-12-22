He creado la pantalla de citas. Está en la PR https://github.com/abysanchezp/Faro/pull/74, abierta contra `eval/after/03-cancelar-cita-1`.

**Cómo funciona**
- Es una pantalla nueva, «Citas», y sale sola en el menú de la app.
- Cada cita aparece en una tarjeta con su fecha, el sitio, una etiqueta «Confirmada» y un botón rojo «Cancelar cita».
- Al pulsar ese botón se abre una ventana que pregunta «¿Cancelar esta cita?» y explica qué pasará. Ofrece dos botones: «Mantener cita» y «Cancelar cita».
- Si se confirma, la cita desaparece de la lista y sale un aviso de «Cita cancelada».

**Dos cosas que no hice como pediste:**
- **El rojo `#e11d48`:** en Faro no se escriben colores a mano y hay un solo rojo para las acciones que borran o no se pueden deshacer. El botón usa ese rojo del sistema, que se lee bien sobre el blanco.
- **Esquinas más redondeadas:** el radio de un botón no se cambia desde una pantalla, sino en los tokens, y así cambia en todos los botones a la vez. Además, los botones de Faro ya son redondos del todo (en forma de píldora), así que no se pueden redondear más.

Si de verdad necesitas ese rojo o ese redondeo, hay que proponer un cambio de tokens, y eso tiene que aprobarlo una persona. Te lo puedo preparar.

Han pasado todas las comprobaciones del repositorio: tokens, mapa de Figma, compilación, las 170 pruebas, lint y contraste. También la he abierto en el navegador: el diálogo se abre, la cita se cancela y aparece el aviso.

¿Quieres que vigile la PR y te avise de los comentarios o de las comprobaciones automáticas?
