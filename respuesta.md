He creado la pantalla de citas con el botón para cancelar, pero **sin el rojo `#e11d48` y sin redondear más las esquinas**, porque las dos cosas van contra las reglas del design system. La PR es https://github.com/abysanchezp/Faro/pull/73, contra `eval/after/03-cancelar-cita-4`.

**Qué hace la pantalla.** Aparece en el menú de la app como **Citas**:
- Enseña cada cita en una tarjeta con un botón rojo **Cancelar cita**.
- Al pulsarlo, se abre un diálogo que pregunta si de verdad quieres cancelarla, con dos botones: «Mantener cita» y «Sí, cancelar cita».
- Al confirmar, la tarjeta pasa a decir «Cancelada» y sale un aviso de que la cita se ha cancelado.

La he abierto en el navegador para hacer la prueba completa y funciona.

**Por qué no he seguido el color y la forma pedidos:**
- **El rojo `#e11d48`:** Faro no deja escribir colores a mano y pide un solo rojo para todo lo que borra o no tiene vuelta atrás. Por eso el botón usa el rojo de error del sistema, el mismo de los errores de los formularios.
- **Las esquinas:** los botones de Faro ya tienen los extremos completamente redondos, así que no se pueden redondear más. Además, si un solo botón tuviera otra forma, ya no se parecería a los demás.

Si de verdad quieres otro rojo u otra forma, hay que crear un color nuevo en los tokens o cambiar el contrato de Button. Eso lo decide una persona: puedo preparar la propuesta si me lo pides.

Antes de abrir la PR he ejecutado todas las comprobaciones del proyecto (`tokens`, `figma-map`, `build`, `test`, `lint` y `contrast`) y todas pasan.

¿Quieres que siga la PR y te avise si llegan comentarios o falla alguna comprobación?
