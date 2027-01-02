# Props del código y propiedades de Figma

> Archivo generado por scripts/figma-map.mjs a partir de contracts/ y figma/reglas.json. No lo edites a mano: cambia el contrato o las reglas y ejecuta npm run figma-map.

Qué propiedad de Figma le toca a cada prop del código y cómo se llaman las capas de cada componente. Todo lo que acaba en Figma (las propiedades, sus tipos, sus valores y las capas) va en inglés, igual que en el código.

- **Las propiedades van en el mismo orden que las props del contrato.** `state`, que solo existe en Figma, va al final. En Figma, las variantes van siempre detrás de las demás propiedades (Figma no deja mezclarlas): cada grupo sigue el orden de esta tabla.
- **El valor por defecto solo se fija en las variantes,** como lo pone la skill `components-to-figma`: el de las `args` de la historia principal (`PorDefecto`) y, si no lo dice, el `default` del contrato (`false` en una booleana sin valor por defecto). El de los textos, los iconos y las booleanas que enseñan una parte lo elige diseño.
- **Un nombre con un punto al final** (`hint.`, `iconStart.`) es la booleana que enseña u oculta la propiedad que se llama igual sin el punto. Figma no deja que dos propiedades se llamen igual.
- **Las capas son las partes de `anatomy` del contrato**, en camelCase, como las props: `icon-start` es `iconStart`. La parte `root` es el propio componente.

## Reglas

Se prueban en este orden y gana la primera que encaja.

| Regla | Cuándo | Propiedades de Figma |
|---|---|---|
| `boolean-variant` | true/false que cambia cómo se ve: el color, el tamaño o el ancho. | `{prop}`: `VARIANT` (`false`, `true`) |
| `editable-html-text` | Atributo de HTML que es un texto que se ve y que diseño puede editar: placeholder (el ejemplo) y value (lo que ya está escrito en el campo). | `{prop}.`: `BOOLEAN`; `{prop}`: `TEXT` |
| `not-in-figma` | Evento (on…), atributo de HTML, id, ref, className o datos. | Ninguna: no pasa a Figma. |
| `icon` | Icono, con los nombres de docs/prop-map.md (iconStart, iconEnd, icon). | `{prop}`: `INSTANCE_SWAP`; `{prop}.`: `BOOLEAN`, si es opcional |
| `list` | Lista de elementos, como options. | `{prop}`: `VARIANT` (`2`, `3`, `4`, `5`, `6`, `7`) |
| `fixed-values` | Valores fijos: una lista cerrada de textos o números. | `{prop}`: `VARIANT` (los mismos valores) |
| `slot` | Hueco para otro contenido: el pie (footer) o el contenido principal (children, cuando llena la parte body). | `{prop}`: `BOOLEAN` |
| `children-text` | Texto del componente (children), salvo en los componentes con iconOnly. | `{prop}.`: `BOOLEAN`; `{prop}`: `TEXT` |
| `text` | Texto obligatorio. | `{prop}`: `TEXT` |
| `optional-text` | Texto opcional. | `{prop}.`: `BOOLEAN`; `{prop}`: `TEXT` |
| `boolean-toggle` | true/false que solo enseña u oculta una parte. | `{prop}`: `BOOLEAN` |
| `state` | La única propiedad que existe solo en Figma: los estados que pone el navegador (states.intrinsic del contrato). | `state`: `VARIANT` (`default`, `hover`, `focus`, `pressed`) |
| `exception` | Lo que no encaja en ninguna regla: una excepción del contrato, con rule «figma/reglas.json», que aprueba una persona. | Las que diga la excepción. |

## Badge

