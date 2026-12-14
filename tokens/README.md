# Cómo se construye un token en Faro

Manual para crear cualquier token nuevo con la misma estructura. Los tokens de Faro viven en **`tokens/tokens.json`**, que es la única fuente de colores, fuentes, espaciados, radios y sombras ([ADR-001](../docs/adr/001-alcance.md), principio 1).

Un **token** es un valor de diseño con nombre: en lugar de escribir `#d81b5f`, se usa un nombre como `color.background.brand.default`. Si el valor cambia, se cambia en un solo sitio.

## 1. Los tres niveles

Todo token pertenece a uno de estos tres niveles. Cada uno es un grupo de primer nivel en `tokens.json`.

| Nivel | Grupo | Qué guarda | Su valor es… | Ejemplo |
|---|---|---|---|---|
| **Primitive** | `primitive` | Los valores en bruto, sin significado: la paleta, la escala de espaciado, las fuentes… | **Un valor real** (un color, una medida, una fuente) | `primitive.color.brand.600` = #D81B5F |
| **Semantic** | `semantic` | El **para qué** se usa un valor en todo el design system: fondo de una acción principal, texto secundario, borde de error… | **Un alias a un token `primitive`** | `semantic.color.background.brand.default` → `{primitive.color.brand.600}` |
| **Component** | `component` | Las decisiones de **un componente concreto**: el fondo del botón `solid`, el radio de Card… | **Un alias a un token `semantic`** | `component.button.background.brand.default` → `{semantic.color.background.brand.default}` |

### La regla de los alias: cada nivel solo apunta al de abajo

```
component  ──alias──▶  semantic  ──alias──▶  primitive  ──▶  valor real
```

- **`primitive`** es el único nivel con valores reales. No contiene ningún alias.
- **`semantic`** solo contiene alias a `primitive`. Nunca lleva valores reales ni apunta a `component`.
- **`component`** solo contiene alias a `semantic`. **Nunca se salta un nivel** para apuntar a `primitive`, ni lleva valores reales.
- Nunca se apunta hacia arriba ni dentro del mismo nivel. Si dos tokens semánticos deben tener el mismo valor, los dos apuntan al mismo primitivo.

¿Por qué? Si un componente apuntara directamente a `primitive.color.brand.600`, cambiar el color de las acciones principales obligaría a revisar cada componente. Con la cadena completa basta con cambiar un alias en `semantic`.

**Qué usa cada parte del código:**

- **Los componentes** usan sus tokens de `component` o, si no los tienen, tokens de `semantic`.
- **Las pantallas** usan los componentes y, para colocar, tokens de `semantic`.
- **Nadie usa `primitive` directamente** fuera de `tokens.json`. Los primitivos son la materia prima de los otros niveles.

## 2. Cómo se nombran los tokens de color

Los tokens de color de los niveles `semantic` y `component` siguen esta fórmula:

```
[category].[element].[role].[modifier].[state]
```

| Parte | Qué dice | Obligatoria | Valores permitidos |
|---|---|---|---|
| **category** | El tipo de valor | Sí | `color` |
| **element** | Qué parte se pinta | Sí | `background` (fondo), `text` (texto), `icon` (icono), `border` (borde) |
| **role** | Para qué sirve | Sí | `neutral` (sin significado especial), `brand` (marca y acciones principales), `info` (información), `success` (correcto), `warning` (aviso), `error` (error o acción peligrosa). En `border`, también `focus` (anillo de foco del teclado: `default` es el anillo de color y `inverted`, el blanco de fuera) |
| **modifier** | Una variante del rol | No | `subtle` (más suave), `strong` (más intenso), `inverted` (para usar sobre un fondo oscuro o de color) |
| **state** | Cómo está el elemento | No | `hover` (ratón encima), `pressed` (pulsado), `disabled` (desactivado) |

Ejemplos:

| Token | Qué significa |
|---|---|
| `color.background.brand.default` | Fondo de una acción principal, en reposo |
| `color.background.brand.hover` | Fondo de una acción principal, con el ratón encima |
| `color.background.error.subtle` | Fondo suave para un aviso de error |
| `color.text.neutral.default` | Texto normal |
| `color.text.neutral.subtle` | Texto secundario, como una ayuda o una hora |
| `color.text.brand.inverted` | Texto sobre el fondo de marca, como el del botón principal |
| `color.border.neutral.strong` | Borde de un campo de texto |
| `color.border.error` | Borde de un campo con error |
| `color.border.focus.default` | Anillo de foco interior, de color |
| `color.border.focus.inverted` | Anillo de foco exterior, blanco |

