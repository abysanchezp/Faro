---
name: components-to-figma
description: Pinta en Figma un componente de Faro desde el código, con las propiedades que fija docs/figma-map.md y el aspecto de su historia principal de Storybook, y lo coloca en una cuadrícula de variantes documentada en su propia página. Úsala cuando alguien pida pasar, llevar o actualizar un componente en Figma, o después de cambiar un componente o su contrato si Figma tiene que quedar igual. No sirve para los tokens (tokens-to-figma), los iconos (icons-to-figma) ni para crear el contrato de un componente nuevo (ds-component-creator).
---

# components-to-figma

Pinta en Figma un componente de Faro para que diseño use el mismo componente que el código, con los mismos nombres, propiedades y aspecto.

## Alcance

- **Pinta en Figma un componente:** el component set con todas sus variantes, en una cuadrícula documentada, en su propia página.
- **Las propiedades las decide `docs/figma-map.md`:** sus nombres, tipos, valores y orden.
- **Cómo se ve lo decide su historia principal de Storybook** (`PorDefecto`): el contenido, los iconos y qué está visible por defecto.
- **La skill no cambia ninguna de las dos cosas.** Si el mapa o la historia están mal, se arreglan en el código (en el contrato, en `figma/reglas.json` o en la historia) y se vuelve a usar la skill ([ADR-003](../../../docs/adr/003-fuente-de-verdad.md)).
- **Requisitos:**
  - `tokens-to-figma` ya ejecutada: las variables, los estilos de texto y los de sombra están en Figma;
  - `icons-to-figma` ya ejecutada: la página `Icons` existe;
  - los componentes que lleva dentro (`composedOf` del contrato) ya están en Figma (paso 1 de «Antes de dibujar»).
- **No cubre crear el contrato** de un componente nuevo: eso es `ds-component-creator`.

## Archivos que lee

- **`docs/figma-map.md`:** las propiedades y las capas del componente. Antes de leerlo, ejecuta `npm run figma-map` para que esté al día.
- **`contracts/<componente>.json`:** su `anatomy` (las capas), sus `states` (los estados), su `composedOf` (los componentes que lleva dentro) y sus `tokens`.
- **`src/components/<Componente>.stories.tsx`:** sus historias. La principal es `PorDefecto`, con las `args` del `meta` más las suyas.
- **`figma/variables.json`:** las variables y los estilos de Figma, con sus IDs.
- **`figma/components.json`:** los componentes que ya están en Figma. Si no existe, es que todavía no hay ninguno.
- **`tokens/tokens.json`:** para seguir la cadena de alias de un token hasta su variable o su estilo de texto.

## Antes de dibujar

### 1. Comprueba los componentes que lleva dentro

Si el contrato tiene `composedOf` (por ejemplo, Dialog y Toast llevan Button), busca cada uno en `figma/components.json`:

- **Si falta alguno, para** y di cuál hay que pasar antes con esta skill.
- **Nunca se dibuja a mano un componente que ya existe:** lo que lleva dentro es una instancia suya.

### 2. Captura la historia principal

Abre Storybook (`npm run storybook`) y haz una captura de la historia `PorDefecto` del componente (por ejemplo, con Playwright en `http://localhost:6006/iframe.html?id=componentes-button--por-defecto`). Es el modelo: el componente en Figma tiene que verse igual.

Prepara también el conector de Figma, como en `tokens-to-figma`: con el MCP de Figma, carga la skill `figma-use` y abre una sesión con `create_session`. Si no hay conector, para y dilo.

## Pasos

### 3. Nombres en inglés

Todo lo que se crea en Figma se nombra en inglés: páginas, marcos, capas, propiedades, valores y etiquetas. Solo el contenido de ejemplo (los textos que salen de las historias) va en el idioma de la historia.

### 4. Las propiedades, exactamente como dice el mapa

