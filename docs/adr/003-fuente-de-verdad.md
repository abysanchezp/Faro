# ADR-003 · Fuente de verdad

## Estado

**Aceptado**

- **Autora:** Abigail Sánchez · Diseñadora de producto
- **Propuesto:** 14/12/2026
- **Aceptado:** 14/12/2026

## Contexto

Faro existe en varios sitios a la vez:

- **En el repositorio:** los tokens (`tokens/tokens.json`), los contratos de los componentes (`contracts/`) y el código que los usa (`src/components/`).
- **En Storybook:** las historias que enseñan cada componente con todas sus opciones.
- **En Figma:** las variables, los estilos y la página Fundamentos, que pasa la skill `tokens-to-figma`. Lo que hay en Figma queda apuntado en `figma/variables.json`.

Cuando el mismo valor vive en varios sitios, tarde o temprano dejan de coincidir: alguien cambia un color en Figma para probar, o se cambia un token y nadie vuelve a pasarlo a Figma. Si no está escrito cuál manda, cada persona arregla la diferencia a su manera, y un agente de IA copia el valor que ve primero. Al final hay dos versiones de Faro y nadie sabe cuál es la buena.

Hace falta decir qué sitio manda y cuáles son solo un reflejo, y qué se hace cuando no coinciden.

## Decisión

### 1. Los tokens y los contratos mandan

- **`tokens/tokens.json` manda en los valores:** colores, fuentes, medidas, radios, sombras y movimiento. Ya era la única fuente de los valores en el código (principio 1 del [ADR-001](001-alcance.md)); ahora lo es también para Figma.
- **Los contratos de `contracts/` mandan en los componentes:** qué hace cada uno, sus props, sus estados, sus reglas de uso y los tokens que usa. Los nombres de sus props salen de `docs/prop-map.md` ([ADR-002](002-api.md)).

Todo lo demás se saca de estos dos.

### 2. Figma y Storybook son reflejos

- **Storybook refleja el código,** y el código cumple los contratos y usa los tokens. Si una historia enseña algo que el contrato no dice, se arregla el componente o la historia, no el contrato.
- **Figma refleja los tokens y los contratos.** Sus variables y estilos los crea la skill `tokens-to-figma` a partir de `tokens/tokens.json`, y `figma/variables.json` guarda lo que quedó en Figma.
- **Los archivos generados también son reflejos:** el CSS de `src/styles/`, `docs/tokens.md` y `docs/contraste.md` salen de los tokens y no se editan a mano.

Un reflejo nunca se edita para cambiar Faro: se vuelve a generar desde lo que manda.

### 3. Si no coinciden, se actualiza Figma, no los tokens

Cuando Figma y los tokens dicen cosas distintas, **los tokens tienen razón**. Se vuelve a pasar los tokens a Figma con la skill `tokens-to-figma`, que deja Figma igual que el código y reescribe `figma/variables.json`.

Nunca se copia un valor de Figma a `tokens/tokens.json` para que coincidan, ni lo hace una persona ni un agente.

### 4. Si el cambio bueno es el de Figma, entra primero por los tokens

A veces la diferencia es una mejora: alguien ha probado en Figma un color o una medida mejores. Entonces:

1. **Se propone el cambio en el repositorio,** en una PR que cambia `tokens/tokens.json` o el contrato. Un token nuevo o un cambio de contrato los decide una persona, como siempre (sección «Permisos» de `AGENTS.md`).
2. **Cuando la PR se aprueba, se vuelve a pasar a Figma** con `tokens-to-figma`, en la misma PR, para que `figma/variables.json` quede al día.

Así, el cambio pasa una sola vez por la revisión, y Figma lo recibe ya aprobado.

### 5. Los tokens y Figma no tienen diferencias

Cada PR que cambia `tokens/tokens.json` vuelve a pasar los tokens a Figma y sube el `figma/variables.json` nuevo. Si no hay ningún conector de Figma, la PR lo dice y no se fusiona hasta que se pase.

### Cómo se comprueba

| Qué | Revisando el código |
|---|---|
| **Figma al día** | Cada token de `tokens/tokens.json`, salvo los breakpoints y las sombras, tiene su variable en `figma/variables.json`, con el mismo nombre y el mismo valor o alias. Cada sombra tiene su estilo de sombra |
| **Cambios en el orden bueno** | Una PR que cambia `tokens/tokens.json` también cambia `figma/variables.json`, y su `syncedAt` es posterior al cambio |
| **Ningún valor copiado de Figma** | Los cambios de `tokens/tokens.json` llegan por una PR revisada, nunca desde Figma |
| **Reflejos sin editar a mano** | `npm run tokens -- --check` pasa: el CSS y `docs/tokens.md` están al día con los tokens |
| **Storybook igual que el contrato** | Cada historia enseña las variantes, tamaños y estados que dice el contrato, y ninguno más |

## Consecuencias

### Lo que ganamos

- **Una sola versión de Faro:** quien dude de un valor mira `tokens/tokens.json`, y quien dude de un componente, su contrato.
- **Agentes más fiables:** un agente sabe qué archivo cambiar y no copia valores de Figma al código.
- **Cada cambio pasa por revisión:** también los que nacen en Figma, porque entran por una PR.
- **Diseño y código hablan igual:** las variables de Figma tienen los mismos nombres y valores que los tokens.

### Lo que cuesta

- **Probar en Figma no basta:** un cambio de diseño no cuenta hasta que entra en los tokens con su PR.
- **Cada cambio de tokens pide volver a pasarlos a Figma,** y para eso hace falta tener un conector de Figma.
- **Hasta que haya un script, la comparación es a mano:** hay que leer `figma/variables.json` frente a `tokens/tokens.json`.

### Próximos pasos

1. ~~Revisar y aceptar este ADR~~. Hecho: aceptado el 14/12/2026.
2. Un script que compare `tokens/tokens.json` con `figma/variables.json` y avise de las diferencias, como `npm run tokens -- --check`.
3. Pasar también los componentes a Figma (skill `components-to-figma`), para que sus propiedades reflejen los contratos.
