---
name: ds-component-creator
description: Crea un componente nuevo de Faro de principio a fin, en tres paradas con aprobación: el contrato, los tokens nuevos si hacen falta y una vista previa. Después lo construye, escribe sus historias y sus pruebas, lo exporta, revisa su accesibilidad, lo lleva a Figma y comprueba su estado con npm run checks. Úsala cuando alguien pida crear, añadir o proponer un componente que Faro todavía no tiene, o cuando falte uno para montar una pantalla. No sirve para cambiar un componente que ya existe (se le añade un prop o una variante), ni para pasar a Figma uno ya hecho (components-to-figma) ni para revisar la accesibilidad de uno ya hecho (ds-a11y-checker).
---

# ds-component-creator

Crea un componente nuevo de Faro, desde el contrato hasta Figma, para que nazca con las mismas reglas que los que ya existen.

## Alcance

- **Crea un componente nuevo** en `src/components/`, con su contrato, sus tokens, sus historias, sus pruebas, su export, su accesibilidad revisada, su versión en Figma y su estado calculado en `docs/componentes.md` (`npm run checks`).
- **Una persona decide tres veces,** y la skill para y espera en cada una (sección «Permisos» de [AGENTS.md](../../../AGENTS.md)):
  1. **el contrato** (paso 2);
  2. **los tokens nuevos,** si hacen falta (paso 3);
  3. **la vista previa** (paso 4).

  Sin el «sí» de la persona no se pasa al paso siguiente. Si pide cambios, se hacen y se vuelve a enseñar.
- **No cambia un componente que ya existe.** Si el paso 1 encuentra uno que hace la misma función, para: se le añade un prop o una variante, y eso no es esta skill.
- **No inventa nombres ni valores:** los props salen de [docs/prop-map.md](../../../docs/prop-map.md) y los colores, medidas y textos, de los tokens. Si falta un nombre en el mapa, para y lo propone ([ADR-002](../../../docs/adr/002-api.md)).
- **Usa otras skills para su parte:** `ds-a11y-checker` revisa la accesibilidad, `tokens-to-figma` pasa los tokens nuevos, `icons-to-figma` los iconos nuevos y `components-to-figma` pinta el componente en Figma.
- **Todo va en una sola rama y una sola PR,** que se abre en el paso 2 y crece con cada paso.

## Archivos que lee

- **`contracts/`:** los contratos de los componentes que ya existen, como ejemplo de cómo se escriben, y para comprobar que el nuevo no existe.
- **`contracts/contract.schema.json`:** el esquema que tiene que cumplir el contrato nuevo, con lo que es obligatorio y lo que significa cada campo.
- **`docs/prop-map.md`:** los nombres de los props y de los valores de variante, y los que están prohibidos.
- **`tokens/tokens.json`:** los tokens que ya existen, para reutilizarlos, y la estructura en la que se añaden los nuevos.
- **`tokens/README.md`:** cómo se nombra un token, en qué nivel va, cómo se escribe en DTCG (sección 3), cómo se añade uno nuevo (sección 4) y para qué sirve cada uno (sección 5, «Reglas de uso»).

También consulta, cuando el paso lo pide:

- **`src/components/index.ts`:** los componentes que ya se exportan (pasos 1 y 7).
- **`docs/accesibilidad.md`:** las reglas que cumple el contrato y el componente (pasos 2 y 8).
- **`docs/tokens.md`:** la clase de Tailwind de cada token (pasos 4 y 5).
- **`figma/reglas.json` y `docs/figma-map.md`:** cómo se llevan los props a Figma (pasos 2 y 9).
- **`src/stories/keyboard.ts`:** las ayudas de la historia `Teclado` (paso 6).
- **Un componente parecido** de `src/components/`, con sus historias y sus pruebas, como ejemplo de estructura.

## Pasos

### 1. Comprueba que no existe

