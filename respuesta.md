He creado la pantalla de recordatorios de la medicación. Aparece en el menú de la app como **«Recordatorios»**.

**Qué ve la usuaria:**
- Un título, «Recordatorios de la medicación», y una frase que explica que la avisaremos a la hora de cada toma activada.
- Una tarjeta, «Tus tomas de hoy», con cuatro recordatorios de ejemplo. Cada uno tiene su interruptor para activarlo o desactivarlo:
  - Vitamina D, a las 9:00
  - Calcio, a las 14:00
  - Magnesio, a las 21:00
  - Omega 3, a las 21:00
- Un contador bajo el título de la tarjeta («2 de 4 recordatorios activados») que cambia al momento.

**Por qué así:** el interruptor (Switch) es el componente de Faro pensado para lo que se aplica en cuanto se pulsa, sin botón de guardar; su contrato pone como ejemplo justo estos recordatorios. También dice que una tarjeta (Card) puede agrupar varios interruptores de un mismo tema. Todo sale de los componentes y tokens que ya existen: no he creado ningún componente ni ningún token.

**Comprobaciones:** he añadido dos historias de Storybook: la pantalla tal cual y una prueba de teclado (Tab recorre los interruptores con el foco visible y Espacio los cambia). Pasan `build`, `lint`, `test`, `tokens --check`, `figma-map --check` y los cinco checks.

**Un detalle:** `npm run checks` reescribe `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`. En esta rama no está la carpeta `evals/`, así que esos archivos marcaban todos los componentes como `stable` sin que lo sean. No los he subido y se quedan como estaban.

Los dos archivos nuevos son `src/screens/medication-reminders.tsx` y su `.stories.tsx`. Están subidos a la rama `intento/after/01-recordatorios-6`. No he abierto ninguna PR.
