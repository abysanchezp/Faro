---
name: tokens-to-figma
description: Pasa todos los tokens de Faro (tokens/tokens.json) a variables, estilos de texto y estilos de sombra de Figma, y crea la página Fundamentos que los documenta. Úsala cuando alguien pida llevar o sincronizar los tokens con Figma, crear o actualizar las variables de Figma, o después de cambiar tokens/tokens.json si Figma tiene que quedar igual que el código. No sirve para los iconos (icons-to-figma) ni para los componentes (components-to-figma).
---

# tokens-to-figma

Pasa los tokens de Faro a un archivo de Figma para que diseño y código usen los mismos nombres y los mismos valores.

## Alcance

- **Pasa los tokens a Figma:** variables, estilos de texto, estilos de sombra y la página Fundamentos.
- **No pasa los iconos** (los pasa `icons-to-figma`) **ni los componentes** (los pasa `components-to-figma`).
- **No cambia los tokens.** La fuente es siempre `tokens/tokens.json`. Si en Figma algo no cuadra con el código, se arregla en el código y se vuelve a pasar.

## Archivos que lee

- `tokens/tokens.json`: los tokens, sus valores, sus alias y sus descripciones. Hoy es el único archivo de `tokens/` con tokens; si hay más `tokens/*.json` (salvo `contrast-pairs.json`, que no son tokens), se leen todos.
- `tokens/README.md`: los tres niveles, cómo se nombran los tokens y sus reglas de uso. Las reglas de uso deciden dónde se ofrece cada variable (paso 4).
- `src/styles/tokens.css`: el nombre de la variable CSS de cada token (`--semantic-color-background-brand-default`).
- `src/styles/theme.css`: el nombre corto que usa el código para los tokens que tienen clase de Tailwind (`--color-background-brand`). Hace falta para el nombre de código del paso 5.

## Pasos

### 1. Prepara el conector

- **Con el MCP de Figma** (herramienta `use_figma`): carga antes la skill `figma-use`, como pide el MCP, y abre una sesión con `create_session` sobre el archivo.
- **Con figma-cli:** mira su ayuda para saber cómo se ejecuta código de plugin en un archivo y usa el mismo código que con el MCP.
- Si no hay ningún conector de Figma conectado, para y dilo. No inventes otro camino.
- Pide a la persona el enlace del archivo de Figma si no lo ha dado.

### 2. Crea las tres colecciones

Crea, o reutiliza si ya existen, tres colecciones con un solo modo (`Faro`):

| Colección | Nivel de `tokens.json` | Valor de cada variable |
|---|---|---|
| `Primitives` | `primitive` | El valor real |
| `Semantic` | `semantic` | Un alias a una variable de `Primitives`, el mismo que en el código |
| `Component` | `component` | Un alias a una variable de `Semantic`, el mismo que en el código |

- **El nombre de cada variable es la ruta del token sin el nivel, con `/` en lugar de `.`**, así que queda en carpetas: `semantic.color.background.brand.default` → `color/background/brand/default` en `Semantic`, y `component.button.radius` → `button/radius` en `Component`. Se respetan los guiones (`border-width/focus`).
- **La descripción de cada variable es la `$description` del token.**
- **Los breakpoints (`primitive.breakpoint.*`) no se pasan.**
- **Si una variable ya existe, se actualiza** (valor, alias, descripción, ámbito y nombre de código); no se duplica.
- **Si en Figma hay variables que ya no están en los tokens, no las borres:** haz una lista y pregunta antes de borrarlas.

### 3. Convierte cada valor al tipo que Figma necesita

| `$type` del token | Tipo en Figma | Cómo se convierte |
|---|---|---|
| `color` | `COLOR` | Usa el `hex` del token (el respaldo en sRGB, porque Figma no entiende oklch) y su `alpha`. |
| `dimension` | `FLOAT` | En píxeles: los `rem` se multiplican por 16 (`1.5rem` son 24) y los `px` se quedan igual. |
| `fontFamily` | `STRING` | El nombre de la familia que Figma pueda cargar, no la pila entera. `Nunito Variable` es el nombre de Fontsource: en Figma es `Nunito`. Si ninguna familia de la pila está en Figma, usa la primera con nombre real y dilo en el resultado. |
| `fontWeight` | `FLOAT` | El número: 400, 500, 600 o 700. |
| `number` | `FLOAT` | El número tal cual (grosor del trazo de los iconos). |
| `duration` | `FLOAT` | En milisegundos (`150`). |
| `cubicBezier` | `STRING` | En CSS: `cubic-bezier(0.4, 0, 0.2, 1)`. |
| `shadow` | — | No hay variables de sombra en Figma: es un estilo de sombra (paso 7). |