- **Busca su nombre** en `contracts/` (`contracts/<nombre>.json`, en minúsculas) y en los exports de `src/components/index.ts`.
- **Busca uno que haga lo mismo con otro nombre:** lee el `purpose` y el `neverUseFor` de cada contrato.
  - Si uno hace **la misma función**, para y dilo: se le añade un prop o una variante.
  - Si hace **otra función**, aunque se parezca, se crea uno nuevo (un acordeón no es un desplegable).
- **Elige el nombre:** en inglés, en PascalCase y en singular (`Switch`, `Link`), con la palabra que usaría cualquiera para ese componente.
- **Crea la rama** `claude/<nombre>` desde `main`.

### 2. Escribe el contrato y para

- **Crea `contracts/<nombre>.json`** siguiendo `contracts/contract.schema.json`, con `"$schema": "./contract.schema.json"` en la primera línea, como los demás contratos.
- **Rellena todos los campos obligatorios** del esquema, en español salvo los nombres del código:
  - `name`, `file` (`src/components/<Nombre>.tsx`) e `import` (`import { <Nombre> } from '@/components'`);
  - `purpose` y `neverUseFor`, con qué usar en su lugar;
  - `props`, con los nombres y los valores de `docs/prop-map.md`, su tipo, su valor por defecto y si se heredan de HTML;
  - `states`: los que pone el navegador (`intrinsic`) y los que pone el código (`authored`);
  - `anatomy`: sus partes, de fuera hacia dentro, con su elemento de HTML;
  - `tokens`: los tokens de `component` que va a usar, aunque todavía no existan (se crean en el paso 3);
  - `a11y`: su rol, su teclado y sus notas, según `docs/accesibilidad.md`;
  - `usage` y `governance`;
  - **`guidelines`** (`do` y `dont`): cómo se usa bien y cómo se combina con otros;
  - **`content`** (`rules`): cómo se escribe su texto, con el tono de faro-training.
- **Añade los campos opcionales si hacen falta:** `composedOf` si lleva otros componentes de Faro dentro, y `exceptions` si no cumple una regla y por qué.
- **Valida el contrato** contra el esquema (con Python y `jsonschema`) y regenera el mapa de Figma con `npm run figma-map`. Si un prop no tiene regla en `figma/reglas.json`, el script lo dice: propón la regla junto al contrato.
- **Haz commit, sube la rama y abre la PR** con el contrato explicado sin jerga: qué es, cuándo se usa y cuándo no, sus props y sus estados.
- **Para y espera a que la persona apruebe el contrato.** Un contrato nuevo lo decide una persona.

### 3. Propón los tokens nuevos, si hacen falta, y para

- **Compara la lista `tokens` del contrato con `tokens/tokens.json`.** Si todos existen, salta al paso 4.
- **Reutiliza antes de crear:** un token de `component` apunta a uno de `semantic` que ya existe. Solo se crea un `semantic` o un `primitive` si no hay ninguno con ese significado.
- **Enseña los nuevos** con la estructura de `tokens/tokens.json` y las normas de `tokens/README.md`:
  - en el nivel que les toca (`component.<nombre>.…`);
  - con el nombre según la fórmula de la sección 2 del README;
  - con su `$value` como alias al nivel de abajo, nunca un valor real fuera de `primitive`;
  - con su `$description` en español, y el contraste si es un color que lleva texto encima;
  - con el `$type` del grupo, igual al del token al que apunta.

  Enséñalos como un bloque de JSON, tal como quedarían en el archivo, y explica en una frase para qué sirve cada uno.
- **Para y espera a que la persona apruebe los tokens.** Un token nuevo lo decide una persona.
- **Después de aprobarlos:**
  - añádelos a `tokens/tokens.json`;
  - regenera el CSS y `docs/tokens.md` con `npm run tokens`;
  - si son colores, añade sus parejas a `tokens/contrast-pairs.json` si no entran solas, y pasa `npm run contrast`;
  - pásalos a Figma con la skill `tokens-to-figma`, que actualiza `figma/variables.json` en la misma PR (regla 5 de `AGENTS.md`).