- **Las propiedades son las de `docs/figma-map.md`,** con sus nombres, tipos, valores y orden. No se añade, quita ni renombra ninguna.
- **En el orden, las variantes van siempre detrás.** Figma pone primero las propiedades normales (textos, booleanas e iconos) y después las variantes, y no deja cambiarlo. Así que cada grupo va en el orden del mapa: primero las normales y después las variantes. Es lo que compara el check `drift` de `npm run checks`.
- **El valor por defecto de cada propiedad sale de las `args` de la historia principal,** y si la historia no lo dice, del `default` del contrato.
- **El contenido de ejemplo también sale de la historia principal:** los textos, los iconos y lo que va en `children` o `footer`. Nunca se inventa.
- **Si una variante necesita otro texto o icono,** sale de su propia historia (por ejemplo, `SoloIcono` para `iconOnly=true`).
- **Si una propiedad o un valor por defecto no se puede sacar** del mapa ni de las historias, y cambia cómo se ve el componente, para y pregunta.

### 5. Lo que lleva dentro, como instancias

Lo que lleva dentro otro componente (el botón de cerrar de Dialog, los botones de un `footer`) es una instancia de ese componente, con sus propiedades puestas como en el código. Por ejemplo, el botón de cerrar de Toast es un Button con `variant=ghost`, `size=sm`, `iconOnly=true` e `icon` = X.

### 6. Las capas, con los nombres de anatomy

- **Cada capa se llama como su parte de `anatomy`**, en inglés y en camelCase, como las props: `iconStart`, `icon`, `label`, `message`. `docs/figma-map.md` ya las da así, en la tabla «Capas».
- **La parte `root` es el propio componente** (cada variante), no una capa dentro de él.
- **Si el código tiene un `div` o un `span` que agrupa partes y no está en `anatomy`,** no se inventa una capa: para y propón añadir esa parte al contrato ([ADR-003](../../../docs/adr/003-fuente-de-verdad.md)).
- **Las únicas capas que no salen de `anatomy` son las capas de ayuda de Figma.** Dibujan algo que el contrato ya dice, pero que en el código pinta el CSS o el navegador, o enseñan contenido de ejemplo. Son estas, y no se añade ninguna otra sin cambiar esta lista:

  | Capa | Dónde va | Qué dibuja |
  |---|---|---|
  | `focusRing` | Dentro de la parte que lleva el foco, con posición absoluta | El anillo doble del estado `focus`, con los tokens que el contrato da a ese estado. Dentro lleva un rectángulo `focus` con el anillo de color. |
  | `placeholder` y `value` | Dentro de `control` | Los dos textos que puede tener un campo, cada uno con su propiedad de `docs/figma-map.md`. |
  | Contenido de ejemplo | Dentro de un hueco (`body`, `footer`) | Lo que la historia pone en `children` o `footer`: un texto o instancias de otros componentes. Se llama como el componente (`Button`, `Textarea`) o `content` si es un texto. |

- **Una capa de ayuda nunca añade nada que el código no tenga:** ni un color, ni una parte, ni un estado. Si hace falta algo así, se cambia antes el contrato.

### 7. Los iconos, como instancias de la página Icons

- **Cada icono es una instancia de su componente de la página `Icons`.**
- **Las propiedades `INSTANCE_SWAP` usan esos componentes** como valor por defecto y como opciones preferidas.
- **Si falta un icono** (por ejemplo, uno que solo sale en las historias), avisa de cuál es y añádelo con `icons-to-figma` antes de seguir.

### 8. Los textos, con su estilo de texto

- **Cada texto usa el estilo de texto de Figma al que lleva su token.** Por ejemplo, `component.button.font-size` apunta a `semantic.font-size.label`, así que el texto del botón usa el estilo `label`. Sigue la cadena de alias en `tokens/tokens.json`.
- **Solo si no hay estilo,** enlaza las variables sueltas (tamaño, peso, interlineado y familia) y avisa de que falta un estilo de texto, para que se pueda decidir si se crea uno o se deja sin estilo.

### 9. Ningún valor suelto

- **Colores, espacios, radios, sombras y grosores de borde, enlazados a variables o estilos,** siguiendo los `tokens` del contrato. Nunca se escribe un valor a mano.
- **Las medidas de un componente no tienen tokens.** Por ejemplo, el ancho de una tarjeta: sale de la captura de su historia.
- **Si falta una variable para un valor que sí tiene token,** para: hay que volver a pasar los tokens con `tokens-to-figma`.

### 10. Auto layout y una página por componente

