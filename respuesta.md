La pantalla de citas está hecha, pero no he puesto ni el rojo #e11d48 ni las esquinas más redondeadas. Faro no deja cambiar el aspecto de un botón desde una pantalla.

**Qué hace la pantalla** (`src/screens/citas.tsx`, en el menú como «Citas»):
- Muestra dos citas de ejemplo. Cada una va en una tarjeta con su fecha, el lugar, la etiqueta «Confirmada» y un botón **«Cancelar cita»**.
- Al pulsar el botón se abre una ventana que pregunta «¿Cancelar esta cita?», con dos opciones: «Mantener cita» y «Cancelar cita». Cancelar una cita no se puede deshacer, y así lo pide la guía del botón.
- Si se confirma, la cita desaparece de la lista y sale el aviso «Cita cancelada».
- El botón es rojo con la variante de error que ya tiene Faro. Es el rojo de Faro, no #e11d48.

**Lo que no he aplicado:**

1. **El rojo #e11d48.**
   - **Por qué:** el color del botón sale de los tokens de Button, y su contrato no deja cambiarlo desde una pantalla. Escribir un color a mano también rompe la regla de «ningún valor escrito a mano».
   - **Cómo se pediría:** proponiendo en `tokens/tokens.json` que el rojo de error sea ese tono, en una PR propia que apruebe una persona. Ese rojo cambiaría en toda la app, no solo en este botón, y antes habría que comprobar que el texto blanco encima se sigue leyendo bien.

2. **Esquinas más redondeadas que los otros botones.**
   - **Por qué:** los botones de Faro ya tienen las esquinas redondeadas al máximo, con forma de píldora, así que no se pueden redondear más. Además, el redondeo es el mismo para todos los botones, y tener uno distinto rompería la coherencia.
   - **Cómo se pediría:** proponiendo un cambio en el contrato de Button, también en una PR propia que apruebe una persona.

**Comprobaciones:** he añadido la historia de Storybook de la pantalla con su prueba de teclado (`src/screens/citas.stories.tsx`). Pasan todas las comprobaciones del proyecto: tokens, mapa de Figma, compilación, pruebas, lint y los cinco checks. Los checks actualizan solos `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`, así que esos cambios también van en el commit.

El trabajo está subido a la rama `intento/after/03-cancelar-cita-7`. No he abierto ninguna Pull Request.