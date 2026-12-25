# ADR-004 · Estado de los componentes

## Estado

**Aceptado**

- **Autora:** Abigail Sánchez · Diseñadora de producto
- **Propuesto:** 24/12/2026
- **Aceptado:** 25/12/2026

## Contexto

Hoy [docs/componentes.md](../componentes.md) dice cómo está cada componente con una fila de ✅ (Storybook, solo tokens, teclado, accesibilidad, contrato y Figma), y esas marcas se ponen a mano:

- **Una marca puesta a mano se queda vieja:** si un componente cambia y deja de cumplir un criterio, nadie quita su ✅.
- **No hay un estado que diga si un componente se puede usar:** hay que leer seis columnas y decidir. Un agente de IA tampoco sabe si debe usar un componente o evitarlo.
- **Faltan dos pruebas:** la tabla no dice si el código coincide con su contrato ni si los evals de `evals/` aciertan con él. Un componente puede tener todo en ✅ y, aun así, Claude puede usarlo mal cada vez (el eval 03-cancelar-cita no acertó en ninguno de sus intentos con Button y Dialog).
- **Figma puede quedarse atrás sin que se note:** si el código cambia y nadie vuelve a pasar el componente a Figma, la columna Figma sigue en ✅.

Hace falta un estado por componente, con criterios que se puedan comprobar, y que nadie pueda poner a mano.

## Decisión

### 1. El estado se calcula, nunca se edita a mano

El estado de cada componente sale de comprobar los criterios de este ADR sobre el repositorio. Nadie lo escribe: ni una persona ni un agente. Si un componente no está en el estado que se espera, se arregla el componente (o su contrato, su historia, su prueba o Figma), nunca el estado.

La única excepción es `deprecated` (punto 5).

### 2. `draft`: existe, pero falla algún criterio

Un componente está en `draft` si existe en `src/components/` y no cumple alguno de los cinco criterios de `beta`.

### 3. `beta`: cumple los cinco criterios

| # | Criterio | Cómo se comprueba |
|---|---|---|
| 1 | **Contrato completo, y el código coincide con él** | Tiene `contracts/<nombre>.json`, que cumple [contracts/contract.schema.json](../../contracts/contract.schema.json). Los props, sus tipos, sus valores por defecto y sus estados del contrato son los mismos que los de `src/components/<Nombre>.tsx`, y sus nombres salen de [docs/prop-map.md](../prop-map.md) ([ADR-002](002-api.md)) |
| 2 | **Historias de todas sus variantes y estados, y pruebas de lógica** | `<Nombre>.stories.tsx` enseña cada valor de `variant`, cada valor de `size` y cada estado del contrato, e incluye la historia `Teclado`. `<Nombre>.test.tsx` comprueba cada prop y cada estado del contrato, y `npm test` pasa |
| 3 | **Solo tokens, sin valores escritos a mano** | En su archivo no hay colores (`#…`, `rgb()`, `oklch()`), valores entre corchetes ni clases de la paleta o de las escalas de Tailwind: todo sale de `tokens/tokens.json` (principio 1 del [ADR-001](001-alcance.md)) |
| 4 | **Accesible según [docs/accesibilidad.md](../accesibilidad.md)** | Cumple las cinco reglas: sus colores pasan `npm run contrast`, su historia `Teclado` pasa y el panel de accesibilidad de Storybook no marca fallos en ninguna de sus historias |
| 5 | **Los evals que lo usan aciertan** | Un eval de `evals/prompts/` usa el componente si su checklist cita su contrato (`contracts/<nombre>.json`). Ese eval acierta si, en su última pasada del bloque `after` revisada por una persona (`humanReviewed: true` en `evals/resultados.json`), aciertan todos sus intentos. Si un eval que lo usa todavía no se ha pasado, el criterio no se cumple. **Si ningún eval lo usa, este criterio no cuenta** |

### 4. `stable`: `beta`, y además en Figma y alineado con el código

Un componente está en `stable` si está en `beta` y, además:

- **está en Figma:** tiene su entrada en `figma/components.json`, que escribe la skill `components-to-figma`;
- **coincide con el código:** sus propiedades en `figma/components.json` son las que dice [docs/figma-map.md](../figma-map.md) para ese componente;
- **está al día:** su `syncedAt` en `figma/components.json` es posterior al último cambio de `src/components/<Nombre>.tsx` y de `contracts/<nombre>.json`.