### 4. Enseña una vista previa y para

- **Crea una historia provisional** `VistaPrevia` en `src/components/<Nombre>.stories.tsx`, con el título `Componentes/<Nombre>`:
  - **montada con su anatomía:** los elementos de HTML de cada parte del contrato, en su orden;
  - **con sus tokens reales:** solo las clases de `docs/tokens.md` de los tokens del contrato, sin ningún valor escrito a mano;
  - **con todos sus estados** uno al lado de otro, cada uno con su nombre debajo: por defecto, ratón encima, pulsado, foco, error, desactivado… los que diga `states`.
- **Haz una captura** con Playwright, a `deviceScaleFactor: 2`, de la historia abierta en `http://localhost:6006/iframe.html?id=componentes-<nombre>--vista-previa`.
- **Pon la captura en la PR:** súbela a la rama en `docs/previews/<nombre>.png`, enlázala en la descripción de la PR y envíasela también a la persona.
- **Para y espera el visto bueno de la persona.** Si pide cambios, ajusta la historia (y el contrato o los tokens, volviendo a pedir su aprobación) y enseña otra captura.

### 5. Construye el componente

- **Crea `src/components/<Nombre>.tsx`** con la anatomía y los estados que aprobó la persona en la vista previa.
- **Solo las clases de sus tokens de componente:** `bg-<nombre>-…`, `text-<nombre>-…`, `rounded-<nombre>…`, según `docs/tokens.md`. Ningún color, ninguna medida, ninguna clase con corchetes ni de la paleta de Tailwind (regla crítica 1 de `AGENTS.md`).
- **Solo los nombres del prop map**, igual que en el contrato. Exporta su tipo de props (`<Nombre>Props`).
- **Nombres en inglés en el código** y comentarios en español (principio 5 del ADR-001).
- **Si lleva otros componentes de Faro** (`composedOf`), los importa desde `@/components`, sin copiar sus clases.
- **Si el contrato pide algo que TypeScript no puede impedir** (un texto vacío), avísalo en la consola mientras se desarrolla con un mensaje que empiece por «Faro ·», como los demás componentes.

### 6. Escribe sus historias y su prueba de lógica

- **Sustituye la historia `VistaPrevia`** por las historias definitivas en `src/components/<Nombre>.stories.tsx`, que ya usan el componente:
  - `PorDefecto`, la principal: la usa `components-to-figma` para saber cómo se ve;
  - **una historia por estado** del contrato (`Desactivado`, `ConError`, `Cargando`…), y las que agrupan variantes, colores o tamaños si los tiene;
  - `Teclado`, que recorre con `tabTo` cada parte que se usa y acaba con `tabOut`, con las ayudas de `src/stories/keyboard.ts`.
- **Borra `docs/previews/<nombre>.png`:** la vista previa ya está en la descripción de la PR, no hace falta guardarla en el repositorio.
- **Crea `src/components/<Nombre>.test.tsx`** con Vitest y Testing Library: una prueba por cada prop y cada estado del contrato, que compruebe lo que hace (no la accesibilidad, que va en las historias).

### 7. Expórtalo

- **Añade su línea a `src/components/index.ts`,** en orden alfabético: `export { <Nombre>, type <Nombre>Props } from './<Nombre>'`.

### 8. Revisa su accesibilidad

- **Usa la skill `ds-a11y-checker`** sobre el componente.
- **Arregla lo que falle** y pon su informe en la descripción de la PR.
- **Si algo necesita cambiar el contrato o un token,** para y pídelo, como en los pasos 2 y 3.

### 9. Llévalo a Figma

- **Si usa un icono que no está en Figma,** pásalo antes con `icons-to-figma`.
- **Usa la skill `components-to-figma`** sobre el componente. Escribe su entrada en `figma/components.json`.

