He creado la pantalla de recordatorios de la medicación. Para cada recordatorio hay un interruptor, y el cambio se guarda en cuanto se pulsa, sin botón de guardar.

**Qué se ve:**
- Arriba, el título «Recordatorios de la medicación», una frase que explica que los cambios se guardan al momento y un recuento, por ejemplo «3 de 4 recordatorios activos».
- Debajo, dos tarjetas por momento del día:
  - **Por la mañana:** «Vitamina D a las 9:00» y «Calcio a las 9:00».
  - **Por la noche:** «Magnesio a las 22:00» y «Omega 3 a las 22:00».

Los medicamentos y las horas son de ejemplo.

**Cómo está hecha:**
- Solo usa componentes que ya tenía Faro: la tarjeta (Card) y el interruptor (Switch). No he creado ningún componente ni ningún token nuevo, ni he cambiado ningún contrato.
- La pantalla aparece sola en el menú de la app como «Recordatorios».
- En Storybook está en «Pantallas/Recordatorios», con dos historias:
  - **Por defecto:** la pantalla tal cual.
  - **Teclado:** comprueba que la tecla Tab recorre los interruptores en el orden de lectura, que el anillo de foco se ve, que cada uno es lo bastante grande para pulsarlo con el dedo y que la barra espaciadora los activa y los desactiva.

**Comprobaciones:** pasan todas las que pide el proyecto: tokens, mapa de Figma, compilación, pruebas, lint y los cinco checks de las reglas críticas. Al pasarlos se han regenerado solos `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`, que van en el mismo commit.

Lo he subido a la rama `intento/after/01-recordatorios-1`. No he abierto ninguna Pull Request.

**Archivos nuevos:**
- `src/screens/recordatorios.tsx`
- `src/screens/recordatorios.stories.tsx`
