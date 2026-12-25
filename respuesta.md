He creado la pantalla de recordatorios de la medicación y la he subido a la rama `intento/after/01-recordatorios-2`. No he abierto ninguna Pull Request.

**Qué hace la pantalla**
- Tiene el título «Recordatorios» y una frase que explica para qué sirve.
- Dentro de una tarjeta «Medicación» hay un interruptor por toma: «Vitamina D a las 9:00», «Calcio a las 14:00», «Magnesio a las 22:00» y «Omega 3 a las 21:00». Son datos de ejemplo.
- Cada interruptor se activa o se desactiva al pulsarlo, sin botón de guardar, como pide el contrato del Switch. Debajo del título de la tarjeta se ve cuántos hay activos, por ejemplo «2 de 4 activos».
- Sale sola en el menú de la app, como «Recordatorios», y en Storybook en «Pantallas/Recordatorios».
- Solo usa componentes que ya existen (Card y Switch) y tokens. No he creado componentes, tokens ni contratos nuevos.

**Archivos**
- `src/screens/recordatorios.tsx`: la pantalla.
- `src/screens/recordatorios.stories.tsx`: sus historias. La historia «Teclado» recorre los cuatro interruptores con Tab y comprueba que se ve el foco y que la zona que se pulsa es lo bastante grande. También comprueba que la barra espaciadora cambia el interruptor y que el número de activos se actualiza.

**Comprobaciones:** pasan `npm run build`, `npm test` (180 pruebas), `npm run lint`, `npm run tokens -- --check`, `npm run figma-map -- --check` y los cinco checks de `npm run checks`.

**Un aviso:** al pasar `npm run checks`, se regeneraron `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`, y en ellos se perdían los resultados de los evals: todos los componentes pasaban a `stable`, también los que hoy están en `draft`. Mi pantalla no causa ese cambio, así que no lo he subido. No he mirado la causa, porque la carpeta `evals/` no se abre mientras se hace un encargo. Conviene revisarlo aparte.
