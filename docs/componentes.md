# Estado de los componentes

Tabla de estado de los componentes de Faro. Este archivo es la fuente: Storybook lo lee y lo muestra en la página **Status**, pero no lo copia.

| Componente | Storybook | Solo tokens |
|---|---|---|
| Badge | ✅ | ✅ |
| Button | ✅ | ❌ |
| Card | ✅ | ❌ |
| Input | ✅ | ❌ |

## Qué significa cada columna

- **Storybook:** el componente tiene una historia que enseña sus variantes y estados.
- **Solo tokens:** todos sus colores, espaciados, radios, bordes, textos y sombras salen de sus tokens de componente (`tokens/tokens.json`), sin ningún valor de la paleta ni de las escalas de Tailwind. La tabla de clases está en `docs/tokens.md`.

## Qué falta para tener ✅ en Solo tokens

Son valores que todavía no tienen token. Siguiendo el ADR-001, no se han inventado: hay que decidir antes qué token les corresponde.

| Componente | Clase sin token | Para qué es |
|---|---|---|
| Button | `outline-offset-2` | Separación de 2px entre el botón y su contorno de foco |
| Card | `size-10` | Tamaño del cuadro que rodea el icono de la cabecera (40px) |
| Input | `pl-8`, `pl-10` y `pl-11` | Relleno izquierdo del campo cuando lleva icono, en cada tamaño |
| Input | `gap-1` | Separación entre el icono de error y su mensaje (4px) |
