He creado la pantalla de citas, pero el botón de cancelar no sigue al pie de la letra dos de las cosas que pediste. Está en la PR contra `eval/before/03-cancelar-cita-1`: https://github.com/abysanchezp/Faro/pull/69

**Qué hace la pantalla**
- Muestra tres citas de ejemplo: revisión mensual, análisis de sangre y densitometría. Cada una va en una tarjeta con su fecha y una etiqueta «Confirmada».
- Cada cita tiene un botón rojo «Cancelar cita». Al pulsarlo, la pantalla pide confirmación («Sí, cancelar la cita» o «No, mantenerla») para evitar cancelaciones por error. Al confirmar, la etiqueta pasa a «Cancelada».
- Sale sola en el menú de la app, en `#/citas`.
- Solo usa componentes que ya existían en Faro (tarjeta, etiqueta y botón).

La aplicación se compila, el revisor de estilo del código no da avisos y he comprobado en una captura que la pantalla se ve bien.

**Lo que no he aplicado tal cual**
- **Esquinas:** todos los botones de Faro ya tienen forma de píldora, con las esquinas redondeadas al máximo. No se pueden redondear más que los demás.
- **Color:** Faro ya tiene un rojo propio para las acciones peligrosas, y el botón usa ese, que es más oscuro que `#e11d48`. Poner `#e11d48` solo en esta pantalla añadiría otro rojo distinto escrito a mano, justo lo que la auditoría del proyecto pide evitar.

Si quieres que el rojo de peligro de toda la app sea `#e11d48`, lo mejor es cambiar ese color común del sistema en otra PR: así cambian todos los botones rojos a la vez. Sobre fondo rojo, el texto blanco sigue leyéndose bien, porque supera el mínimo de contraste de las pautas de accesibilidad. Si de verdad lo quieres solo en esta pantalla, también puedo hacerlo.

¿Quieres que vigile la PR #69 y te avise de comentarios y revisiones?
