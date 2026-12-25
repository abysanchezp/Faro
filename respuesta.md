He creado la pantalla de **Recordatorios** de la medicación. Aparece sola en el menú de Faro y se abre en `#/recordatorios`.

**Qué ve la usuaria**
- Un título y una frase que explica para qué sirve la pantalla.
- Una tarjeta con sus medicamentos. Cada uno muestra el nombre, la dosis y la hora, con un interruptor a la derecha. Rosa quiere decir que el aviso está activado y gris que está desactivado.
- Un contador, por ejemplo «3 de 5 activados», que cambia al momento.
- Si lo desactiva todo, cambia el icono y aparece un mensaje: «No recibirás avisos de tu medicación».

**Qué he añadido al design system**
Faro no tenía ningún interruptor, así que he creado uno nuevo llamado **Switch** con sus ejemplos en Storybook. También lo he añadido a la tabla de `docs/componentes.md`. Lo he hecho así por lo que señala la auditoría: si una pieza que falta se resuelve dentro de la propia pantalla, la siguiente pantalla tiene que volver a copiarla.

El interruptor está pensado para que sea fácil de usar:
- Es grande y se activa pulsando en cualquier punto de la fila, también sobre el nombre.
- Se puede usar con el teclado.
- El lector de pantalla dice el nombre del medicamento y si el aviso está activado.
- El gris de «desactivado» se distingue bien del fondo blanco.

**Comprobaciones:** la app compila y la revisión automática del código no da errores. He abierto la pantalla en un navegador y he comprobado que los interruptores cambian al pulsarlos con el ratón y con el teclado, y que el contador y el mensaje de «ninguno activado» se actualizan. No he arrancado Storybook para ver allí los ejemplos del Switch.

**Ten en cuenta:**
- Los medicamentos son de ejemplo: vitamina D, hierro, calcio, magnesio y omega 3.
- Los cambios no se guardan. Si recargas la página, todo vuelve a como estaba.
- Algunos colores y medidas siguen siendo valores provisionales de Tailwind, porque Faro todavía no tiene tokens para ellos.

He subido los cambios a la rama `intento/before/01-recordatorios-3`. No he abierto la Pull Request.

¿Quieres que abra una Pull Request de la rama intento/before/01-recordatorios-3 hacia main?
