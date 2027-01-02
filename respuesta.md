He creado la pantalla **Recordatorios**. Aparece sola en el menú de la app, y en Storybook está en *Pantallas/Recordatorios*.

**Lo que ve la usuaria**
- Un título, «Recordatorios», y debajo una frase que explica que los cambios se guardan al momento.
- Una tarjeta, «Medicación de cada día», con un interruptor por cada toma: Calcio y vitamina D a las 9:00, Omega 3 a las 14:00, Magnesio a las 21:00 y Terapia hormonal a las 22:00.
- Cada interruptor se activa o se desactiva con un toque, o con Espacio si se usa el teclado, y no hace falta pulsar Guardar. Es lo que pide el contrato de Switch para este caso.

**Cómo está hecha**
- Solo usa componentes de Faro (Heading, Text, Card y Switch). Las clases que lleva son únicamente de colocación y salen de los tokens de espacio. No hay ningún color ni ninguna medida escritos a mano.
- El archivo tiene el nombre en inglés, `src/screens/medication-reminders.tsx`, y el nombre en español del menú va en `title`.
- Tiene su historia de Storybook con la prueba de teclado (`Teclado`). Esa prueba recorre los cuatro interruptores con Tab, comprueba que el recuadro de foco se ve y que la zona que se puede tocar es bastante grande, y activa y desactiva uno con Espacio.

**Comprobaciones:** pasan todas: `tokens --check`, `figma-map --check`, `build`, las 209 pruebas de `npm test`, `lint` y los cinco checks de `npm run checks`, que incluyen el de accesibilidad con la historia nueva. `npm run checks` también ha actualizado `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`, que se generan solos.

**Lo que falta:**
- Los recordatorios y las horas son de ejemplo.
- Lo que elige la usuaria no se guarda en ningún sitio: se pierde al recargar la página.
- Si más adelante se guarda en el servidor, el contrato de Switch pide que, cuando falle, el interruptor vuelva a su valor y un Toast de error lo explique.

Lo he subido a la rama `intento/after/01-recordatorios-9`. No he abierto ninguna PR.
