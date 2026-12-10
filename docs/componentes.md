# Estado de los componentes

Tabla de estado de los componentes de Faro. Este archivo es la fuente: Storybook lo lee y lo muestra en la página **Status**, pero no lo copia.

| Componente | Storybook | Solo tokens | Teclado | Accesibilidad |
|---|---|---|---|---|
| Badge | ✅ | ✅ | ✅ | ✅ |
| Button | ✅ | ✅ | ✅ | ✅ |
| Card | ✅ | ❌ | ✅ | ✅ |
| Input | ✅ | ❌ | ✅ | ✅ |

## Qué significa cada columna

- **Storybook:** el componente tiene una historia que enseña sus variantes y estados.
- **Teclado:** el componente cumple la regla 2 de `docs/accesibilidad.md` y lo demuestra su historia **Teclado** en Storybook: recorre con Tab sus partes interactivas, comprueba que el foco se ve con el anillo doble y que cada una mide al menos 24 × 24 px.
- **Accesibilidad:** el componente cumple las **cinco reglas** de `docs/accesibilidad.md`, cada una comprobada así:
  - **contraste:** sus colores salen de tokens que pasan `npm run contrast`;
  - **teclado:** pasa su historia **Teclado**;
  - **nombre accesible y lectura con lector de pantalla:** el panel **Accessibility** de Storybook no marca fallos en ninguna de sus historias, y sus tipos impiden usarlo sin nombre;
  - **zona táctil:** lo que se pulsa toma su altura de `size.control` (32, 40 o 48 px); el panel **Accessibility** comprueba la regla `target-size` y la historia **Teclado** mide cada elemento (24 × 24 px como mínimo).
- **Solo tokens:** todos sus colores, espaciados, radios, bordes, textos y sombras salen de sus tokens de componente (`tokens/tokens.json`), sin ningún valor de la paleta ni de las escalas de Tailwind. La tabla de clases está en `docs/tokens.md`.

## Qué falta para tener ✅ en Solo tokens

Son valores que todavía no tienen token. Siguiendo el ADR-001, no se han inventado: hay que decidir antes qué token les corresponde.

| Componente | Clase sin token | Para qué es |
|---|---|---|
| Card | `size-10` | Tamaño del cuadro que rodea el icono de la cabecera (40px) |
| Input | `pl-8`, `pl-10` y `pl-11` | Relleno izquierdo del campo cuando lleva icono, en cada tamaño |
| Input | `gap-1` | Separación entre el icono de error y su mensaje (4px) |