### 10. Comprueba su estado con `npm run checks`

- **Ejecuta `npm run checks`.** Comprueba las cinco reglas críticas y escribe su fila en `docs/componentes.md`, con su estado (`draft`, `beta` o `stable`) calculado según el [ADR-004](../../../docs/adr/004-estado-de-componentes.md). Esa tabla no se edita a mano.
- **Arregla lo que diga «Qué falta»** en `docs/componentes.md` para ese componente, salvo lo que pida cambiar un contrato o un token (eso lo decide la persona) y los evals que aún no se han pasado. Lo que quede, dilo en la PR.
- **Quita de [docs/pendientes.md](../../../docs/pendientes.md)** el punto que pedía este componente, si lo había, y apunta lo que haya quedado por resolver.

### Antes de dar la PR por terminada

- **Pasan** `npm run tokens -- --check`, `npm run figma-map -- --check`, `npm run build`, `npm test`, `npm run lint`, `npm run contrast` y `npm run checks`.
- **La historia `Teclado` pasa** y el panel Accessibility no da fallos en ninguna historia.
- **Fusionar a `main` lo decide la persona.**

## Resultado

- **En el repositorio, en una rama y una PR:**
  - `contracts/<nombre>.json`, aprobado;
  - los tokens nuevos aprobados en `tokens/tokens.json`, con el CSS y `docs/tokens.md` regenerados y `figma/variables.json` al día;
  - `src/components/<Nombre>.tsx`, con sus historias (`<Nombre>.stories.tsx`) y su prueba (`<Nombre>.test.tsx`);
  - su export en `src/components/index.ts`;
  - `docs/figma-map.md` regenerado y su entrada en `figma/components.json`;
  - su fila en `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`, escritos por `npm run checks`.
- **En Figma:** el componente en su página de MC-Components y, si los había, los tokens y los iconos nuevos.
- **En la descripción de la PR:** qué es el componente, la captura de la vista previa, el informe de `ds-a11y-checker` y lo que queda por decidir.
- **En la respuesta,** explicado sin jerga: qué se ha creado, qué decidió la persona en cada parada y qué queda pendiente.

## Checklist

Antes de terminar, comprueba:

- [ ] El componente no existía, ni con su nombre ni con otro que haga lo mismo.
- [ ] El contrato cumple el esquema, empieza por `"$schema"`, tiene `guidelines` y `content`, y la persona lo aprobó antes de seguir.
- [ ] Los tokens nuevos, si los hay, siguen `tokens/README.md`, la persona los aprobó antes de seguir, y están regenerados (`npm run tokens`) y en Figma (`figma/variables.json`).
- [ ] La vista previa enseña todos los estados con la anatomía y los tokens reales, su captura está en la PR, y la persona dio su visto bueno antes de seguir.
- [ ] El componente usa solo las clases de sus tokens de componente y solo los nombres del prop map: ningún valor escrito a mano.
- [ ] Hay una historia por estado, además de `PorDefecto` y `Teclado`, y ya no queda la historia `VistaPrevia` ni la captura en `docs/previews/`.
- [ ] La prueba de lógica comprueba cada prop y cada estado del contrato.
- [ ] El componente se exporta en `src/components/index.ts`, con su tipo de props.
- [ ] `ds-a11y-checker` no deja fallos, y su informe está en la PR.
- [ ] El componente está en Figma con `components-to-figma`, y su entrada en `figma/components.json`.
- [ ] `npm run checks` pasa y ha escrito su fila en `docs/componentes.md`, y `docs/pendientes.md` está al día.
- [ ] Pasan `npm run tokens -- --check`, `npm run figma-map -- --check`, `npm run build`, `npm test`, `npm run lint` y `npm run contrast`.
- [ ] Nada se ha fusionado a `main` sin que la persona lo pida.
