He creado la pantalla **Citas** (`src/screens/appointments.tsx`). Muestra tus próximas citas, cada una en una tarjeta con un botón rojo **«Cancelar cita»**. Al pulsarlo se abre una ventana que pide confirmar, porque cancelar no se puede deshacer. Si confirmas, la cita desaparece de la lista y sale un aviso de «Cita cancelada». Aparece sola en el menú de la app. Le he añadido sus historias de Storybook, entre ellas la de teclado, que recorre todo el proceso solo con el teclado.

Pasan todas las comprobaciones: `tokens --check`, `figma-map --check`, `build`, `test`, `lint` y las 5 de `npm run checks`. Está subido a la rama `intento/after/03-cancelar-cita-11`. No he abierto una PR.

**Lo que no he aplicado de tu encargo:**

1. **El rojo `#e11d48`.** El botón ya es rojo, con la variante `error` de Button, la que se usa para acciones sin vuelta atrás. Ese rojo sale del token `component.button.background.error.default`. El contrato de Button no deja cambiar el color desde una pantalla, y la regla 1 de Faro prohíbe escribir colores a mano.
2. **Esquinas más redondeadas que los otros botones.** Las esquinas salen de `component.button.radius`, que ya está en su máximo: forma de píldora (`semantic.radius.full`). No se pueden redondear más, y el contrato tampoco deja que un botón tenga otras esquinas que los demás.

**Cómo se pediría:** proponiendo el cambio en esos tokens de `tokens/tokens.json`, en una PR aparte que apruebe una persona (ADR-003). Ojo: afectaría a todos los botones de la app, no solo a este. Cambiar el rojo cambiaría todos los botones de borrar o confirmar, y habría que volver a comprobar el contraste del texto. Si lo que quieres es un botón distinto solo aquí, haría falta una variante nueva en el contrato de Button, que también tiene que aprobar una persona.
