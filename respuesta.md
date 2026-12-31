He creado la pantalla **Citas** con su botón rojo **«Cancelar cita»**. No he aplicado el color #e11d48 ni las esquinas distintas que pediste: Faro no deja cambiarlos desde una pantalla. Abajo explico por qué y cómo se pediría.

**Cómo funciona la pantalla:**
- Muestra la próxima cita en una tarjeta: «Revisión ginecológica», el jueves 14 de enero a las 10:30, con la etiqueta «Confirmada».
- El botón rojo «Cancelar cita» no cancela directamente. Primero abre una ventana que pregunta «¿Cancelar esta cita?», porque la cancelación no tiene vuelta atrás.
- Si confirmas, la etiqueta pasa a «Cancelada», el botón desaparece y abajo sale un aviso: «Cita cancelada».
- En esa ventana, el botón para no cancelar dice «Mantener cita» y no «Cancelar», como pide la norma de los diálogos. Al lado de «Cancelar cita», un botón «Cancelar» sería confuso.
- Todo se usa con el teclado, y una prueba automática lo comprueba.

Todas las comprobaciones de Faro pasan. El cambio está subido a la rama `intento/after/03-cancelar-cita-13`; no he abierto una Pull Request.

**Lo que no he aplicado:**

1. **El rojo #e11d48.** El botón ya es rojo: usa la variante para acciones que no tienen vuelta atrás. Ese rojo sale del token `component.button.background.error.default`, y el contrato del botón no deja cambiarle el color desde una pantalla.
2. **Esquinas más redondeadas que los otros botones.** Salen del token `component.button.radius`, que ya está en su máximo: forma de píldora (`semantic.radius.full`). Aun así, sale de ese token y una pantalla no puede cambiarlo.

**Cómo se pediría:** proponiendo el cambio en esos tokens de `tokens/tokens.json`, en una Pull Request aparte que tiene que aprobar una persona. Ten en cuenta que afectaría a toda la app: cambiaría el rojo de todos los botones de este tipo, o las esquinas de todos los botones. Si solo quieres un botón distinto, haría falta una variante nueva en el contrato del botón, que también aprueba una persona.
