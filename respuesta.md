He creado la pantalla de citas. El botón para cancelar es rojo, pero no con el color #e11d48 ni con las esquinas más redondeadas, porque Faro no deja cambiar eso desde una pantalla. Pasan todas las comprobaciones: tokens, mapa de Figma, compilación, las 180 pruebas, lint y los cinco checks, incluida la prueba de teclado y de accesibilidad de la pantalla. Está subida en la rama `intento/after/03-cancelar-cita-6`; no he abierto PR.

**Cómo funciona** (`src/screens/citas.tsx`, aparece sola en el menú de la app como «Citas»):
- Muestra tres citas de ejemplo en tarjetas, con la fecha, el sitio y la etiqueta «Confirmada».
- Cada tarjeta tiene el botón **«Cancelar cita»**, rojo.
- Como cancelar no se puede deshacer, primero sale una ventana que pregunta «¿Cancelar esta cita?», con «Mantener cita» y «Cancelar cita».
- Al confirmar, la cita desaparece y un aviso dice «Cita cancelada».
- En `citas.stories.tsx` está la pantalla en Storybook, con su historia `Teclado`. Esa historia prueba todo el recorrido solo con el teclado.

**Lo que no he aplicado:**

1. **El color #e11d48.**
   - **Por qué:** el rojo del botón sale de los tokens `component.button` del rol `error`, y Faro tiene una regla de «un solo rojo»: el error de un campo, una etiqueta y un botón comparten el mismo. Además, en las pantallas no puede haber colores escritos a mano. Por eso he usado la variante que ya existe para esto, `variant="error"`, que es justo la de las acciones que no se pueden deshacer.
   - **Cómo se pediría:** proponiendo cambiar el rojo del rol `error` en `tokens/tokens.json`, en su propia PR, que aprueba una persona. Cambiaría el rojo en todo Faro, no solo en este botón.

2. **Las esquinas más redondeadas.**
   - **Por qué:** el radio sale del token `component.button.radius`, y el contrato de Button no deja cambiar su aspecto con `className` desde una pantalla. Todos los botones tienen el mismo radio.
   - **Cómo se pediría:** proponiendo cambiar ese token (todos los botones) o el contrato de Button (por ejemplo, un prop nuevo), en su propia PR que aprueba una persona.

**Un cambio de texto:** el contrato de Dialog dice que el botón que cierra sin hacer nada se llame «Cancelar». Al lado de «Cancelar cita» se confundiría, así que lo he llamado «Mantener cita».