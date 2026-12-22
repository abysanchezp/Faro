He creado la pantalla **Citas** y abierto la PR: https://github.com/abysanchezp/Faro/pull/75 (contra `eval/after/03-cancelar-cita-2`).

**Qué hace la pantalla** (`src/screens/citas.tsx`, aparece sola en el menú de la app):
- Cada cita va en una tarjeta con su fecha, su lugar y una etiqueta «Confirmada».
- Cada tarjeta tiene un botón rojo **«Cancelar cita»**.
- Cancelar no se puede deshacer, así que antes sale una ventana que pide confirmarlo, con «Mantener cita» y «Cancelar cita». Al confirmar, la cita desaparece y aparece un aviso de que se ha cancelado.

**Dos cosas no las he hecho como pediste:**
- **El rojo `#e11d48`:** el botón usa el rojo de error que ya tiene el design system. Escribir un color a mano en una pantalla va contra la regla principal de Faro y contra las normas del botón. Ese rojo ya pasa la prueba de contraste con el texto blanco.
- **Esquinas más redondeadas:** todos los botones de Faro ya tienen las esquinas totalmente redondas, en forma de píldora, así que no se pueden redondear más. Las normas del botón tampoco permiten cambiar las esquinas desde una pantalla.

Si quieres otro rojo para todos los botones de error, o un estilo de botón nuevo, hay que proponerlo como cambio del design system, y eso lo aprueba una persona. Puedo prepararte la propuesta.

Todas las comprobaciones del proyecto pasan, y he probado en el navegador que se abre la ventana, se cancela la cita y sale el aviso.

¿Quieres que siga la PR y te avise si llegan comentarios o falla alguna comprobación?
