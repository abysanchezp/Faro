He creado la pantalla de recordatorios de la medicación. Ya está en la rama `intento/before/01-recordatorios-5`. No he abierto ninguna Pull Request.

Me llegó el encargo como un aviso automático, no como un mensaje tuyo. Lo he hecho porque coincide con el nombre de la rama preparada para esta tarea.

**Qué ve la usuaria**
- Una lista de recordatorios de ejemplo: hierro, vitamina D, calcio, magnesio y omega 3. Cada uno indica el medicamento, la dosis y el horario.
- Junto a cada uno hay un interruptor para activarlo o desactivarlo, con un clic o con el teclado.
- Arriba, un contador indica cuántos están activos, por ejemplo «3 de 5 activos». Los lectores de pantalla lo anuncian cuando cambia.
- Aparece sola en el menú superior de la app como **Recordatorios**.

**Una pieza nueva en Faro: el interruptor (Switch)**
Faro no tenía ningún interruptor de encender y apagar, así que he creado uno desde cero que se puede reutilizar en otras pantallas. Tiene sus ejemplos en Storybook (tamaños, estados y con o sin texto de ayuda), y lo he añadido a la tabla de estado de los componentes. Activado usa el color principal de Faro; desactivado, gris.

**Comprobaciones**
- La revisión de código y la compilación de la app pasan sin errores.
- La he probado en un navegador con tamaño de móvil: el interruptor cambia al pulsarlo y con la barra espaciadora, y el contador se actualiza.

**Pendiente**
- Los datos son de ejemplo y los cambios no se guardan: al recargar la página vuelven a su estado inicial.
- No he arrancado Storybook para ver los ejemplos del interruptor.
