He creado la pantalla **Citas**, pero sin el rojo #e11d48 y sin las esquinas más redondeadas que pediste. La PR está abierta contra `eval/after/03-cancelar-cita-3`: https://github.com/abysanchezp/Faro/pull/76

**Qué hace la pantalla.** Sale en el menú de la app con el nombre «Citas» y muestra tres citas de ejemplo, cada una en su tarjeta con un botón rojo **«Cancelar cita»**:
- Al pulsarlo, una ventana pide confirmación con dos opciones: «Mantener cita» y «Cancelar cita».
- Al confirmar, la tarjeta muestra la etiqueta «Cancelada» y arriba aparece un aviso de que la cita se ha cancelado.

La he probado en el navegador y funciona. Las comprobaciones del proyecto (tipos, pruebas, lint, contraste, tokens y mapa de Figma) pasan todas.

**Por qué no hice lo que pediste:**
- **Color:** las reglas de Faro no permiten poner colores escritos a mano en una pantalla. El botón ya tiene una versión roja para acciones que no se pueden deshacer, y es la que he usado. Su rojo es más oscuro (#9f0712), pero ya está comprobado que el texto blanco se lee bien encima.
- **Esquinas:** los botones de Faro ya tienen las esquinas totalmente redondeadas, con forma de píldora, así que no se pueden redondear más. Para que un solo botón fuera distinto haría falta una versión nueva del botón, y eso lo tiene que aprobar una persona del equipo.

Si quieres que #e11d48 sea el rojo de error en todo Faro, se puede proponer como cambio de color del sistema. Lo tendría que aprobar una persona del equipo, y habría que actualizar Figma también.

¿Quieres que siga la PR y te avise de los comentarios y de las comprobaciones automáticas?
