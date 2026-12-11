# Mapa de props

Este mapa fija cómo se llaman los props de los componentes de Faro, para que todos usen las mismas palabras. Así, quien usa un componente (una persona o un agente de IA) acierta el nombre sin mirar el código.

Los nombres son los que un agente escribiría por defecto. Cuando dos nombres dicen lo mismo, vale el de la columna **Correcto** y los de **Prohibido** no se usan en ningún componente nuevo ni en ningún contrato.

## 1. Vocabulario

| Correcto | Prohibido | Notas |
|---|---|---|
| `variant` | `type`, `kind`, `appearance`, `intent`, `look`, `styleType` | El aspecto del componente. Sus valores están en la sección 2. `type` no se usa para esto porque es un atributo de HTML (ver la sección 3). |
| `size` | `scale`, `dimension`, `sizing` | Valores: `sm`, `md` y `lg`, en ese orden. Prohibidos `small`, `medium`, `large`, `s`, `m` y `l`. |
| `isLoading` | `loading`, `busy`, `isBusy`, `pending`, `isPending` | `true` mientras se espera una respuesta. El componente se bloquea sin perder el foco (con `aria-disabled` y `aria-busy`). |
| `disabled` | `isDisabled`, `inactive`, `enabled` | Va sin `is` porque es el atributo de HTML (ver la sección 3). No se escribe en negativo (`enabled={false}`). |
| `invalid` | `isInvalid`, `hasError`, `error` (como booleano), `aria-invalid` (como prop propio) | `true` si el valor no es válido. Pinta el componente en rojo y pone `aria-invalid`. Va separado del mensaje: un campo puede estar marcado sin mensaje. |
| `errorMessage` | `error`, `errorText`, `helperError`, `validationMessage` | Texto que explica el error y cómo arreglarlo. Se muestra solo si `invalid` es `true`, y se anuncia al lector de pantalla. |
| `onClick` | `onPress`, `onTap`, `onSelect`, `handleClick`, `action` | Qué pasa al pulsar, con el ratón, Enter o Espacio. Es el evento de HTML. |
| `onSubmit` | `onSend`, `onSave`, `onConfirm`, `handleSubmit` | Qué pasa al enviar un formulario. Es el evento de HTML del `<form>`. |
| `onChange` | `onValueChange`, `onUpdate`, `onInput`, `handleChange` | Qué pasa cada vez que cambia el valor. Es el evento de HTML. `onInput` existe en HTML, pero no sustituye a `onChange`. |
| `label` | `title`, `name`, `caption`, `text`, `placeholder` | Nombre visible de un campo o de un control, que es también su nombre accesible. `title` y `name` son atributos de HTML con otro significado (ver la sección 3), y el `placeholder` nunca es el nombre. |
| `children` | `text`, `content`, `value`, `label` (para el texto de un botón) | Lo que va dentro del componente: el texto de un botón o de una etiqueta, o el contenido de una tarjeta. |
| `iconStart` | `iconPosition`, `leftIcon`, `startIcon`, `iconLeft`, `prefixIcon`, `icon` con `iconPosition="left"` | Icono **delante** del texto. Se dice «start» y no «left» porque en los idiomas que se escriben de derecha a izquierda va a la derecha. |
| `iconEnd` | `iconPosition`, `rightIcon`, `endIcon`, `iconRight`, `suffixIcon`, `icon` con `iconPosition="right"` | Icono **detrás** del texto. Si un componente admite los dos, son dos props independientes, no un icono más una posición. |
| `icon` | `iconStart` o `iconEnd` sin texto, `iconName`, `glyph` | Icono de un control que **no tiene texto**, como el botón de solo icono (`<Button iconOnly icon={IconTrash} aria-label="Borrar" />`). Como no hay texto, no hay lado. En un control con texto, `icon` está prohibido: se usa `iconStart` o `iconEnd`. |

## 2. Valores de variant

| Correcto | Prohibido | Notas |
|---|---|---|
| `primary` | `solid`, `filled`, `default`, `main` | La acción principal de la pantalla. Usa los tokens del rol **brand**: fondo `background.brand` y texto e icono `brand.inverted`, y en hover y pressed se oscurece con `background.brand.hover` y `background.brand.pressed`. |
| `secondary` | `soft`, `outline`, `outlined`, `subtle`, `tonal` | Las acciones que acompañan a la principal. Usa los tokens del rol **brand**: texto e icono `brand` sobre el fondo suave `background.brand.subtle`, o sobre un borde `border.brand`. |
| `ghost` | `text`, `link`, `plain`, `tertiary`, `transparent` | Las acciones con menos peso. Usa los tokens del rol **brand** para el texto y el icono, sin fondo ni borde, y el fondo gris del rol **neutral** (`background.neutral.hover` y `background.neutral.pressed`) al pasar el ratón y al pulsar. |
| `error` | `danger`, `destructive`, `critical`, `negative`, `warning` | Las acciones que borran o no tienen vuelta atrás. Usa los tokens del rol **error**: fondo `background.error` y texto e icono `error.inverted`. `warning` es otro rol (aviso) y no sustituye a `error`. |

## 3. Excepciones

### Atributos de HTML

Los atributos y eventos de HTML se llaman igual que en HTML, aunque no sigan el estilo del resto del mapa (por ejemplo, `disabled` no lleva `is`). Así, el componente se usa como el elemento que tiene dentro, y React los pasa tal cual.

| Atributo | Para qué es |
|---|---|
| `type` | Tipo de botón (`button`, `submit`, `reset`) o de campo (`text`, `email`, `password`…). Nunca es el aspecto: eso es `variant` |
| `name` | Nombre con el que se envía el campo en un formulario. Nunca es el texto visible: eso es `label` |
| `title` | Texto que aparece al dejar el ratón encima. Nunca es el nombre de un campo: eso es `label` |
| `id` | Identificador único del elemento |
| `value` y `defaultValue` | Valor de un campo |
| `placeholder` | Ejemplo de lo que se escribe en un campo |
| `disabled`, `required` y `readOnly` | Estados de HTML de un control |
| `autoComplete`, `inputMode`, `maxLength`, `min`, `max` y `pattern` | Ayudas y límites de un campo |
| `href`, `target` y `rel` | Destino de un enlace |
| `htmlFor` | Une una etiqueta con su campo |
| `className` | Clases para colocar el componente en la pantalla |
| `tabIndex` | Orden del foco. En Faro solo se usa `0` o `-1` |
| `aria-*` y `data-*` | Accesibilidad y datos propios |
| `onClick`, `onChange`, `onSubmit`, `onFocus`, `onBlur` y `onKeyDown` | Eventos de HTML |

Si un componente usa el nombre de un atributo de HTML con otro significado, tiene que quitarlo de los que acepta. Por ejemplo, Input usa `size` para su altura (`sm`, `md`, `lg`) y no acepta el `size` de HTML, que es el ancho del campo en letras.

### Iconos en Figma

En Figma, un icono que se puede quitar lleva **dos propiedades**:

- **`iconStart`**: el icono que se elige (intercambio de instancia).
- **`iconStart.`**: una booleana que lo muestra o lo oculta. Se llama igual que el icono, con un punto al final, porque Figma no deja que dos propiedades se llamen igual.

Lo mismo con `iconEnd` e `iconEnd.`. En el código solo existe `iconStart` (o `iconEnd`): si no se le pasa un icono, no aparece.
