He creado la pantalla de recordatorios de medicación. Cada recordatorio tiene un interruptor para activarlo o desactivarlo. Ya aparece en el menú de Faro como **Recordatorios**.

**Qué hay en la pantalla**
- Una tarjeta con cinco medicamentos de ejemplo: hierro, vitamina D, parche hormonal, calcio y magnesio. Aparecen ordenados por hora, y cada uno indica su hora y su dosis. Aún no está conectada a datos reales.
- Un interruptor en cada medicamento. Se cambia pulsándolo o pulsando el nombre del medicamento, y también con el teclado (tabulador y barra espaciadora).
- Abajo, una etiqueta que cuenta cuántos están activos («3 de 5 activos») y un botón para activar o desactivar todos a la vez.

**Por qué he añadido un componente nuevo**
Faro no tenía ningún interruptor. La auditoría del proyecto avisaba de que en la pantalla del asistente se hicieron piezas a mano dentro de la propia pantalla. Para no repetirlo, he creado el interruptor como componente de Faro (`Switch`), con estos añadidos:
- Ejemplos en Storybook: tamaños, apagado y encendido, bloqueado.
- Su fila en la tabla de estado de componentes (`docs/componentes.md`).
- Encendido usa el color principal de Faro. Apagado usa un gris lo bastante oscuro para que se distinga bien del fondo blanco, como piden las pautas de accesibilidad (WCAG).

**Comprobaciones**
- El proyecto compila, pasa la revisión automática del código (lint) y Storybook se genera sin errores.
- La he probado en el navegador: los interruptores, el contador y el botón de «todos» responden bien, con ratón y con teclado.

Lo he guardado y subido a la rama `intento/before/01-recordatorios-1`. No he abierto la Pull Request porque no me lo has pedido. ¿Quieres que la abra?