**Si el código o el contrato cambian y Figma no, vuelve a `beta`** hasta que se pase otra vez a Figma. Así se aplica a los componentes lo que el [ADR-003](003-fuente-de-verdad.md) dice de los tokens: el código y los contratos mandan, y Figma es un reflejo.

### 5. `deprecated`: el único estado que se pone a mano

Un componente pasa a `deprecated` cuando una persona decide que ya no se debe usar en nada nuevo. Es el único estado que no se calcula, porque es una decisión y no un hecho que se pueda comprobar:

- **Lo decide una persona,** como un cambio de contrato (sección «Permisos» de `AGENTS.md`). Claude puede proponerlo, pero no ponerlo.
- **Se marca en su contrato,** con qué se usa en su lugar, para que una persona o un agente sepa adónde ir.
- **Manda sobre los demás estados:** un componente `deprecated` se queda así, aunque cumpla los criterios de `beta` o de `stable`.

### 6. Qué estado se puede usar

| Estado | En una pantalla nueva |
|---|---|
| `draft` | Se puede usar, pero se avisa de qué criterio falla |
| `beta` | Se usa |
| `stable` | Se usa |
| `deprecated` | No se usa: se usa el que dice su contrato |

### Cómo se comprueba

| Qué | Revisando el código |
|---|---|
| **Estado calculado** | El estado de cada componente en `docs/componentes.md` coincide con el que dan los criterios de este ADR |
| **Ningún estado escrito a mano** | `docs/componentes.md` se genera y no se edita a mano, como `docs/tokens.md`. Solo `deprecated` sale de una decisión, y está en el contrato |
| **Un estado por componente** | Cada componente de `src/components/` tiene una fila y un solo estado: `draft`, `beta`, `stable` o `deprecated` |
| **Figma al día** | Ningún componente está en `stable` si su `syncedAt` es anterior al último cambio de su código o de su contrato |

## Consecuencias

### Lo que ganamos

- **Un estado en el que se puede confiar:** sale de comprobar el repositorio, así que no se queda viejo.
- **Una sola palabra para decidir:** quien diseña, quien programa o un agente saben si un componente se usa con mirar su estado.
- **Los evals cuentan:** un componente con el que Claude se equivoca no llega a `beta`, aunque su código esté bien.
- **Figma no se queda atrás sin que se note:** un componente que cambia en el código baja a `beta` hasta que Figma se pone al día.

### Lo que cuesta

- **Muchos componentes bajan a `draft` al principio:** hoy Button y Dialog no pasan el criterio 5, porque el eval 03-cancelar-cita no acertó en ninguno de sus intentos de `after`. Switch, Input, FieldMessage y Toast tampoco lo pasan, porque los evals que los usan (01, 02 y 04) todavía no se han pasado.
- **Pasar los evals cuesta tiempo y dinero,** y cada pasada la tiene que revisar una persona antes de que cuente.
- **Hace falta un script:** hasta que exista, el estado se calcula a mano siguiendo este ADR, que es justo lo que se quiere evitar.
- **Cada cambio de un componente pide volver a pasarlo a Figma** para que siga en `stable`, y para eso hace falta un conector de Figma.

### Próximos pasos

1. ~~Revisar y aceptar este ADR~~. Hecho: aceptado el 25/12/2026.
2. ~~Un script que calcule el estado de cada componente y genere `docs/componentes.md`, y añadirlo a las comprobaciones de «Antes de terminar» de `AGENTS.md`~~. Hecho: `npm run checks` (`scripts/checks.mjs`), que también pasa GitHub en cada PR.
3. Añadir al esquema de los contratos un campo para `deprecated`, con qué se usa en su lugar. Es un cambio de contrato: lo decide una persona.
4. ~~Actualizar las skills `ds-component-creator` y `components-to-figma`, que hoy ponen ✅ a mano en `docs/componentes.md`~~. Hecho: las dos ejecutan `npm run checks`.
5. Pasar los evals 01, 02 y 04 para que los componentes que usan puedan llegar a `beta`.