### En el nivel `component`

Se sigue **el mismo orden que en `semantic`, con el componente delante**. En los colores se omite `color`, porque el elemento (`background`, `text`, `icon` o `border`) ya dice que es un color:

```
component.[component].[element].[role].[modifier].[state]
```

Por ejemplo:

| Token | Apunta a | Qué significa |
|---|---|---|
| `component.button.background.brand.default` | `{semantic.color.background.brand.default}` | Fondo del botón solid en reposo |
| `component.button.background.brand.hover` | `{semantic.color.background.brand.hover}` | Fondo del botón solid con el ratón encima |
| `component.button.icon.brand.inverted` | `{semantic.color.icon.brand.inverted}` | Icono del botón solid |

El resto de valores del componente se nombran por la propiedad y, si cambian con el tamaño o con la parte del componente, por ese tamaño o esa parte:

| Token | Apunta a | Qué significa |
|---|---|---|
| `component.button.radius` | `{semantic.radius.full}` | Esquinas del botón |
| `component.button.padding-x.md` | `{semantic.space.lg}` | Relleno lateral del botón md |
| `component.input.font-size.label` | `{semantic.font-size.label}` | Tamaño de la etiqueta del campo |
| `component.card.elevation` | `{semantic.elevation.md}` | Sombra de la tarjeta elevated |

Hay un token por cada parte del componente que tenga color, espaciado, borde, radio, tipografía o sombra, y por cada variante y estado que cambie algo. Su `$description` dice para qué sirve en el componente.

### Reglas de los nombres

- **Siempre en ese orden.** Las partes opcionales se omiten; nunca se cambian de sitio.
- **En inglés, en minúsculas y con palabras completas** (`background`, no `bg`). Los nombres son código ([ADR-001](../docs/adr/001-alcance.md), principio 5).
- **Por su uso, nunca por su aspecto:** `color.text.error.default`, no `color.text.red`. El color concreto solo aparece en `primitive`.
- **Un nombre no puede ser a la vez token y grupo.** En DTCG, un token no puede tener tokens dentro. Por eso, en cuanto un rol tiene estados o modificadores, su valor en reposo se llama `default`: `color.background.brand.default` y `color.background.brand.hover`, nunca `color.background.brand` a secas junto a `color.background.brand.hover`. Si un rol no tiene nada debajo, se queda sin `default`: `color.border.error`.
- **Cada parte es un grupo en el JSON.** `color.background.brand.default` se escribe como grupos anidados: `color` → `background` → `brand` → `default`.

Los primitivos no siguen esta fórmula, porque no tienen significado: se nombran por la paleta y el paso de la escala, como `primitive.color.gray.500` o `primitive.spacing.400`.

## 3. El formato DTCG

`tokens.json` sigue el formato **DTCG** (Design Tokens Community Group), el estándar del W3C para guardar tokens.

### Cada token tiene `$value` y `$description`

```json
"default": {
  "$value": "{primitive.color.brand.600}",
  "$description": "Fondo de la marca y las acciones principales, con texto encima. Contraste con color.text.brand.inverted: 4,95 a 1."
}
```

- **`$value`:** el valor real (en `primitive`) o un alias (en `semantic` y `component`).
- **`$description`:** obligatoria en Faro, aunque DTCG no la exige. Dice para qué sirve el token en español. Si es un color que lleva texto encima, indica también su contraste con ese texto, como pide el [ADR-001](../docs/adr/001-alcance.md) (principio 4).

### El `$type` va en el grupo

El `$type` se declara **una vez en el grupo** y lo heredan todos los tokens de dentro. No se repite en cada token.

**Única excepción:** un token que está directamente dentro de un componente, sin un grupo propio, como `component.button.radius`. El grupo `button` mezcla colores, medidas y pesos, así que no puede tener un solo `$type`. Por eso ese token lleva el suyo.

```json
"color": {
  "$type": "color",
  "background": {
    "brand": {
      "default": { "$value": "{primitive.color.brand.600}", "$description": "…" },
      "hover": { "$value": "{primitive.color.brand.700}", "$description": "…" }
    }
  }
}
```

Tipos que usa Faro:

