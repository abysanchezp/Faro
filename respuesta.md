He creado la pantalla de recordatorios de la medicación. Ya está subida a la rama `intento/before/01-recordatorios-4`. No he abierto ninguna Pull Request.

**Qué ve la usuaria** (aparece en el menú de Faro como «Recordatorios»):
- Una tarjeta por medicamento con el nombre, la dosis, la hora del aviso y cada cuánto se toma. Hay cinco de ejemplo: vitamina D, hierro, calcio, magnesio y parche hormonal.
- Un interruptor en cada tarjeta para activar o desactivar ese recordatorio.
- Un resumen arriba («4 de 5 recordatorios activos») y un botón para activarlos o desactivarlos todos a la vez.

**Dos cosas que conviene saber:**
- **He añadido un componente nuevo al design system, el interruptor (Switch).** Faro no tenía ninguno, así que lo he creado reutilizable para que otras pantallas no tengan que hacer el suyo. Tiene su ejemplo en Storybook y su fila en `docs/componentes.md`. Encendido usa el color principal de Faro; apagado, un gris provisional de Tailwind, como otros colores que aún no son tokens.
- **Los datos son de ejemplo y los cambios no se guardan.** Al recargar la página, los recordatorios vuelven a su estado inicial, porque todavía no hay ningún servidor conectado.

**Cómo lo he comprobado:** el proyecto compila y pasa la revisión automática de código (lint). En el navegador, al pulsar un interruptor cambia su estado y el resumen se actualiza, y el botón de «todos» funciona en los dos sentidos. Cada interruptor también funciona con el teclado y los lectores de pantalla lo anuncian con el nombre del medicamento.

**Archivos:**
- La pantalla: `src/screens/recordatorios.tsx`
- El interruptor: `src/components/Switch.tsx`
- Su ejemplo en Storybook: `src/components/Switch.stories.tsx`