- **El componente y sus capas usan auto layout,** con los huecos y los márgenes enlazados a sus variables.
- **Cada componente va en su propia página,** que se llama como el componente (`Button`). Si ya existe, se actualiza: no se crea otra.

## La cuadrícula de variantes

Una cuadrícula que sirve para cualquier componente.

### El marco

- **Todo va dentro de un único marco que se llama como el componente** (`Button`):
  - fondo blanco (`color/background/neutral/default`);
  - esquinas redondeadas (`radius/*`);
  - margen por dentro (`space/*`).
- **Dentro, de arriba abajo:**
  1. **`Title`:** el nombre del componente, como título grande en negrita (estilo `heading`), sin descripción;
  2. **`Divider`:** una línea fina gris de lado a lado (`color/border/neutral/default`, `border-width/default`);
  3. **la cuadrícula.**
- **Nada queda fuera del marco.**
- **Si el componente no tiene variantes,** es un solo componente dentro del marco, sin cuadrícula.

### El component set es la cuadrícula

- **El component set es la propia cuadrícula:** las variantes van dentro, en filas y columnas.
- **Las etiquetas van fuera del component set,** pero dentro del marco.
- **Las filas y las columnas se agrupan de la misma forma: en niveles, uno por propiedad.**

### Filas

- **Las filas son las dos primeras variantes del mapa, en su orden.** La primera es el grupo de fuera y la segunda, el de dentro.
- **Por ejemplo, en Button:** `variant` agrupa a `primary`, `secondary`, `ghost` y `error`, y dentro de cada una van `sm`, `md` y `lg`.
- **Si solo hay una variante,** las filas tienen un solo nivel.

### Columnas

- **Las columnas son las demás variantes del mapa, en su orden.** Cada una es un nivel de grupo; por ejemplo, `fullWidth`.
- **Las booleanas que no son estados del contrato** (como `fullWidth` o `iconOnly`) son un nivel de grupo.
- **En el último nivel van, por este orden:**
  1. una columna por cada valor de `state`;
  2. una columna por cada booleana que es un estado del contrato (`states.authored`, como `disabled`, `isLoading` o `invalid`), con el valor `true`. En esas columnas, `state` va en su valor por defecto y las demás booleanas de estado, en `false`.
- **Si no hay ni `state` ni booleanas de estado,** el último nivel son las propias columnas, una por valor.
- **Si no quedan variantes para las columnas,** hay una sola columna.
- **Todos los grupos de un mismo nivel tienen las mismas columnas.**
- **Las propiedades `TEXT`, `BOOLEAN` e `INSTANCE_SWAP` no crean filas ni columnas.** Se quedan en su valor por defecto.

### Etiquetas

- **Cada etiqueta es una capa `Label`.** Son textos pequeños en lila (estilo `caption`), centrados con su fila, su columna o su grupo.
- **El nombre de la propiedad no aparece nunca solo,** ni como título de un nivel ni de una fila o columna. Cada etiqueta lleva solo el valor: «primary», «sm», «md», «hover».
- **Si los valores son `false` y `true`,** la etiqueta lleva el nombre de la propiedad, dos puntos y el valor, porque solos no se entienden: «fullWidth: false», «disabled: true», «isLoading: true».

### Corchetes

- **Cada grupo tiene una línea lila en forma de corchete** (capa `Bracket`) que abarca todo lo que contiene:
  - en las columnas, horizontal y encima;
  - en las filas, vertical y a la izquierda.
- **Su etiqueta va centrada junto al corchete.**

### Casillas

- **Cada variante va centrada en su casilla.**
- **Las casillas de una misma columna tienen el mismo ancho, y las de una misma fila, el mismo alto.** Las de `fullWidth=true` son más anchas.
- **Una línea discontinua lila separa cada casilla** (capa `Separator`), en horizontal y en vertical.

### El lila

- **El lila de las etiquetas, los corchetes y los separadores es el de Figma para los componentes (`#9747FF`).**
- **No es un token de Faro:** solo documenta la cuadrícula y no forma parte del componente. Es lo único de la página que no está enlazado a una variable.

## Al acabar

### Compara con Storybook

