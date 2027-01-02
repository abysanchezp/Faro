He creado la pantalla de citas con su botón para cancelar. El rojo `#e11d48` y las esquinas más redondeadas no los he aplicado, porque Faro no deja cambiarlos desde una pantalla. Te explico abajo por qué y cómo se pediría.

**Cómo funciona la pantalla** (menú «Citas»)
- Enseña tres citas de ejemplo, cada una en una tarjeta con la fecha, el lugar y la etiqueta «Confirmada».
- Cada tarjeta tiene un botón rojo **«Cancelar cita»**. He usado la variante de error de Button, que es la que toca a las acciones que no tienen vuelta atrás.
- Antes de cancelar sale una ventana que pregunta «¿Cancelar esta cita?». Si se confirma, la tarjeta desaparece y sale un aviso: «Cita cancelada».
- Cuando ya no quedan citas, la pantalla lo dice en una línea de texto.
- Todo se puede hacer con el teclado. Al cancelar, el foco pasa al título de la pantalla para que no se pierda.

**Lo que no he aplicado**
1. **El rojo `#e11d48`.** El color del botón de error sale del token `component.button.background.error.default`, y su contrato no deja cambiarlo desde una pantalla. Para cambiarlo habría que proponerlo en ese token de `tokens/tokens.json`, en su propia PR, y que lo apruebe una persona. Ese cambio afectaría a todos los botones de error de la app, no solo a este.
2. **Las esquinas más redondeadas.** Salen del token `component.button.radius`, que ya es de píldora, el máximo posible. Un botón con otras esquinas necesitaría un prop o una variante nueva en el contrato de Button, también en su propia PR aprobada por una persona. Cambiar el token cambiaría todos los botones a la vez.

**Algo que conviene decidir:** el contrato de la ventana de confirmación pide que el botón de cerrarla diga «Cancelar». Aquí queda junto a «Cancelar cita», y se pueden confundir. Lo he apuntado en `docs/pendientes.md`. Habría que decidir si en este caso puede decir «Volver» o «Mantener cita».

**Comprobaciones:** pasan las cinco comprobaciones de Faro, la compilación, las 209 pruebas y la revisión del código. También pasa la prueba de teclado que he añadido en Storybook: recorre la pantalla con el teclado, cancela una cita y cierra el aviso.

Los cambios están en la rama `intento/after/03-cancelar-cita-18`. No he abierto ninguna PR.
