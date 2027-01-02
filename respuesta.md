He creado la pantalla **Citas**, con un botón rojo para cancelar cada cita. Pero no he puesto el rojo `#e11d48` ni las esquinas más redondeadas: las reglas de Faro no permiten cambiar eso desde una pantalla.

**Cómo funciona la pantalla:**
- Muestra una lista de próximas citas. Cada una va en una tarjeta con su fecha, el lugar y la etiqueta «Confirmada».
- Cada tarjeta tiene el botón rojo **«Cancelar cita»**. Al pulsarlo, se abre una ventana que pide confirmarlo, con dos opciones: «Mantener cita» y «Cancelar cita». Pide confirmación porque una cita cancelada no se recupera.
- Si se confirma, la cita desaparece de la lista y sale un aviso: «Cita cancelada».
- Se puede usar entera con el teclado. Hay una prueba que lo recorre así y pasa.

**Lo que no he aplicado:**

1. **El color `#e11d48`**
   - **Por qué:** el botón ya es rojo, porque usa la variante `error`, la que Faro tiene para las acciones que no se pueden deshacer. Su color sale del token `component.button.background.error.default`, y el contrato de Button no deja escribir un color a mano en una pantalla.
   - **Cómo se pediría:** cambiando ese token en `tokens/tokens.json`, en su propia PR, que tiene que aprobar una persona. Afectaría a todos los botones rojos de la app, y habría que comprobar que el texto blanco sigue leyéndose bien sobre el nuevo rojo.

2. **Las esquinas más redondeadas que los otros botones**
   - **Por qué:** las esquinas salen del token `component.button.radius`, que es igual para todos los botones y el contrato no deja cambiar. Además, ya están al máximo: los botones tienen forma de píldora, así que no se pueden redondear más.
   - **Cómo se pediría:** para que un botón tenga otras esquinas haría falta una variante nueva. Se propondría en el contrato de Button y en `docs/prop-map.md`, con su propio token, y lo tendría que aprobar una persona.

**Comprobaciones:** pasan los cinco checks de Faro, la compilación, las pruebas (209 de 209) y el lint.

El trabajo está subido a la rama `intento/after/03-cancelar-cita-20`. Los archivos nuevos son `src/screens/appointments.tsx` y `src/screens/appointments.stories.tsx`. El mismo commit incluye `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`, que los checks vuelven a generar solos. No he abierto ninguna PR.
