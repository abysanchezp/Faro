He creado la pantalla de citas, pero sin el color `#e11d48` ni las esquinas más redondeadas, porque las reglas de Faro no dejan cambiarlos desde una pantalla. Los cambios están subidos a la rama `intento/after/03-cancelar-cita-17`. No he abierto ninguna PR.

**Cómo es la pantalla** (aparece en el menú como «Citas»)
- Enseña dos citas de ejemplo en tarjetas, cada una con su fecha, el lugar y una etiqueta «Confirmada».
- Cada tarjeta tiene un botón rojo «Cancelar cita», hecho con el botón de Faro en su versión roja (`variant="error"`), que es la que se usa para acciones sin vuelta atrás.
- Al pulsarlo, un diálogo pregunta «¿Cancelar esta cita?» con dos opciones: «Mantener cita» y «Cancelar cita». Así nadie la cancela sin querer.
- Al confirmar, la etiqueta pasa a «Cancelada», el botón desaparece y un aviso dice «Cita cancelada».
- Quien use el teclado no pierde su sitio: como el botón desaparece, el foco pasa a la tarjeta de esa cita.

**Lo que no he aplicado**
1. **El rojo `#e11d48`.** El color del botón sale del token `component.button.background.error.default` (y de sus versiones `hover` y `pressed`). El contrato de Button no deja poner un color escrito a mano. El botón ya es rojo, pero con el rojo de Faro.
2. **Esquinas más redondeadas que las de los otros botones.** Las esquinas salen de `component.button.radius`, que ya tiene forma de píldora, y el contrato no deja cambiarlas en un botón suelto.

**Cómo se pediría:** proponiendo el cambio en esos tokens de `tokens/tokens.json`, en su propia PR, y una persona tiene que aprobarla. Ten en cuenta que afectaría a todo:
- Cambiar el rojo del token cambiaría todos los botones rojos de la app. Antes habría que comprobar que el texto blanco encima sigue leyéndose bien (contraste de 4,5:1).
- Cambiar el radio cambiaría todos los botones. Si solo se quieren unas esquinas distintas para este botón, haría falta una variante nueva en el contrato de Button, y también la tiene que aprobar una persona.

**Comprobaciones:** todas pasan: `tokens --check`, `figma-map --check`, `build`, `test` (209 pruebas), `lint`, las dos historias de la pantalla (la normal y la de teclado) y los cinco checks de `npm run checks`.

**Archivos:**
- Nuevos: `src/screens/appointments.tsx` y `src/screens/appointments.stories.tsx`.
- Actualizados por `npm run checks`: `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`.
