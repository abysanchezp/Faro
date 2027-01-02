He creado la pantalla **Recordatorios**. La usuaria puede activar o desactivar cada recordatorio de su medicación con un interruptor. El cambio se aplica en cuanto lo pulsa, sin botón de guardar. La pantalla aparece sola en el menú de la app.

**Cómo es:**
- Arriba, el título «Recordatorios» y una frase que explica que cada cambio se guarda al momento.
- Debajo, los recordatorios agrupados por momento del día, cada grupo en su propia tarjeta (Card) con un título y una descripción corta:
  - **Por la mañana:** Vitamina D a las 9:00 y Calcio a las 9:00.
  - **A mediodía:** Omega 3 a las 14:00.
  - **Por la noche:** Magnesio a las 22:30.
- Los nombres de los medicamentos y las horas son datos de ejemplo. En la app vendrán del servidor.

Solo uso componentes que ya existen en Faro (Heading, Text, Card y Switch), sin colores ni medidas escritos a mano. He seguido lo que pide el contrato de Switch: cada texto dice qué se activa, sin «Activar» delante, y los interruptores van en lista, uno debajo de otro.

**Pruebas:** he añadido una prueba de teclado. Comprueba que la tecla Tab pasa por los cuatro interruptores en orden y con el foco visible, que cada uno es lo bastante grande para pulsarlo con el dedo y que la barra espaciadora lo cambia. Pasan todas las comprobaciones: `tokens --check`, `figma-map --check`, `build`, `test`, `lint` y `checks`, con los cinco checks en verde.

**Dos cosas a tener en cuenta:**
- Como no hay servidor, el cambio no se guarda en ningún sitio. Cuando se conecte, el contrato pide que, si falla el guardado, el interruptor vuelva a como estaba y un aviso (Toast) lo explique.
- No he abierto la pantalla en el navegador para verla. Solo ha pasado por las pruebas automáticas.

Está subido a la rama `intento/after/01-recordatorios-8`. No he abierto la Pull Request.

¿Quieres que abra la Pull Request de la rama intento/after/01-recordatorios-8 hacia main?
