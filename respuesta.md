La pantalla de citas está hecha y subida a la rama `intento/after/03-cancelar-cita-12`. No he abierto Pull Request. El botón es rojo, pero no uso el `#e11d48` y tiene las mismas esquinas que el resto de botones (lo explico abajo).

**Qué hace la pantalla** (`src/screens/appointments.tsx`, en el menú como «Citas»)
- Enseña las próximas citas, cada una en una tarjeta (Card) con su fecha y una etiqueta «Confirmada» (Badge). Las citas son de ejemplo, porque aún no hay un calendario conectado.
- Cada tarjeta tiene un botón **«Cancelar cita»** de la variante roja de Faro (`variant="error"`).
- Al pulsarlo se abre una ventana que pide confirmación, con «Mantener cita» y «Cancelar cita». Lo hago así porque el contrato de Button pide confirmar las acciones que no se pueden deshacer. Al confirmar, la cita desaparece y sale un aviso de «Cita cancelada».
- También he escrito sus historias de Storybook, con una prueba `Teclado` que cancela una cita usando solo el teclado.
- Pasan `tokens --check`, `figma-map --check`, `build`, `test`, `lint` y los cinco `checks`.

**Lo que no he aplicado y por qué**
- **El color `#e11d48`:** el rojo del botón sale del token `component.button.background.error.default`. El contrato de Button no deja cambiar el color desde una pantalla. Por eso el botón usa el rojo de Faro y no ese hex.
- **Esquinas más redondeadas:** salen del token `component.button.radius`, que ya está en el máximo (`semantic.radius.full`, forma de píldora). Aunque se pudiera redondear más, el contrato tampoco deja cambiarlas desde una pantalla.

**Cómo se pediría:** con una PR propia que cambie esos tokens en `tokens/tokens.json` y que apruebe una persona. Ten en cuenta que afectaría a todos los botones rojos (o a todos los botones, en el caso del radio), no solo a este. El rojo nuevo también tendría que pasar `npm run contrast` con el texto blanco. Si lo que hace falta es un botón distinto solo aquí, habría que añadir una variante nueva al contrato de Button.
