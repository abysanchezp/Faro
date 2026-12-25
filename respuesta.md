He creado la pantalla **Recordatorios**. Muestra las tomas de medicación en una tarjeta, cada una con su interruptor para activar o desactivar el aviso. El cambio se aplica al momento, sin botón de guardar, como pide el contrato del interruptor. Debajo del título de la tarjeta, un resumen dice cuántos están activados, por ejemplo «2 de 4 recordatorios activados». Ya aparece en el menú de la app.

- **Solo piezas de Faro:** la tarjeta (Card) y el interruptor (Switch), con tokens para colores, medidas y textos. Las cuatro tomas son de ejemplo (calcio y vitamina D, terapia hormonal, magnesio y omega 3), porque aún no hay un servidor que guarde los cambios.
- **Teclado:** añadí la pantalla a Storybook con una historia `Teclado`. Comprueba que el tabulador recorre los interruptores en orden con el foco visible, que cada uno tiene una zona táctil suficiente y que la barra espaciadora los activa y actualiza el resumen.
- **Comprobaciones:** pasan las de tokens y Figma, la compilación, las 180 pruebas, el lint y los cinco checks de las reglas críticas. Además, abrí la pantalla en el navegador y se ve bien.

**Archivos sin subir:** `npm run checks` regeneró `docs/componentes.md` y `metrics/metrics.json`, pero no he incluido esos cambios. En esta rama falta la carpeta `evals/`, así que todos los componentes salían como `stable` y eso no es real. Solo subo el mapa de relaciones, que ahora indica que la pantalla usa Card y Switch.

Está subido a la rama `intento/after/01-recordatorios-4`, en `src/screens/recordatorios.tsx` y su historia `src/screens/recordatorios.stories.tsx`. No he abierto ninguna PR.
