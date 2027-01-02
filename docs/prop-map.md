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
| `checked` | `isChecked`, `on`, `isOn`, `active`, `selected`, `toggled`, `enabled`, `value` (como booleano) | `true` si un interruptor o una casilla está activado. Es el atributo de HTML de `<input type="checkbox">`, así que va sin `is`. Lo controla la pantalla con `onChange`; si no, se usa `defaultChecked` para el valor con el que empieza. |
| `invalid` | `isInvalid`, `hasError`, `error` (como booleano), `aria-invalid` (como prop propio) | `true` si el valor no es válido. Pinta el componente en rojo y pone `aria-invalid`. Va separado del mensaje: un campo puede estar marcado sin mensaje. |
| `errorMessage` | `error`, `errorText`, `helperError`, `validationMessage` | Texto que explica el error y cómo arreglarlo. Se muestra solo si `invalid` es `true`, y se anuncia al lector de pantalla. |
| `onClick` | `onPress`, `onTap`, `onSelect`, `handleClick`, `action` | Qué pasa al pulsar, con el ratón, Enter o Espacio. Es el evento de HTML. |
| `onSubmit` | `onSend`, `onSave`, `onConfirm`, `handleSubmit` | Qué pasa al enviar un formulario. Es el evento de HTML del `<form>`. |
| `onChange` | `onValueChange`, `onUpdate`, `onInput`, `handleChange` | Qué pasa cada vez que cambia el valor. Es el evento de HTML. `onInput` existe en HTML, pero no sustituye a `onChange`. |
| `open` | `isOpen`, `visible`, `isVisible`, `show`, `shown`, `active` | `true` si lo que se abre encima (como Dialog) está abierto. Es el atributo de HTML de `<dialog>`, así que va sin `is`. Lo controla la pantalla, que lo vuelve a poner a `false` cuando recibe `onClose`. |
| `onClose` | `onDismiss`, `onHide`, `onCancel`, `handleClose`, `onRequestClose` | Qué pasa cuando algo se cierra: un diálogo (con Esc, con su botón de cerrar o con un formulario) o un aviso (con su botón de cerrar). En Dialog es el evento `close` de HTML. `onCancel` existe en HTML con otro significado (solo la tecla Esc), así que no lo sustituye. |
| `label` | `title`, `name`, `caption`, `text`, `placeholder` | Nombre visible de un campo o de un control, que es también su nombre accesible. `title` y `name` son atributos de HTML con otro significado (ver la sección 3), y el `placeholder` nunca es el nombre. |
| `heading` | `title`, `header`, `cardTitle`, `headline` | Título de un componente que lleva un encabezado, como Card, Dialog o Toast. En Card, su nivel (`h2` a `h6`) se elige con `headingLevel`; en Dialog es siempre un `h2`; en Toast es un texto en negrita, no un encabezado. No se usa `title` porque es un atributo de HTML con otro significado (ver la sección 3). |
| `details` | `subtitle`, `subheading`, `meta`, `metadata`, `info`, `extra`, `secondaryText` | Una línea corta de datos de apoyo bajo la descripción de un componente, como el lugar, la duración o el profesional en Card. No es un segundo título ni una segunda descripción larga. |
| `level` | `as`, `tag`, `element`, `rank`, `depth` | Nivel del encabezado que pinta el propio componente, como Heading: un número del 1 al 6 (`<h1>` a `<h6>`), elegido por la estructura de la pantalla y nunca por el tamaño, que va en `size`. Es obligatorio, para que siempre se elija. El título de un componente que lleva un encabezado dentro, como Card, elige su nivel con `headingLevel` (ver `heading`). |
| `children` | `text`, `content`, `value`, `label` (para el texto de un botón) | Lo que va dentro del componente: el texto de un botón o de una etiqueta, o el contenido de una tarjeta. |
| `iconStart` | `iconPosition`, `leftIcon`, `startIcon`, `iconLeft`, `prefixIcon`, `icon` con `iconPosition="left"` | Icono **delante** del texto. Se dice «start» y no «left» porque en los idiomas que se escriben de derecha a izquierda va a la derecha. |
| `iconEnd` | `iconPosition`, `rightIcon`, `endIcon`, `iconRight`, `suffixIcon`, `icon` con `iconPosition="right"` | Icono **detrás** del texto. Si un componente admite los dos, son dos props independientes, no un icono más una posición. |
| `icon` | `iconStart` o `iconEnd` en estos casos, `iconName`, `glyph`, `avatar` | Icono que no va pegado a una línea de texto, así que no tiene lado. Hay dos casos: el de un control **sin texto**, como el botón de solo icono (`<Button iconOnly icon={IconTrash} aria-label="Borrar" />`), y el de **todo el componente**, como el icono de la cabecera de Card. En cualquier otro caso, `icon` está prohibido: se usa `iconStart` o `iconEnd`. |
| `color` | `tone`, `intent`, `status`, `severity`, `colorScheme`, `kind` | Rol de color de un componente que puede tener varios, como Badge. Sus valores son los roles de los tokens: `neutral`, `brand`, `success`, `warning`, `error` e `info`. Un componente puede aceptar solo algunos: Toast no tiene `brand`, porque un aviso cuenta qué ha pasado y la marca no dice nada. Prohibidos los nombres de la paleta (`gray`, `teal`, `green`, `amber`, `red`, `blue`) y `danger` o `primary` como valores. |

## 2. Valores de variant

