He creado la pantalla de recordatorios de la medicación. Aparece en el menú de la app como **«Recordatorios»** y está subida a la rama `intento/after/01-recordatorios-10`. No he abierto ninguna PR.

**Qué ve la usuaria**
- Un título, «Recordatorios de la medicación», y debajo una frase corta que dice que el cambio se guarda al momento.
- Una tarjeta, «Tomas de cada día», con un interruptor para cada recordatorio: Vitamina D a las 9:00, Calcio a las 14:00, Omega 3 a las 14:00 y Magnesio a las 22:00.
- Al pulsar un interruptor, el recordatorio se activa o se desactiva en el momento, sin botón de guardar. Así lo pide la ficha del interruptor de Faro (su contrato). La tarjeta cuenta cuántos hay activados, por ejemplo «2 de 4 recordatorios activados».

Solo he usado piezas que ya tiene Faro (título, párrafo, tarjeta e interruptor) y los espacios que fijan sus tokens. No he escrito a mano ningún color ni ninguna medida.

**Archivos**
- `src/screens/medication-reminders.tsx`: la pantalla.
- `src/screens/medication-reminders.stories.tsx`: su página en Storybook, con una prueba de teclado. Comprueba que el tabulador recorre los interruptores en orden, con el marco de foco visible, y que la barra espaciadora los activa y desactiva.
- `docs/relaciones.json`: apunta qué componentes usa la pantalla nueva.

**Comprobaciones:** pasan todas: tokens, mapa de Figma, compilación, pruebas, revisión del código y los cinco checks de las reglas críticas.

**Cosas a tener en cuenta**
- **Los recordatorios son de ejemplo.** Todavía no se guardan en ningún servidor. Cuando se conecten, la ficha del interruptor pide que, si falla el guardado, vuelva a su posición y salga un aviso (Toast).
- **No he guardado dos archivos que cambió la comprobación.** Al pasar los checks se reescribieron `docs/componentes.md` y `metrics/metrics.json`. Esos cambios no venían de la pantalla, sino de que en esta rama falta la carpeta `evals/`: marcaban como terminados (`stable`) componentes que no lo están. Los he dejado como estaban.