Contrato: [contracts/badge.json](../contracts/badge.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `children` | `children.` | `BOOLEAN` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `children` | `children` | `TEXT` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `color` | `color` | `VARIANT` | `neutral`, `brand`, `success`, `warning`, `error`, `info` | `neutral` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `variant` | `variant` | `VARIANT` | `primary`, `secondary`, `ghost` | `ghost` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `size` | `size` | `VARIANT` | `sm`, `md` | `md` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `iconStart` | `iconStart` | `INSTANCE_SWAP` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `iconStart` | `iconStart.` | `BOOLEAN` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | La etiqueta. Lleva el fondo o el borde, el radio y el relleno. Su texto no se parte en dos líneas. |
| `iconStart` | Sí | Icono decorativo (aria-hidden) delante del texto (iconStart). |
| `label` | No | Texto de la etiqueta. |

## Button

Contrato: [contracts/button.json](../contracts/button.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `children` | `children` | `TEXT` | — | — | `text` | Es un texto que siempre se ve: en Figma es una propiedad de texto. |
| `variant` | `variant` | `VARIANT` | `primary`, `secondary`, `ghost`, `error` | `primary` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `size` | `size` | `VARIANT` | `sm`, `md`, `lg` | `md` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `iconStart` | `iconStart` | `INSTANCE_SWAP` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `iconStart` | `iconStart.` | `BOOLEAN` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `iconEnd` | `iconEnd` | `INSTANCE_SWAP` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `iconEnd` | `iconEnd.` | `BOOLEAN` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `icon` | `icon` | `INSTANCE_SWAP` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `icon` | `icon.` | `BOOLEAN` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `iconOnly` | `iconOnly` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `aria-label` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de accesibilidad o de datos: no se dibuja. |
| `fullWidth` | `fullWidth` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `isLoading` | `isLoading` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `disabled` | `disabled` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `type` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `onClick` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un evento: en Figma no hay interacción. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| — (solo en Figma) | `state` | `VARIANT` | `default`, `hover`, `focus`, `pressed` | `default` | `state` | No es una prop: son los estados que pone el navegador al pasar el ratón, enfocar o pulsar. Solo tiene los que el contrato pone en states.intrinsic. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | El botón. Lleva el fondo, el borde (en secondary), el radio, la altura y el anillo de foco. |
| `iconStart` | Sí | Icono decorativo (aria-hidden) delante del texto (iconStart). |
| `label` | Sí | Texto del botón. Falta solo en los botones de solo icono. |
| `iconEnd` | Sí | Icono decorativo (aria-hidden) detrás del texto (iconEnd). |
| `icon` | Sí | Icono decorativo (aria-hidden) del botón de solo icono (icon con iconOnly). |
| `spinner` | Sí | Rueda que gira mientras isLoading es true. Sustituye al icono de delante, al de detrás si solo hay ese, o al del botón de solo icono; si no hay icono, aparece delante del texto. Decorativa (aria-hidden). |

## Card

Contrato: [contracts/card.json](../contracts/card.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `heading` | `heading.` | `BOOLEAN` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `heading` | `heading` | `TEXT` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `title` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `headingLevel` | `headingLevel` | `VARIANT` | `2`, `3`, `4`, `5`, `6` | `3` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `description` | `description.` | `BOOLEAN` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `description` | `description` | `TEXT` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `details` | `details.` | `BOOLEAN` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `details` | `details` | `TEXT` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `icon` | `icon` | `INSTANCE_SWAP` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `icon` | `icon.` | `BOOLEAN` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `footer` | `footer` | `BOOLEAN` | — | — | `slot` | Es un hueco para otro contenido: en Figma, una booleana lo enseña o lo oculta. |
| `variant` | `variant` | `VARIANT` | `primary`, `secondary`, `ghost` | `secondary` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `children` | `children` | `BOOLEAN` | — | — | `slot` | Es un hueco para otro contenido: en Figma, una booleana lo enseña o lo oculta. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | La tarjeta. Lleva el fondo, el borde o la sombra, el radio y el relleno. |
| `header` | Sí | Cabecera con el icono, el título, la descripción y los datos de apoyo. Aparece si hay alguno de ellos. |
| `iconContainer` | Sí | Cuadrado de fondo suave de marca que contiene el icono. |
| `icon` | Sí | Icono decorativo (aria-hidden). |
| `titleGroup` | Sí | Columna que apila el título, la descripción y los datos de apoyo, al lado del icono. Está siempre que está la cabecera. |
| `heading` | Sí | Título (heading), con el nivel de headingLevel. |
| `description` | Sí | Texto corto bajo el título, en gris. |
| `details` | Sí | Línea de datos de apoyo (details), bajo la descripción, en gris y con el estilo de nota. |
| `body` | Sí | Contenido principal (children). |
| `footer` | Sí | Pie con las acciones (footer), que pasan a la línea siguiente si no caben. |

## Dialog

Contrato: [contracts/dialog.json](../contracts/dialog.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `open` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `onClose` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un evento: en Figma no hay interacción. |
| `heading` | `heading` | `TEXT` | — | — | `text` | Es un texto que siempre se ve: en Figma es una propiedad de texto. |
| `title` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `aria-label` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de accesibilidad o de datos: no se dibuja. |
| `aria-labelledby` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de accesibilidad o de datos: no se dibuja. |
| `description` | `description.` | `BOOLEAN` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `description` | `description` | `TEXT` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `children` | `children` | `BOOLEAN` | — | — | `slot` | Es un hueco para otro contenido: en Figma, una booleana lo enseña o lo oculta. |
| `footer` | `footer` | `BOOLEAN` | — | — | `slot` | Es un hueco para otro contenido: en Figma, una booleana lo enseña o lo oculta. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | El <dialog> nativo, con el fondo, el radio, el relleno y la sombra. Su ::backdrop es la capa oscura de detrás. |
| `header` | No | Cabecera con el título, la descripción y el botón de cerrar. |
| `titleGroup` | No | Columna que apila el título y la descripción, al lado del botón de cerrar. |
| `heading` | No | Título del diálogo (heading). Es su nombre accesible. |
| `description` | Sí | Texto corto bajo el título (description). |
| `close` | No | Botón de solo icono (IconX, variante ghost, tamaño sm) con aria-label «Cerrar». Siempre está, para que se pueda cerrar sin teclado. |
| `body` | Sí | Contenido del diálogo (children). |
| `footer` | Sí | Pie con las acciones (footer), alineadas a la derecha. |

## FieldMessage

Contrato: [contracts/fieldmessage.json](../contracts/fieldmessage.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `children` | `children.` | `BOOLEAN` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `children` | `children` | `TEXT` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `color` | `color` | `VARIANT` | `neutral`, `error` | `neutral` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `id` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | Párrafo que pone en fila el icono y el texto. Recibe id y className. |
| `icon` | Sí | Icono de alerta decorativo (IconAlertCircle, aria-hidden) delante del texto. Solo aparece con color="error". |
| `label` | No | El texto del mensaje. |

## Heading

Contrato: [contracts/heading.json](../contracts/heading.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `level` | `level` | `VARIANT` | `1`, `2`, `3`, `4`, `5`, `6` | `1` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `size` | `size` | `VARIANT` | `sm`, `md`, `lg` | `md` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `children` | `children.` | `BOOLEAN` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `children` | `children` | `TEXT` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `title` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `id` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | El encabezado, con el nivel de level. Lleva el tamaño, el interlineado, el peso y el color del texto. |

## Input

Contrato: [contracts/input.json](../contracts/input.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `label` | `label` | `TEXT` | — | — | `text` | Es un texto que siempre se ve: en Figma es una propiedad de texto. |
| `hint` | `message` | `BOOLEAN` | — | — | `exception` | El texto se cambia en la propia instancia de FieldMessage, que también decide si es ayuda o error. |
| `invalid` | `invalid` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `errorMessage` | — (no pasa a Figma) | — | — | — | `exception` | El error se pinta con la misma instancia de FieldMessage que la ayuda, eligiendo su color error: no hace falta otra propiedad. |
| `iconStart` | `iconStart` | `INSTANCE_SWAP` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `iconStart` | `iconStart.` | `BOOLEAN` | — | — | `icon` | Es un icono: en Figma se elige con un intercambio de instancia. Si es opcional, una booleana con un punto al final lo enseña o lo oculta. |
| `size` | `size` | `VARIANT` | `sm`, `md`, `lg` | `md` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `id` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| `aria-label` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de accesibilidad o de datos: no se dibuja. |
| `aria-labelledby` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de accesibilidad o de datos: no se dibuja. |
| `type` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `placeholder` | `placeholder.` | `BOOLEAN` | — | — | `editable-html-text` | Es un atributo de HTML, pero es un texto que se ve en el diseño y se puede editar: pasa como texto opcional, con una booleana con un punto al final y una propiedad de texto. |
| `placeholder` | `placeholder` | `TEXT` | — | — | `editable-html-text` | Es un atributo de HTML, pero es un texto que se ve en el diseño y se puede editar: pasa como texto opcional, con una booleana con un punto al final y una propiedad de texto. |
| `value` | `value.` | `BOOLEAN` | — | — | `editable-html-text` | Es un atributo de HTML, pero es un texto que se ve en el diseño y se puede editar: pasa como texto opcional, con una booleana con un punto al final y una propiedad de texto. |
| `value` | `value` | `TEXT` | — | — | `editable-html-text` | Es un atributo de HTML, pero es un texto que se ve en el diseño y se puede editar: pasa como texto opcional, con una booleana con un punto al final y una propiedad de texto. |
| `onChange` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un evento: en Figma no hay interacción. |
| `disabled` | `disabled` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| — (solo en Figma) | `state` | `VARIANT` | `default`, `hover`, `focus` | `default` | `state` | No es una prop: son los estados que pone el navegador al pasar el ratón, enfocar o pulsar. Solo tiene los que el contrato pone en states.intrinsic. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | Contenedor que apila la etiqueta, la caja y el mensaje. Recibe className. |
| `label` | No | Etiqueta visible, unida al campo con htmlFor. |
| `field` | No | Caja con el borde, el fondo, el radio y el anillo de foco. Un clic en cualquier parte de ella pone el foco en el campo. |
| `iconStart` | Sí | Icono decorativo (aria-hidden) delante del texto, dentro de la caja (iconStart). |
| `control` | No | El campo donde se escribe. Recibe el resto de props de HTML. |
| `message` | Sí | Ayuda (hint, color neutral) o error (errorMessage, solo con invalid, color error) debajo de la caja. Aparece solo si hay alguno de los dos. |

## Switch

Contrato: [contracts/switch.json](../contracts/switch.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `label` | `label` | `TEXT` | — | — | `text` | Es un texto que siempre se ve: en Figma es una propiedad de texto. |
| `checked` | `checked` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `defaultChecked` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `onChange` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un evento: en Figma no hay interacción. |
| `disabled` | `disabled` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `name` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `id` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| `aria-label` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de accesibilidad o de datos: no se dibuja. |
| `aria-labelledby` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de accesibilidad o de datos: no se dibuja. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| — (solo en Figma) | `state` | `VARIANT` | `default`, `hover`, `focus` | `default` | `state` | No es una prop: son los estados que pone el navegador al pasar el ratón, enfocar o pulsar. Solo tiene los que el contrato pone en states.intrinsic. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | Contenedor de fuera que une el interruptor y su texto: un clic en cualquier parte cambia el interruptor. Recibe className. |
| `track` | No | Carril del interruptor, con el fondo, el borde, el radio y el anillo de foco. |
| `control` | No | Casilla de HTML (type="checkbox") con role="switch", invisible y del tamaño del carril. Recibe el foco, el resto de props de HTML y el clic. |
| `thumb` | No | Círculo que se mueve dentro del carril: a la izquierda desactivado, a la derecha activado. Es decorativo (aria-hidden). |
| `label` | No | Texto visible (label), a la derecha del carril. |

## Text

Contrato: [contracts/text.json](../contracts/text.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `variant` | `variant` | `VARIANT` | `primary`, `secondary` | `primary` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `size` | `size` | `VARIANT` | `sm`, `md` | `md` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `children` | `children.` | `BOOLEAN` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `children` | `children` | `TEXT` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `id` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | El párrafo. Lleva el tamaño, el interlineado, el peso y el color del texto. |

## Textarea

Contrato: [contracts/textarea.json](../contracts/textarea.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `label` | `label` | `TEXT` | — | — | `text` | Es un texto que siempre se ve: en Figma es una propiedad de texto. |
| `hint` | `message` | `BOOLEAN` | — | — | `exception` | El texto se cambia en la propia instancia de FieldMessage, que también decide si es ayuda o error. |
| `invalid` | `invalid` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `errorMessage` | — (no pasa a Figma) | — | — | — | `exception` | El error se pinta con la misma instancia de FieldMessage que la ayuda, eligiendo su color error: no hace falta otra propiedad. |
| `rows` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `id` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| `aria-label` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de accesibilidad o de datos: no se dibuja. |
| `aria-labelledby` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de accesibilidad o de datos: no se dibuja. |
| `placeholder` | `placeholder.` | `BOOLEAN` | — | — | `editable-html-text` | Es un atributo de HTML, pero es un texto que se ve en el diseño y se puede editar: pasa como texto opcional, con una booleana con un punto al final y una propiedad de texto. |
| `placeholder` | `placeholder` | `TEXT` | — | — | `editable-html-text` | Es un atributo de HTML, pero es un texto que se ve en el diseño y se puede editar: pasa como texto opcional, con una booleana con un punto al final y una propiedad de texto. |
| `value` | `value.` | `BOOLEAN` | — | — | `editable-html-text` | Es un atributo de HTML, pero es un texto que se ve en el diseño y se puede editar: pasa como texto opcional, con una booleana con un punto al final y una propiedad de texto. |
| `value` | `value` | `TEXT` | — | — | `editable-html-text` | Es un atributo de HTML, pero es un texto que se ve en el diseño y se puede editar: pasa como texto opcional, con una booleana con un punto al final y una propiedad de texto. |
| `onChange` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un evento: en Figma no hay interacción. |
| `maxLength` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `disabled` | `disabled` | `VARIANT` | `false`, `true` | `false` | `boolean-variant` | Cambia cómo se ve el componente, no solo si una parte aparece: en Figma es una variante con los valores false y true. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |
| — (solo en Figma) | `state` | `VARIANT` | `default`, `hover`, `focus` | `default` | `state` | No es una prop: son los estados que pone el navegador al pasar el ratón, enfocar o pulsar. Solo tiene los que el contrato pone en states.intrinsic. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | Contenedor que apila la etiqueta, el área de texto y el mensaje. Recibe className. |
| `label` | No | Etiqueta visible, unida al área de texto con htmlFor. |
| `control` | No | El área donde se escribe, con el borde, el fondo, el radio y el anillo de foco. Recibe el resto de props de HTML. |
| `message` | Sí | Ayuda (hint, color neutral) o error (errorMessage, solo con invalid, color error) debajo. Aparece solo si hay alguno de los dos. |

## Toast

Contrato: [contracts/toast.json](../contracts/toast.json)

### Propiedades

| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |
|---|---|---|---|---|---|---|
| `children` | `children.` | `BOOLEAN` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `children` | `children` | `TEXT` | — | — | `children-text` | Es el texto del componente: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `heading` | `heading.` | `BOOLEAN` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `heading` | `heading` | `TEXT` | — | — | `optional-text` | Es un texto que puede no estar: una booleana con un punto al final lo enseña o lo oculta, y una propiedad de texto lo cambia. |
| `title` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `color` | `color` | `VARIANT` | `neutral`, `success`, `warning`, `error`, `info` | `success` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `onClose` | `onClose` | `BOOLEAN` | — | — | `exception` | En Figma hay que poder enseñar u ocultar el botón de cerrar. |
| `role` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es un atributo de HTML: lo usa el navegador, no se dibuja. |
| `className` | — (no pasa a Figma) | — | — | — | `not-in-figma` | Es para el código (identificar el elemento o colocarlo en la pantalla): no se dibuja. |

### Capas

| Capa | Opcional | Qué es |
|---|---|---|
| `root` | No | Caja del aviso con el fondo, el borde, el radio, el relleno y la sombra. Lleva role="status" o role="alert". Recibe className. |
| `iconBox` | No | Caja del icono, con la altura de la primera línea del título, para centrar el icono con ella. |
| `icon` | No | Icono decorativo (aria-hidden) de su color, centrado con la primera línea. |
| `content` | No | Columna que apila el título y el mensaje. Ocupa el ancho que queda entre el icono y el botón de cerrar. |
| `heading` | Sí | Título corto (heading). |
| `message` | No | Mensaje del aviso (children). |
| `close` | Sí | Botón de solo icono (IconX, variante ghost, tamaño sm) con aria-label «Cerrar aviso». Solo aparece con onClose. |
