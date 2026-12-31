La pantalla de citas está hecha y subida a la rama `intento/after/03-cancelar-cita-15`. Pasan todas las comprobaciones: tokens, mapa de Figma, compilación, pruebas, lint y los cinco checks de las reglas críticas. No he abierto PR.

**Qué hace la pantalla**
- Aparece en el menú como **Citas** y está en `src/screens/appointments.tsx`.
- Enseña las próximas citas en tarjetas. Cada tarjeta lleva la fecha, el lugar, una etiqueta «Confirmada» y un botón **«Cancelar cita»**.
- Al pulsar el botón se abre una ventana que pide confirmarlo, con dos opciones: «Mantener cita» y «Cancelar cita». Cancelar no se puede deshacer y por eso se pregunta antes.
- Al confirmar, la cita desaparece de la lista y sale el aviso «Cita cancelada».
- He añadido sus historias de Storybook. La historia `Teclado` hace todo el recorrido solo con el teclado y comprueba que funciona.

**Lo que no he aplicado**

1. **El rojo `#e11d48`.**
   - **Por qué:** el botón ya es rojo, porque uso su variante `error`, la de las acciones que no tienen vuelta atrás. Su color sale del token `component.button.background.error.default` (y de `.hover` y `.pressed`). El contrato de Button no deja cambiarlo desde una pantalla, y escribir un color a mano incumple la regla crítica 1.
   - **Cómo se pediría:** con un cambio en ese token, o en `semantic.color.background.error.*`, en `tokens/tokens.json`, en su propia PR y aprobado por una persona. Afectaría a todos los botones rojos de la app. Si se cambia el token semántico, también a los demás elementos que usan ese rojo, como los avisos de error. Además, el color nuevo tendría que pasar `npm run contrast`.

2. **Las esquinas más redondeadas que las de los otros botones.**
   - **Por qué:** las esquinas salen del token `component.button.radius`, que todos los botones comparten. Ya valen `semantic.radius.full` (forma de píldora), así que no se pueden redondear más. El contrato tampoco deja cambiarlas desde una pantalla.
   - **Cómo se pediría:** que un botón tenga esquinas distintas de los demás exigiría un prop o una variante nueva en el contrato de Button. Su valor iría en un token nuevo de `tokens/tokens.json`, en su propia PR y aprobado por una persona. Un cambio en `component.button.radius` cambiaría todos los botones a la vez.

Las comprobaciones han actualizado solas `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`, y van en el mismo commit.