| `$type` | Para qué | Formato del valor real |
|---|---|---|
| `color` | Colores | `{ "colorSpace": "oklch", "components": [L, C, H], "alpha": 1, "hex": "#…" }`. El `hex` es la versión de respaldo |
| `dimension` | Espaciados, radios, bordes, tamaños de texto, interlineados, sombras y breakpoints | `{ "value": 0.25, "unit": "rem" }` o `{ "value": 1, "unit": "px" }` |
| `fontFamily` | Familias tipográficas | Una lista de fuentes por orden de preferencia: `["Nunito Variable", "Nunito", …]` |
| `fontWeight` | Pesos de texto | Un número: `400`, `500`, `600` o `700` |
| `shadow` | Sombras de elevación (solo en `semantic`) | Un objeto con sus piezas: `{ "color", "offsetX", "offsetY", "blur", "spread" }`. Cada pieza es un alias a `primitive.shadow` |

### Los alias se escriben como `{ruta.del.token}`

Un alias es la ruta completa del token al que apunta, desde el grupo de primer nivel, separada por puntos y entre llaves:

```json
"$value": "{primitive.color.brand.600}"
```

- **Siempre la ruta completa**, empezando por `primitive` o `semantic`.
- **Siempre a un token**, nunca a un grupo: `{primitive.color.brand.600}`, no `{primitive.color.brand}`.
- **El token y su alias deben ser del mismo `$type`:** un color solo apunta a otro color.

### Nombres válidos en DTCG

- No pueden empezar por `$`, que está reservado para `$value`, `$type`, `$description`…
- No pueden contener `.`, `{` ni `}`, porque se usan en los alias.
- Los pasos numéricos van como texto y con ceros delante cuando la escala los usa: `"050"`, no `"50"`, en `spacing` y `radius`.

## 4. Cómo añadir un token nuevo

1. **Busca si ya existe.** Si hay un token con el mismo uso, reutilízalo.
2. **Elige el nivel:**
   - ¿Es un valor nuevo de la paleta o de una escala? → `primitive`.
   - ¿Es un uso general (texto secundario, borde de error)? → `semantic`.
   - ¿Es una decisión de un solo componente? → `component`.
3. **Ponle nombre:** con la fórmula si es un color, o con el paso de la escala si es un primitivo.
4. **Escribe el `$value`:** un valor real en `primitive`, o un alias al nivel de abajo en los otros.
5. **Escribe la `$description`** en español, con el contraste si es un color que lleva texto encima.
6. **Comprueba el `$type`:** que el grupo donde lo pones lo tenga declarado y que coincida con el del token al que apunta.
7. **Si un componente o pantalla necesita un token que no existe,** para y avisa ([ADR-001](../docs/adr/001-alcance.md), principio 2). No escribas el valor a mano.

## 5. Reglas de uso

Lo que el generador y `npm run contrast` no pueden comprobar del todo: **para qué** se usa cada token. Elige el token por su significado, no por su color.

- **Texto secundario solo para lo secundario.** `color.text.neutral.subtle` es para ayudas, descripciones y placeholders. Nunca para el texto principal, un título o el valor de un campo, que usan `color.text.neutral.default`.
- **`inverted` solo sobre un fondo fuerte.** `color.text.*.inverted` y `color.icon.*.inverted` van sobre `color.background.*.default` o `color.background.neutral.inverted`. Sobre un fondo claro no se leen.
- **Un rol, un significado.** `success`, `warning`, `error` e `info` solo se usan cuando el contenido significa eso. Nunca para decorar ni para distinguir categorías sin significado, que usan `neutral`.
- **Un solo rojo.** Todo lo que es un error o una acción que borra usa el rol `error`: el error de un campo, una etiqueta y un botón comparten los mismos tokens. No se elige otro rojo «porque queda mejor».
- **El fondo fuerte de marca, para lo que destaca.** `color.background.brand.default` es el de la acción principal (Button `primary`). No se usa como fondo de bloques grandes ni de pantallas.
- **El borde según para qué sirve.** `color.border.neutral.default` es decorativo (separadores y tarjetas) y no tiene mínimo de contraste. El borde de un control que hay que ver (un campo) usa `color.border.neutral.strong`.
- **El foco, solo para el foco.** `color.border.focus.*` pinta el anillo de foco. Nunca es un borde decorativo ni el color de un estado.
- **Lo desactivado, solo para lo desactivado.** Los tokens `disabled` no tienen mínimo de contraste, así que no sirven para un texto que hay que leer.
- **La capa oscura, solo detrás de un diálogo.** `color.background.overlay` no lleva nada encima.
- **Un estilo de texto por papel.** El título de un bloque, el cuerpo y la etiqueta usan su tamaño semántico (`title`, `body`, `label`…), no el que «quepa mejor». Ningún texto baja de 16 px (ADR-001, principio 4).
- **El mismo hueco para lo mismo.** Para colocar en una pantalla se usa `space.*` de `semantic`. Si dos huecos separan lo mismo, usan el mismo token.
