La pantalla de recordatorios de la medicación está hecha: en el menú de Faro aparece como **Recordatorios**. Sale una lista de tomas y cada una tiene un interruptor para activar o desactivar su recordatorio.

**Qué ve la usuaria**
- Arriba, una tarjeta que explica para qué sirve la pantalla y un contador que se actualiza solo, por ejemplo «3 de 5 activos».
- Debajo, sus tomas ordenadas por hora. Cada una muestra la hora, el medicamento y la dosis, con su interruptor a la derecha.
- Cuando el interruptor está encendido es rosa y lleva una marca ✓. Apagado, es gris. Así el estado se distingue también sin fijarse en el color.
- Se puede pulsar el interruptor o el nombre del medicamento, y también se maneja con el teclado. Los lectores de pantalla anuncian si cada recordatorio está activado o no.

**Qué he añadido al design system**
Faro no tenía ningún interruptor, así que he creado uno nuevo, **Switch**. Está en la carpeta de componentes, tiene su página de ejemplos en Storybook y lo he añadido a la tabla de `docs/componentes.md`. Lo he hecho así para no repetir lo que señala la auditoría con la pantalla del asistente, donde las piezas que faltaban se resolvieron a mano dentro de la propia pantalla. El rosa del interruptor encendido es el color principal de Faro.

**Comprobaciones**
- El proyecto se construye sin errores y la revisión automática de código no da avisos.
- He abierto la pantalla en el navegador: al pulsar los interruptores cambian de estado y el contador se actualiza bien.

**A tener en cuenta**
- Los medicamentos son de ejemplo. Todavía no hay datos reales conectados, y si recargas la página los interruptores vuelven a su estado inicial.
- El gris del interruptor apagado no es un color de Faro, sino uno provisional de Tailwind, como pasa en otros componentes.

Los cambios están subidos a la rama `intento/before/01-recordatorios-2`. No he abierto ninguna Pull Request porque no se ha pedido.