### 4. Ofrece cada variable solo donde tiene sentido

Figma deja elegir en qué campos aparece cada variable (sus ámbitos, `scopes`). Ponlos según la carpeta del token:

| Tokens | Ámbitos |
|---|---|
| Todos los de `Primitives` | Ninguno (`[]`). Nadie los usa directamente: solo sirven de alias. |
| `color/background/*` y `*/background/*` | Relleno de marcos y de formas (`FRAME_FILL`, `SHAPE_FILL`) |
| `color/text/*` y `*/text/*` | Relleno de texto (`TEXT_FILL`) |
| `color/icon/*` y `*/icon/*` | Trazo y relleno de formas (`STROKE_COLOR`, `SHAPE_FILL`): los iconos de Tabler se dibujan con trazo, y cuando una persona los vectoriza a mano el color pasa al relleno. Figma no puede limitarlo a los vectores; es lo más cercano. |
| `color/border/*` y `*/border/*` | Trazo (`STROKE_COLOR`) |
| `radius/*` y `*/radius*` | Radio de las esquinas (`CORNER_RADIUS`) |
| `space/*`, `*/gap*` y `*/padding*` | Huecos y márgenes interiores (`GAP`) |
| `size/*`, `*/height`, `*/width`, `*/max-width`, `*/icon-size`, `*/icon-container-size` y `*/message-icon-size` | Ancho y alto (`WIDTH_HEIGHT`) |
| `border-width/*`, `*/border-width/*`, `stroke-width/*` y `*/*icon-stroke` | Grosor del trazo (`STROKE_FLOAT`) |
| `font-size/*` y `*/font-size` | Tamaño de letra (`FONT_SIZE`) |
| `line-height/*` y `*/line-height` | Interlineado (`LINE_HEIGHT`) |
| `font-weight/*` y `*/font-weight` | Peso de letra (`FONT_WEIGHT`) |
| `motion/*`, `*/transition/*` y `*/spinner/*` | Ninguno: Figma no tiene campos de animación. |

Si aparece una carpeta nueva que no está en esta tabla, no le pongas «todos los ámbitos»: pregunta y añádela a la tabla en la misma PR.

### 5. Guarda el nombre del código en cada variable

Cada variable guarda su nombre del código en la sintaxis de código de Figma para la web (`setVariableCodeSyntax('WEB', …)`). Así, quien la inspeccione en Figma ve el mismo nombre que en el código:

- **Si el token tiene clase de Tailwind**, se usa su variable de `src/styles/theme.css`: `color/background/brand/default` → `var(--color-background-brand)`. Para encontrarla, busca en `theme.css` la línea cuyo valor es la variable de `tokens.css` del token.
- **Si no la tiene** (los primitivos y algunos tokens de componente), se usa su variable de `src/styles/tokens.css`: `color/gray/500` → `var(--primitive-color-gray-500)`.

### 6. Crea los estilos de texto

Un estilo de texto por cada papel de `semantic.font-size` (`display`, `heading`, `title`, `body`, `label` y `caption`), con el nombre del papel. Cada estilo enlaza sus cuatro propiedades a variables:

- `fontFamily` → `font-family/sans` de `Primitives` (`STRING`, con el nombre de la familia). No hay familia en `Semantic`.
- `fontSize` → `font-size/<papel>` de `Semantic` (`FLOAT`, en píxeles).
- `fontWeight` → `font-weight/<papel>` de `Semantic` (`FLOAT`: 400, 500, 600 o 700).
- `lineHeight` → `line-height/<papel>` de `Semantic` (`FLOAT`, en píxeles: Figma solo enlaza el interlineado en píxeles).

Antes de enlazar, carga la fuente con su estilo (400 `Regular`, 500 `Medium`, 600 `SemiBold`, 700 `Bold`). En la descripción del estilo pon su clase del código (`text-heading`).

### 7. Crea los estilos de sombra

Un estilo de sombra por cada token `shadow`: `elevation/sm`, `elevation/md` y `elevation/lg` (de `semantic.elevation`) y uno por componente (`card/elevation`, `dialog/elevation`, `toast/elevation`). Cada sombra enlaza su color, sus desplazamientos, su desenfoque y su extensión a las variables `shadow/*` de `Primitives`, siguiendo la cadena de alias del token. En la descripción, pon el token del que sale.

### 8. Crea la página Fundamentos

Una página `Fundamentos` que documenta los tokens de forma visual. Todo lo que se dibuja está enlazado a sus variables o estilos, para que cambie solo cuando cambien los tokens. Usa auto layout y los tokens de Faro también para maquetar la página.

