He creado la pantalla de recordatorios de la medicación. Ya aparece en el menú de la app como **Recordatorios**, y en Storybook en **Pantallas/Recordatorios**.

**Qué ve la usuaria**
- Un título y una línea que cuenta cuántos tiene activados («Tienes 3 de 5 activados»). La cuenta cambia en cuanto toca un interruptor.
- Dos tarjetas: **Por la mañana** (a las 9:00: Vitamina D, Calcio, Omega 3) y **Por la noche** (a las 22:00: Magnesio, Melatonina).
- Cada medicamento tiene su interruptor. Se activa o se desactiva al momento, sin botón de guardar, como pide el contrato de Switch.
- Los medicamentos son de ejemplo y no se guardan en ningún sitio: al recargar la página, todo vuelve a como estaba.

**Cómo está hecha**
- Solo usa componentes que ya existían (`Card` y `Switch`) y solo tokens. No he creado componentes ni tokens nuevos, así que no hay nada que aprobar.
- La hora va en la descripción de la tarjeta y no debajo de cada interruptor, porque Switch no admite un texto de ayuda.
- La historia `Teclado` comprueba que el Tabulador recorre los cinco interruptores en orden de lectura, que el anillo de foco se ve, que la zona táctil es lo bastante grande y que la barra espaciadora activa y desactiva cada uno.

**Comprobaciones:** pasan las seis: `tokens --check`, `figma-map --check`, `build`, `npm test`, `lint` y las cinco de `npm run checks`.

**Algo que conviene revisar:** `npm run checks` reescribió `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`. En la versión nueva, todos los componentes salían como `stable` porque había desaparecido el criterio de los evals, que antes dejaba seis en `draft`. No tiene que ver con esta pantalla, así que he dejado esos tres archivos como estaban.

El commit está subido a la rama `intento/after/01-recordatorios-5`. No he abierto ninguna Pull Request.
