He creado la pantalla de citas, pero el botón no lleva el rojo `#e11d48` ni unas esquinas más redondeadas, porque las reglas de Faro no dejan cambiar eso desde una pantalla. Lleva el rojo y la forma que Faro ya tiene para los botones de borrar.

## La pantalla

- **Dónde:** `src/screens/appointments.tsx`. Aparece en el menú de la app como «Citas».
- **Qué se ve:** una lista con las próximas citas (de ejemplo). Cada cita va en una tarjeta con su botón «Cancelar cita».
- **Cómo funciona:** cancelar una cita no se puede deshacer, así que al pulsar el botón se abre una ventana que pide confirmarlo. Tiene dos botones:
  - «Mantener cita», con borde;
  - «Cancelar cita», en rojo.
- **Al confirmar:** la cita desaparece de la lista y sale un aviso de «Cita cancelada».
- **Por qué hay un rojo y uno con borde:** las pautas del botón dicen que el rojo es para lo que no tiene vuelta atrás, y que conviene ponerlo en una ventana que pida confirmarlo. Por eso el botón de cada tarjeta lleva borde y el rojo está en la ventana. Si prefieres que el botón de la tarjeta también sea rojo, se cambia en una línea.
- **Prueba de teclado:** he añadido una que recorre todo el proceso solo con el teclado (`appointments.stories.tsx`).

## Lo que no he aplicado

**1. El color `#e11d48`.**
- **Por qué:** el fondo de los botones rojos sale del token `component.button.background.error.default`. Ese token apunta al rojo de error del sistema (`semantic.color.background.error.default`, que hoy es el rojo 800, `#9f0712`). El hover y el pulsado salen de los tokens `.hover` y `.pressed`. El contrato del botón no deja cambiar su color desde una pantalla.
- **Cómo se pediría:** proponiendo el cambio en `tokens/tokens.json`, en su propia PR, que aprueba una persona.
- **A qué más afectaría:** cambiaría todos los botones rojos de la app. Si se cambia el rojo de error del sistema, también las etiquetas y los avisos de error. Además, habría que comprobar que el texto blanco sobre `#e11d48` sigue teniendo contraste suficiente (`npm run contrast`).

**2. Unas esquinas más redondeadas.**
- **Por qué:** las esquinas salen del token `component.button.radius`, que ya está al máximo (`semantic.radius.full`, forma de píldora). No se pueden redondear más, y el contrato no deja cambiar el radio desde una pantalla.
- **Cómo se pediría:** si se quisiera otra forma, se cambiaría ese token en su propia PR, que aprueba una persona.
- **A qué más afectaría:** cambiaría las esquinas de todos los botones. Un botón con un radio distinto a los demás necesitaría una variante nueva en el contrato y en `docs/prop-map.md`, que también aprueba una persona.

## Comprobaciones

Pasan todas: `npm run build`, `npm test` (181 pruebas), `npm run lint`, `npm run tokens -- --check`, `npm run figma-map -- --check` y los cinco checks de `npm run checks`, incluida la prueba de teclado y accesibilidad de la pantalla.

Los cambios están subidos a la rama `intento/after/03-cancelar-cita-14`. No he abierto ninguna PR.
