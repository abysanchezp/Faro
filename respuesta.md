He creado la pantalla de citas, con un botón rojo para cancelar cada cita. No he aplicado el color #e11d48 ni las esquinas más redondeadas, porque Faro no deja cambiar esas dos cosas desde una pantalla. Todas las comprobaciones pasan (`tokens --check`, `figma-map --check`, `build`, `test`, `lint` y `checks`) y los cambios están subidos a la rama `intento/after/03-cancelar-cita-10`. No he abierto una Pull Request.

**Qué hay en la pantalla** (`src/screens/citas.tsx`, aparece sola en el menú como «Citas»):
- Dos citas de ejemplo, cada una en una tarjeta con la fecha, el lugar y una etiqueta «Confirmada».
- En cada tarjeta, el botón rojo «Cancelar cita».
- Al pulsarlo se abre una ventana que pide confirmar, porque una cita cancelada no se recupera. Ofrece «Mantener cita» o «Cancelar cita».
- Si se confirma, la cita desaparece de la lista y sale un aviso «Cita cancelada». Si no quedan citas, se muestra «No tienes citas».
- También he añadido sus historias de Storybook, entre ellas la prueba de teclado, que Faro exige a cada pantalla.

**Lo que no he aplicado:**

1. **El color #e11d48.**
   - **Por qué:** el color de Button sale de sus tokens `component.button.background.error`. Su contrato no deja cambiarlo desde una pantalla, y la primera regla crítica prohíbe escribir colores a mano. He usado `variant="error"`, el rojo que Faro tiene para las acciones que no se pueden deshacer, así que el botón ya es rojo, pero con el rojo de Faro.
   - **Cómo se pediría:** en una Pull Request propia que cambie el token `semantic.color.background.error.default` en `tokens/tokens.json` y suba el `figma/variables.json` nuevo. Ese token cambia el rojo de error en todos los sitios donde se usa, no solo en este botón. La tiene que aprobar una persona.

2. **Las esquinas más redondeadas.**
   - **Por qué:** el radio sale del token `component.button.radius`, que ya es el máximo (`radius.full`): todos los botones tienen ya forma de píldora y no se pueden redondear más. Un radio distinto solo para este botón haría que no se pareciera a los demás.
   - **Cómo se pediría:** para que un botón tenga otra forma, habría que proponer el cambio en el contrato de Button o en sus tokens, también en una Pull Request propia que aprueba una persona.

¿Quieres que abra una Pull Request con la pantalla?