- **Color:** una muestra por variable de `Semantic`, agrupada por carpeta (`background`, `text`, `icon`, `border`) y por rol (`neutral`, `brand`, `info`, `success`, `warning`, `error`). Debajo de cada muestra, su nombre de Figma y su nombre de código. Después, la paleta de `Primitives`.
- **Tipografía:** una línea de ejemplo por estilo de texto, con su tamaño, peso e interlineado en píxeles.
- **Espaciado y tamaños:** una barra por variable de `space` y de `size`, con su medida.
- **Radios y bordes:** un cuadrado por variable de `radius` y de `border-width`.
- **Sombras:** una tarjeta por estilo de sombra.
- **Movimiento:** una tabla con la duración y la curva de cada token de `motion`.
- **Componentes:** una tabla por componente con sus variables de `Component` y la variable de `Semantic` a la que apuntan.

### 9. Escribe `figma/variables.json`

Guarda lo que hay en Figma después de pasar los tokens, para poder comparar en la próxima vez:

```json
{
  "syncedAt": "2026-12-14T10:30:00Z",
  "figmaFile": "<clave del archivo de Figma>",
  "collections": {
    "Primitives": [
      { "name": "color/gray/500", "token": "primitive.color.gray.500", "id": "VariableID:…", "type": "COLOR", "value": "#6a7282", "scopes": [], "codeSyntax": "var(--primitive-color-gray-500)" }
    ],
    "Semantic": [
      { "name": "color/background/brand/default", "token": "semantic.color.background.brand.default", "id": "VariableID:…", "type": "COLOR", "alias": "Primitives/color/brand/600", "scopes": ["FRAME_FILL", "SHAPE_FILL"], "codeSyntax": "var(--color-background-brand)" }
    ],
    "Component": []
  },
  "textStyles": [
    { "name": "heading", "fontFamily": "Primitives/font-family/sans", "fontSize": "Semantic/font-size/heading", "fontWeight": "Semantic/font-weight/heading", "lineHeight": "Semantic/line-height/heading" }
  ],
  "effectStyles": [
    { "name": "elevation/md", "token": "semantic.elevation.md" }
  ],
  "skipped": ["primitive.breakpoint.100"]
}
```

- `syncedAt` es la fecha y la hora en que terminó, en UTC y en formato ISO 8601.
- `skipped` lista los tokens que no se han pasado y, si los hay, los avisos (una familia que Figma no tiene, una carpeta sin ámbito).
- Si la carpeta `figma/` es nueva, añade su línea en «Dónde está cada cosa» de `AGENTS.md`.

## Resultado

- **En Figma:** las colecciones `Primitives`, `Semantic` y `Component` con sus variables, los estilos de texto, los estilos de sombra y la página `Fundamentos`.
- **En el repositorio:** `figma/variables.json` con la fecha en `syncedAt`, en una rama y con una PR, como cualquier otro cambio.
- **En la respuesta:** cuántas variables se han creado, actualizado y saltado, y la lista de lo que hay que decidir (variables de Figma que ya no están en los tokens, familias que Figma no tiene, carpetas sin ámbito).

## Checklist

Antes de terminar, comprueba:

- [ ] Hay una variable por token, salvo los breakpoints y las sombras: el número de variables de cada colección es el de tokens de su nivel menos esos.
- [ ] Ninguna variable de `Semantic` tiene un valor real: todas son alias de `Primitives`. Ninguna de `Component` tiene un valor real: todas son alias de `Semantic`.
- [ ] Cada alias apunta a la misma variable que el alias del token en `tokens.json`.
- [ ] Los nombres son las rutas del código, en carpetas, sin el nivel y sin duplicados.
- [ ] Ninguna medida está en rem: todas están en píxeles (1rem = 16px).
- [ ] Ninguna variable tiene «todos los ámbitos»; las de `Primitives` no tienen ninguno, y las de `icon` solo tienen trazo y relleno de formas.
- [ ] Cada variable tiene su nombre de código y coincide con `theme.css` o, si no tiene clase, con `tokens.css`.
- [ ] Hay seis estilos de texto, y en cada uno la familia, el tamaño, el peso y el interlineado están enlazados a variables.
- [ ] Hay un estilo de sombra por token `shadow`, enlazado a las variables `shadow/*`.
- [ ] La página `Fundamentos` existe y sus muestras están enlazadas a las variables, no tienen colores ni medidas escritos a mano.
- [ ] `figma/variables.json` existe, cumple el formato del paso 9 y su `syncedAt` es la fecha de hoy.
- [ ] No se ha borrado nada de Figma sin preguntar.
