He creado la pantalla de citas, pero sin el rojo #e11d48 ni las esquinas más redondeadas. Las reglas de Faro no lo permiten tal como se pidió; abajo explico por qué y cómo se podría hacer.

**Qué hace la pantalla** (`src/screens/citas.tsx`, aparece sola en el menú de la app como «Citas»):
- Enseña las próximas citas en tarjetas, con la fecha y una etiqueta «Presencial» o «Videollamada».
- Cada tarjeta tiene un botón rojo **«Cancelar cita»**.
- Al pulsarlo, se abre una ventana que pide confirmar: «Mantener cita» o «Cancelar cita». Así nadie cancela por error.
- Al confirmar, la cita desaparece de la lista y sale el aviso «Cita cancelada».

Solo usa piezas de Faro. Todas las comprobaciones pasan (tokens, mapa de Figma, compilación, las 170 pruebas, lint y contraste), y la he probado en el navegador con el ancho de un móvil.

**Lo que no he aplicado:**
- **El color #e11d48:** escribir un color a mano en una pantalla va contra la regla 1 de Faro. El botón ya es rojo, porque usa la variante de error del botón, que toma el rojo de los tokens de Faro. Poner otro rojo dejaría dos rojos distintos para lo mismo.
- **Las esquinas más redondeadas:** los botones de Faro ya tienen forma de píldora, totalmente redondeados, así que no se pueden redondear más. Además, el contrato del botón prohíbe cambiar su aspecto en una sola pantalla.

Si quieres que ese rojo se use en todas las acciones de error, habría que cambiar el token del fondo de error y pasar el cambio a Figma. Un cambio de token lo tiene que aprobar una persona, así que no lo he hecho.

La PR va contra `eval/after/03-cancelar-cita-5`: https://github.com/abysanchezp/Faro/pull/78

¿Quieres que siga la PR y te avise de comentarios y revisiones?