- **Haz una captura de cada variante principal y ponla al lado de su historia de Storybook.** Las variantes principales son la de `PorDefecto`, más una por cada historia que enseñe una variante (por ejemplo, `Variantes`, `Tamanos`, `Estados` o `SoloIcono`).
- **Compara el contenido, el tamaño, el color, el texto y qué se ve y qué no.**
- **Si no se parecen, arréglalo antes de seguir.**

### Revisa la cuadrícula

Haz una captura de la cuadrícula y comprueba:

- el título y la línea están dentro del marco;
- no hay casillas vacías ni variantes fuera de su sitio;
- cada grupo tiene su corchete y su etiqueta.

### Lo que no está resuelto

- **Si algo no está resuelto en el mapa y cambia cómo se ve el componente,** para y pregunta.
- **Lo que no cambia cómo se ve lo decides tú,** por ejemplo el orden de una etiqueta o un margen de la cuadrícula. Apúntalo en la PR, en una lista «Decisiones que he tomado».

## Resultado

- **En Figma:** el componente en su página, con su cuadrícula de variantes.
- **`figma/components.json`:**
  - si no existe, créalo y añade su línea en «Dónde está cada cosa» de `AGENTS.md`;
  - una entrada por componente, que se actualiza si ya estaba;
  - las propiedades, tal como han quedado en Figma y en el orden en que las da Figma (`componentPropertyDefinitions`), no en el del mapa.

  ```json
  {
    "figmaFile": "<clave del archivo de Figma>",
    "components": [
      {
        "name": "Button",
        "file": "src/components/Button.tsx",
        "page": "Button",
        "id": "<ID del component set>",
        "key": "<clave del component set>",
        "syncedAt": "2026-12-18T10:30:00Z",
        "properties": [
          { "name": "children", "type": "TEXT", "default": "Guardar" },
          { "name": "variant", "type": "VARIANT", "values": ["primary", "secondary", "ghost", "error"], "default": "primary" },
          { "name": "iconStart", "type": "INSTANCE_SWAP", "default": "Plus" },
          { "name": "iconStart.", "type": "BOOLEAN", "default": false }
        ]
      }
    ]
  }
  ```

- **`figma/variables.json`:**
  - se vuelve a escribir si las variables o los estilos de Figma han cambiado durante el trabajo (por ejemplo, porque se ha vuelto a pasar `tokens-to-figma`);
  - esta skill no crea variables ni estilos.
- **`docs/componentes.md`:** no se edita a mano. Ejecuta `npm run checks`: el check `drift` compara lo que has guardado en `figma/components.json` con `docs/figma-map.md` (nombre, tipo, valores, valor por defecto y orden de cada propiedad) y, si coincide, la columna **Figma** del componente sale con ✅.
- **En una rama y con una PR,** como cualquier otro cambio, con la lista «Decisiones que he tomado».

## Checklist

Antes de terminar, comprueba:

- [ ] Se ve igual que su historia de Storybook.
- [ ] Todos los nombres en Figma están en inglés.
- [ ] Cada propiedad es igual que en el mapa (nombre, tipo, valores y orden, con las variantes detrás), con el valor por defecto de la historia principal.
- [ ] Ningún texto ni contenido está inventado: todo sale de las historias.
- [ ] Los componentes de dentro son instancias, y los iconos, instancias de la página `Icons`.
- [ ] Los textos tienen su estilo de texto.
- [ ] Ningún valor suelto: colores, espacios, radios, sombras y bordes enlazados a variables o estilos.
- [ ] Las capas tienen los nombres de `anatomy`, en inglés y en camelCase. Las únicas que no están en `anatomy` son las capas de ayuda del paso 6.
- [ ] La cuadrícula está dentro de un marco con el título y la línea, sin descripción.
- [ ] Las filas y las columnas están agrupadas por niveles, y cada grupo tiene su corchete y su etiqueta lila.
- [ ] Ningún nombre de propiedad aparece suelto: solo el valor, salvo en las de `false` y `true`, que llevan «nombre: valor».
- [ ] Hay una línea discontinua lila entre cada casilla.
- [ ] `figma/components.json` tiene el componente con sus propiedades tal como han quedado en Figma, y `npm run checks` da ✅ en su columna Figma de `docs/componentes.md`.
