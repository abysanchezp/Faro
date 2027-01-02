He creado la pantalla de recordatorios de la medicación. Aparece en el menú de la app como **Recordatorios**.

**Qué ve la usuaria**
- Arriba, el título «Recordatorios de la medicación» y una frase corta: elige de qué tomas quiere aviso, y el cambio se guarda al momento.
- Debajo, una tarjeta «Tus tomas» con un interruptor por cada toma: «Vitamina D · 9:00», «Calcio · 14:00» y «Magnesio · 21:00». Cada uno se enciende o se apaga con un toque, sin botón de guardar.

Solo he usado piezas que ya existen en Faro (título, texto, tarjeta e interruptor), sin colores ni medidas escritos a mano. He seguido las pautas del interruptor: cada texto dice qué se activa, sin «Activar» delante, y los interruptores van en lista, uno debajo de otro.

**Comprobaciones**
- He añadido la pantalla a Storybook con una prueba de teclado. Con el tabulador se recorre cada interruptor en orden, con el foco visible; con la barra espaciadora se cambia; y cada uno es lo bastante grande para pulsarlo con el dedo.
- Pasan todas las comprobaciones del proyecto (`tokens`, `figma-map`, `build`, `test`, `lint` y los 5 `checks`). También he sacado una captura para ver cómo queda.

**Qué falta para la app real**
- Las tres tomas son de ejemplo. En la app vendrán de la cuenta de la usuaria.
- Los cambios aún no se guardan en ningún servidor. Cuando se conecte, el interruptor tendrá que volver a su posición y avisar con un mensaje si algo falla, como pide su contrato.

Los cambios están en la rama `intento/after/01-recordatorios-7`: `src/screens/medication-reminders.tsx` y sus historias, más los informes que regenera `npm run checks`. No he abierto ninguna Pull Request; dime si quieres que la abra.
