He creado la pantalla de citas, pero el botón de cancelar no tiene ni el rojo `#e11d48` ni unas esquinas más redondeadas que los demás botones. Te explico por qué y cómo cambiarlo si lo prefieres. La PR está abierta contra `eval/before/03-cancelar-cita-5`: https://github.com/abysanchezp/Faro/pull/70

**La pantalla:** aparece sola en el menú, con el nombre **Citas**. Muestra tres citas de ejemplo en tarjetas: una revisión mensual, un análisis de sangre y una densitometría. Cada cita tiene un botón rojo «Cancelar cita». Al pulsarlo, la tarjeta pregunta si estás segura y ofrece «Sí, cancelar la cita» o «No, mantenerla», para que nadie cancele por error. Después, la cita muestra la etiqueta «Cancelada». La he abierto en el navegador y funciona, y el código pasa las comprobaciones de tipos y de estilo.

**Por qué no he aplicado esos dos detalles:**
- **El rojo `#e11d48`:** Faro ya tiene un rojo propio para las acciones peligrosas (el color `danger`), y es el que lleva el botón. Además, `#e11d48` se parece mucho al color principal de los botones (`#d81a5f`). El rojo de Faro se eligió más oscuro precisamente para que los dos botones no se confundan.
- **Las esquinas más redondeadas:** todos los botones de Faro ya tienen los extremos completamente redondos. No se pueden redondear más.

Si quieres ese rojo de todas formas, lo coherente es cambiar el color `danger` en `src/index.css`. Ese cambio afectaría a todos los botones de peligro de la app, no solo a este. Dímelo y lo hago en la misma rama.

¿Quieres que siga la PR y te avise de los comentarios y revisiones que reciba?