`variant` dice **cuánto peso visual** tiene el componente. En los componentes que tienen `color` (como Badge), el rol de tokens lo elige `color`, y `variant` solo cambia cómo se pinta ese rol. En las notas, «Button», «Badge» y «Card» dicen cómo es cada valor en cada componente.

| Correcto | Prohibido | Notas |
|---|---|---|
| `primary` | `solid`, `filled`, `elevated`, `raised`, `default`, `main` | El máximo peso. `filled` está prohibido aunque Card lo usara para su fondo suave (hoy `ghost`): en otros sistemas significa fondo fuerte. **Button:** la acción principal de la pantalla. Usa los tokens del rol **brand**: fondo `background.brand` y texto e icono `brand.inverted`, y en hover y pressed se oscurece con `background.brand.hover` y `background.brand.pressed`. **Badge:** fondo `background.<rol>` y texto e icono `<rol>.inverted`, con el rol de `color`. **Card:** con sombra (`elevation`), sobre el fondo blanco del rol **neutral**. Es la que más destaca. **Text:** el texto principal, `text.neutral.default`. Es la variante por defecto de Text. |
| `secondary` | `outline`, `outlined`, `bordered`, `stroke` | Con borde, salvo en Text. **Button:** las acciones que acompañan a la principal. Usa los tokens del rol **brand**: borde `border.brand` y texto e icono `brand`, y el fondo gris del rol **neutral** al pasar el ratón y al pulsar. **Badge:** borde `border.<rol>` y texto e icono `<rol>`, con el rol de `color`. **Card:** borde `border.neutral` sobre el fondo blanco del rol **neutral**. Es la variante por defecto de Card. **Text:** el texto secundario, más suave, `text.neutral.subtle`, para ayudas, descripciones y datos de apoyo. |
| `ghost` | `soft`, `subtle`, `tonal`, `flat`, `text`, `link`, `plain`, `tertiary`, `transparent` | El menor peso. **Button:** las acciones con menos importancia. Usa los tokens del rol **brand** para el texto y el icono, sin fondo ni borde, y el fondo gris del rol **neutral** (`background.neutral.hover` y `background.neutral.pressed`) al pasar el ratón y al pulsar. **Badge:** fondo suave `background.<rol>.subtle` y texto e icono `<rol>`, con el rol de `color`. Es la variante por defecto de Badge. **Card:** fondo suave `background.neutral.subtle`, sin borde ni sombra. |
| `error` | `danger`, `destructive`, `critical`, `negative`, `warning` | **Button:** las acciones que borran o no tienen vuelta atrás. Usa los tokens del rol **error**: fondo `background.error` y texto e icono `error.inverted`. `warning` es otro rol (aviso) y no sustituye a `error`. **Badge** no tiene esta variante: una etiqueta de error es `color="error"`, con cualquier `variant`. **Card** tampoco la tiene. |

## 3. Excepciones

### Atributos de HTML

Los atributos y eventos de HTML se llaman igual que en HTML, aunque no sigan el estilo del resto del mapa (por ejemplo, `disabled` no lleva `is`). Así, el componente se usa como el elemento que tiene dentro, y React los pasa tal cual.

| Atributo | Para qué es |
|---|---|
| `type` | Tipo de botón (`button`, `submit`, `reset`) o de campo (`text`, `email`, `password`…). Nunca es el aspecto: eso es `variant` |
| `name` | Nombre con el que se envía el campo en un formulario. Nunca es el texto visible: eso es `label` |
| `title` | Texto que aparece al dejar el ratón encima. Nunca es el nombre de un campo (eso es `label`) ni el título de un componente (eso es `heading`) |
| `id` | Identificador único del elemento |
| `value` y `defaultValue` | Valor de un campo |
| `checked` y `defaultChecked` | Si un interruptor o una casilla está activado (ver la sección 1) |
| `placeholder` | Ejemplo de lo que se escribe en un campo |
| `disabled`, `required` y `readOnly` | Estados de HTML de un control |
| `autoComplete`, `inputMode`, `maxLength`, `min`, `max`, `pattern` y `rows` | Ayudas y límites de un campo. `rows` es el número de líneas que se ven en un área de texto |
| `href`, `target` y `rel` | Destino de un enlace |
| `htmlFor` | Une una etiqueta con su campo |
| `className` | Clases para colocar el componente en la pantalla |
| `tabIndex` | Orden del foco. En Faro solo se usa `0` o `-1` |
| `aria-*` y `data-*` | Accesibilidad y datos propios |
| `open` | Si un `<dialog>` está abierto |
| `onClick`, `onChange`, `onSubmit`, `onClose`, `onFocus`, `onBlur` y `onKeyDown` | Eventos de HTML |

Si un componente usa el nombre de un atributo de HTML con otro significado, tiene que quitarlo de los que acepta. Por ejemplo, Input usa `size` para su altura (`sm`, `md`, `lg`) y no acepta el `size` de HTML, que es el ancho del campo en letras.

### Iconos en Figma

En Figma, un icono que se puede quitar lleva **dos propiedades**:

- **`iconStart`**: el icono que se elige (intercambio de instancia).
- **`iconStart.`**: una booleana que lo muestra o lo oculta. Se llama igual que el icono, con un punto al final, porque Figma no deja que dos propiedades se llamen igual.

Lo mismo con `iconEnd` e `iconEnd.`. En el código solo existe `iconStart` (o `iconEnd`): si no se le pasa un icono, no aparece.
