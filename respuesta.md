He creado la pantalla **Recordatorios**. Muestra cada toma con un interruptor para que la usuaria la active o la desactive. El cambio se aplica en cuanto lo pulsa, sin botón de guardar. Está subida a la rama `intento/after/01-recordatorios-3`, sin PR. Pasan `npm run build`, `npm run lint`, `npm test`, `npm run tokens -- --check`, `npm run figma-map -- --check` y los cinco checks de `npm run checks`.

**Qué se ve:** un título («Recordatorios de la medicación»), una frase que explica que el cambio se guarda al momento y una tarjeta «Tus tomas de cada día». Dentro, un interruptor por toma: Vitamina D a las 9:00, Calcio a las 14:00, Omega 3 a las 14:00 y Magnesio a las 22:00. Son datos de ejemplo, porque todavía no hay datos reales. Solo usa componentes y tokens de Faro (Card y Switch). La he mirado en el navegador, en el ancho de un móvil y en el de un ordenador, y se ve bien.

**Archivos:**
- `src/screens/recordatorios.tsx`: la pantalla. Aparece sola en el menú de la app.
- `src/screens/recordatorios.stories.tsx`: su página en Storybook, con la historia `Teclado`. Comprueba que se llega a cada interruptor con Tab, que el foco se ve, que la zona que se pulsa es lo bastante grande y que Espacio lo cambia.
- `src/screens/recordatorios.test.tsx`: comprueba que hay un interruptor por toma y que pulsar uno no cambia los demás.

**Un arreglo de paso:** el menú de la app trataba cualquier archivo de `src/screens/` como una pantalla, también las pruebas, y eso dejaba la app en blanco. He cambiado `src/App.tsx` para que no las cargue.

**Dos cosas que conviene saber:**
- **Archivos generados que no he subido:** `npm run checks` reescribe `docs/componentes.md` y `metrics/metrics.json`, y esta vez marcaba todos los componentes como `stable`. Es solo porque en esta rama no está la carpeta `evals/`, así que los he dejado como estaban. Sí he subido `docs/relaciones.json`, que solo añade la pantalla nueva.
- **Qué pasa si falla al guardar:** las pautas del Switch piden que, si un cambio no se puede guardar, el interruptor vuelva a como estaba y salga un aviso (Toast). Como aún no hay servidor, no puede fallar, así que lo he dejado apuntado en un comentario de la pantalla para cuando se conecte.
