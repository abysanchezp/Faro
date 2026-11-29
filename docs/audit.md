# Auditoría del design system Faro

Revisión de los componentes de `src/components/` tal y como están en `main`, después de añadir los primeros tokens de color (PR #8).

Resumen rápido:

- Hay **4 componentes**: Button, Input, Card y Badge.
- **Hay 7 tokens de color**, todos definidos en `src/index.css`: `brand`, `primary` (con sus estados `hover` y `active`) y `danger` (con sus estados `hover` y `active`). Ver la sección «Tokens de Faro».
- **Solo Button usa tokens**, y únicamente en las variantes `solid` y `danger`. Todo lo demás (colores, medidas y radios) se escribe directamente con la paleta de Tailwind.
- **Ningún componente tiene ya colores hexadecimales escritos a mano.** Los hex viven solo en los tokens.
- **La primera pantalla hecha sin reglas** (`src/screens/antes.tsx`) copia piezas y valores en lugar de usar componentes. Ver la sección 5.

---

## Tokens de Faro

Definidos en `src/index.css`. Cada token crea sus clases de Tailwind: `--color-primary` permite escribir `bg-primary`, `text-primary`, `border-primary`, etc.

| Token | Línea | Valor | Para qué | Contraste con texto blanco | Lo usa |
|---|---|---|---|---|---|
| `brand` | 10 | `#ff2052` | Color de marca. Sin texto encima | 3,76 (no apto para texto) | Nadie todavía |
| `primary` | 17 | `#d81a5f` | Acción principal | 4,96 ✅ | Button `solid` |
| `primary-hover` | 18 | `#c21755` | Acción principal con el ratón encima | 5,92 ✅ | Button `solid` |
| `primary-active` | 19 | `#ad144b` | Acción principal al pulsar | 7,05 ✅ | Button `solid` |
| `danger` | 28 | `var(--color-red-800)` | Acción peligrosa | 8,36 ✅ | Button `danger` |
| `danger-hover` | 29 | `var(--color-red-900)` | Acción peligrosa con el ratón encima | 10,03 ✅ | Button `danger` |
| `danger-active` | 30 | `var(--color-red-950)` | Acción peligrosa al pulsar | 16,17 ✅ | Button `danger` |

**Observaciones:**

- **Los tokens `danger` usan `@theme inline`** porque apuntan a colores de Tailwind. Así la clase `bg-danger` usa directamente el rojo de Tailwind y ese rojo siempre se incluye en el CSS final.
- **`brand` no aparece en el CSS final** hasta que algún componente use una clase como `bg-brand`. Tailwind solo incluye los tokens que se usan.
- **No hay tokens de espaciado, radios, tipografía ni sombras.** Todos se toman directamente de la escala de Tailwind.

---

## 1. Inventario de componentes

| Componente | Archivo | Variantes (`variant`) | Tamaños (`size`) | Otras opciones de aspecto | Estados | Historia en Storybook |
|---|---|---|---|---|---|---|
| Button | `src/components/Button.tsx` | `solid` (por defecto), `soft`, `outline`, `ghost`, `danger` | `sm`, `md` (por defecto), `lg` | `icon`, `iconPosition` (`left` / `right`), `iconOnly`, `fullWidth` | normal, ratón encima, pulsado, foco con teclado, `loading`, `disabled` | ✅ `Button.stories.tsx` |
| Input | `src/components/Input.tsx` | — (no tiene) | `sm`, `md` (por defecto), `lg` | `icon` (siempre a la izquierda), `hint`, `error` | normal, ratón encima, foco, con error, `disabled` | ✅ `Input.stories.tsx` |
| Card | `src/components/Card.tsx` | `outlined` (por defecto), `elevated`, `filled` | — (no tiene) | `icon`, `title`, `description`, `footer` | — (no es interactiva) | ✅ `Card.stories.tsx` |
| Badge | `src/components/Badge.tsx` | `soft` (por defecto), `solid`, `outline` | `sm`, `md` (por defecto) | `color` (`gray` por defecto, `teal`, `green`, `amber`, `red`, `blue`, `violet`), `icon` | — (no es interactiva) | ✅ `Badge.stories.tsx` |

Combinaciones posibles:

- **Button:** 5 variantes × 3 tamaños × 2 formas (con texto / solo icono) = 30 combinaciones, más los estados.
- **Input:** 3 tamaños × con o sin icono × 3 situaciones (normal, con ayuda, con error).
- **Card:** 3 variantes, con cualquier combinación de cabecera, contenido y pie.
- **Badge:** 7 colores × 3 variantes × 2 tamaños = 42 combinaciones.

Todos se exportan desde `src/components/index.ts`.

---

## 2. Colores, espaciados y radios de Tailwind que usa cada componente

Las medidas de Tailwind van en pasos de 0,25rem (4 px): `2` = 8 px, `4` = 16 px, `10` = 40 px, etc.

### Button

| Tipo | Valores |
|---|---|
| **Tokens de Faro** | `solid`: `primary`, `primary-hover`, `primary-active`. `danger`: `danger`, `danger-hover`, `danger-active` |
| **Colores de Tailwind** | Fondo: `teal-50`, `teal-100`, `teal-200` (`soft`, `outline`, `ghost`). Texto: `white`, `teal-800`. Borde: `teal-700`. Foco: `teal-600` |
| **Alto** | `h-8` (32 px), `h-10` (40 px), `h-12` (48 px) |
| **Cuadrado (solo icono)** | `size-8`, `size-10`, `size-12` |
| **Relleno lateral** | `px-3.5` (14 px), `px-5` (20 px), `px-6` (24 px) |
| **Separación icono–texto** | `gap-1.5` (6 px), `gap-2` (8 px) |
| **Foco** | `outline-2`, `outline-offset-2` |
| **Radio** | `rounded-full` |
| **Texto** | `text-sm`, `text-base`, `text-lg`, `font-medium` |
| **Desactivado** | `opacity-50` |

### Input

| Tipo | Valores |
|---|---|
| **Colores** | Fondo: `white`, `gray-100` (desactivado). Texto: `gray-900`, `gray-600` (ayuda), `gray-500` (icono y desactivado), `gray-400` (placeholder), `red-700` (error). Borde: `gray-300`, `gray-400` (ratón encima), `teal-600` (foco), `red-600` (error). Contorno de foco: `teal-600`, `red-600` |
| **Alto** | `h-8`, `h-10`, `h-12` |
| **Relleno lateral** | `px-2.5` (10 px), `px-3` (12 px), `px-4` (16 px) |
| **Relleno con icono** | `pl-8` (32 px), `pl-10` (40 px), `pl-11` (44 px) |
| **Posición del icono** | `left-3` (12 px) |
| **Separaciones** | `gap-1.5` entre etiqueta, campo y mensaje; `gap-1` entre icono de error y texto |
| **Foco** | `outline-2`, `outline-offset-0` |
| **Radio** | `rounded-lg` (8 px) |
| **Texto** | `text-sm` (etiqueta y mensaje), `text-sm` / `text-base` / `text-lg` (campo), `font-medium` (etiqueta) |

### Card

| Tipo | Valores |
|---|---|
| **Colores** | Fondo: `white`, `teal-50` (`filled`), `teal-100` (cuadro del icono). Texto: `gray-900`, `gray-600` (descripción), `teal-800` (icono). Borde: `gray-200` (`outlined`) |
| **Sombra** | `shadow-md` (`elevated`) |
| **Relleno** | `p-5` (20 px) |
| **Separaciones** | `gap-4` (16 px) entre bloques, `gap-3` (12 px) entre icono y título, `gap-1` (4 px) entre título y descripción, `gap-2` (8 px) en el pie |
| **Cuadro del icono** | `size-10` (40 px) |
| **Radios** | `rounded-2xl` (16 px) la tarjeta, `rounded-xl` (12 px) el cuadro del icono |
| **Texto** | `text-lg font-semibold` (título), `text-sm` (descripción) |

### Badge

| Tipo | Valores |
|---|---|
| **Colores** | Por cada color (`gray`, `teal`, `green`, `amber`, `red`, `blue`, `violet`): `soft` → fondo `-100` y texto `-900` (`gray` usa texto `-800`); `solid` → fondo `-700` y texto `white` (`amber` usa fondo `-600`); `outline` → borde `-600` y texto `-800` (`gray` usa borde `-400`) |
| **Alto** | `h-5` (20 px), `h-6` (24 px) |
| **Relleno lateral** | `px-2` (8 px), `px-2.5` (10 px) |
| **Separación icono–texto** | `gap-1` (4 px) |
| **Radio** | `rounded-full` |
| **Texto** | `text-xs`, `text-sm`, `font-medium` |

### Comparativa entre componentes

| | Button | Input | Card | Badge |
|---|---|---|---|---|
| **Radio** | `rounded-full` | `rounded-lg` | `rounded-2xl` / `rounded-xl` | `rounded-full` |
| **Alto sm / md / lg** | 32 / 40 / 48 px | 32 / 40 / 48 px | — | 20 / 24 px (solo sm / md) |
| **Color de foco** | `teal-600` | `teal-600` | — | — |
| **Color principal** | token `primary` | `teal-600` (foco) | `teal-50` / `teal-100` | según `color` |
| **Usa tokens** | ✅ (`solid` y `danger`) | ❌ | ❌ | ❌ |

**Observación:** Button y Input comparten alturas, así que pueden ir en la misma línea. En cambio, el color principal del botón (token `primary`, frambuesa) no coincide con el del resto de componentes (`teal`).

---

## 3. Valores escritos a mano dentro de los componentes

Son valores puestos directamente en el código en lugar de salir de un token de Faro. Son los candidatos a convertirse en tokens.

### 3.1 Colores hexadecimales

**Ninguno.** Desde la PR #8, los componentes no tienen colores hexadecimales. Los únicos hex del proyecto están en las definiciones de los tokens de `src/index.css` (líneas 10 y 17–19), que es donde deben estar.

### 3.2 Medidas en píxeles (tamaño y grosor de los iconos)

Los iconos de Tabler reciben su tamaño como un número de píxeles, no como una clase de Tailwind.

| Archivo | Línea | Valor | Uso |
|---|---|---|---|
| `src/components/Button.tsx` | 53 | `icono: 16` | Icono del botón `sm` |
| `src/components/Button.tsx` | 54 | `icono: 18` | Icono del botón `md` |
| `src/components/Button.tsx` | 55 | `icono: 20` | Icono del botón `lg` |
| `src/components/Button.tsx` | 78 | `stroke={2}` | Grosor del trazo del icono |
| `src/components/Input.tsx` | 22 | `icono: 16` | Icono del campo `sm` |
| `src/components/Input.tsx` | 23 | `icono: 18` | Icono del campo `md` |
| `src/components/Input.tsx` | 24 | `icono: 20` | Icono del campo `lg` |
| `src/components/Input.tsx` | 53 | `stroke={1.75}` | Grosor del trazo del icono del campo |
| `src/components/Input.tsx` | 81 | `size={16} stroke={2}` | Icono de error |
| `src/components/Card.tsx` | 48 | `size={22} stroke={1.75}` | Icono de la cabecera |
| `src/components/Badge.tsx` | 61 | `icono: 12` | Icono de la etiqueta `sm` |
| `src/components/Badge.tsx` | 62 | `icono: 14` | Icono de la etiqueta `md` |
| `src/components/Badge.tsx` | 81 | `stroke={2}` | Grosor del trazo del icono |

**Observación:** hay dos grosores de trazo (`2` y `1.75`) y seis tamaños de icono (12, 14, 16, 18, 20 y 22 px) repartidos sin una regla común.

### 3.3 Colores de la paleta de Tailwind

| Archivo | Línea | Colores |
|---|---|---|
| `src/components/Button.tsx` | 45 | `white` (texto de `solid`) |
| `src/components/Button.tsx` | 46 | `teal-50`, `teal-800`, `teal-100`, `teal-200` (`soft`) |
| `src/components/Button.tsx` | 47 | `teal-700`, `teal-800`, `teal-50`, `teal-100` (`outline`) |
| `src/components/Button.tsx` | 48 | `teal-800`, `teal-50`, `teal-100` (`ghost`) |
| `src/components/Button.tsx` | 49 | `white` (texto de `danger`) |
| `src/components/Button.tsx` | 92 | `teal-600` (contorno de foco) |
| `src/components/Input.tsx` | 45 | `gray-900` (etiqueta) |
| `src/components/Input.tsx` | 55 | `gray-500` (icono) |
| `src/components/Input.tsx` | 63 | `white`, `gray-900`, `gray-400` (fondo, texto, placeholder) |
| `src/components/Input.tsx` | 65 | `gray-100`, `gray-500` (desactivado) |
| `src/components/Input.tsx` | 67 | `red-600` (borde y foco con error) |
| `src/components/Input.tsx` | 68 | `gray-300`, `gray-400`, `teal-600` (borde normal, ratón encima y foco) |
| `src/components/Input.tsx` | 79 | `red-700`, `gray-600` (mensaje de error y de ayuda) |
| `src/components/Card.tsx` | 22 | `gray-200`, `white` (`outlined`) |
| `src/components/Card.tsx` | 23 | `white` (`elevated`) |
| `src/components/Card.tsx` | 24 | `teal-50` (`filled`) |
| `src/components/Card.tsx` | 41 | `gray-900` (texto) |
| `src/components/Card.tsx` | 47 | `teal-100`, `teal-800` (cuadro del icono) |
| `src/components/Card.tsx` | 53 | `gray-600` (descripción) |
| `src/components/Badge.tsx` | 24–26 | `gray-100`, `gray-800`, `gray-700`, `white`, `gray-400` |
| `src/components/Badge.tsx` | 29–31 | `teal-100`, `teal-900`, `teal-700`, `white`, `teal-600`, `teal-800` |
| `src/components/Badge.tsx` | 34–36 | `green-100`, `green-900`, `green-700`, `white`, `green-600`, `green-800` |
| `src/components/Badge.tsx` | 39–41 | `amber-100`, `amber-900`, `amber-600`, `white`, `amber-800` |
| `src/components/Badge.tsx` | 44–46 | `red-100`, `red-900`, `red-700`, `white`, `red-600`, `red-800` |
| `src/components/Badge.tsx` | 49–51 | `blue-100`, `blue-900`, `blue-700`, `white`, `blue-600`, `blue-800` |
| `src/components/Badge.tsx` | 54–56 | `violet-100`, `violet-900`, `violet-700`, `white`, `violet-600`, `violet-800` |

**Observaciones:**

- **Ya existe el token `danger`, pero solo lo usa Button.** El error de Input sigue usando `red-600` (borde) y `red-700` (texto), y Badge `red` usa `red-100`, `red-600`, `red-700`, `red-800` y `red-900`. Hay tres rojos distintos para «error» o «peligro».
- **El color de foco (`teal-600`) se repite** en Button e Input. No encaja con el token `primary`.
- **Los grises varían entre componentes:** el texto secundario es `gray-600` en Input y Card, pero los bordes neutros usan `gray-200` (Card), `gray-300` (Input) y `gray-400` (Badge `outline`).

---

## 4. Nombres de props y variantes que un agente no adivinaría

Son nombres o comportamientos que alguien (una persona o un agente de IA) podría equivocar si escribe el código «por intuición», sin leer el componente.

### Diferencias entre componentes

| Lo que alguien esperaría | Lo que hay en Faro | Dónde |
|---|---|---|
| `variant="primary"` | El botón principal es `variant="solid"`, que además es el valor por defecto. **`primary` es el nombre del token de color, no de la variante.** `<Button variant="primary">` no existe | Button |
| `variant="danger"` usa el token `danger` y `variant="solid"` usa el token `primary` | Correcto, pero los nombres no coinciden: la variante `danger` y el token `danger` se llaman igual, mientras que la variante `solid` y el token `primary` no | Button |
| Clases de Tailwind como `bg-primary` o `bg-danger` | **Sí existen**, gracias a los tokens. También `bg-brand`, aunque `brand` no debe llevar texto encima por su bajo contraste | Todos |
| `variant="secondary"` | No existe. Lo más parecido es `soft` u `outline` | Button |
| `outline` en todos los componentes | Button y Badge usan **`outline`**, pero Card usa **`outlined`** (con «-ed») | Card |
| `solid` en todos los componentes | Button y Badge usan **`solid`** para «relleno», pero Card usa **`filled`** | Card |
| `color="red"` en el botón | Button **no tiene** prop `color`. El rojo se pide con `variant="danger"` | Button |
| `variant="danger"` en la etiqueta | Badge **no tiene** `danger`. El rojo se pide con `color="red"` | Badge |
| Colores con significado (`success`, `warning`, `error`, `info`) | Badge usa nombres de la paleta de Tailwind: `green`, `amber`, `red`, `blue`, `teal`, `violet`, `gray` | Badge |
| Tamaño `lg` en todos | Badge solo tiene `sm` y `md`. Card no tiene `size` | Badge, Card |

### Iconos

| Lo que alguien esperaría | Lo que hay en Faro | Dónde |
|---|---|---|
| `icon={<IconPlus />}` (el icono ya dibujado) | `icon={IconPlus}`: se pasa **el componente sin dibujar**, sin `< />`. El componente decide su tamaño y grosor | Todos |
| `icon="plus"` (un texto) | No acepta textos. Hay que importar el icono de `@tabler/icons-react` | Todos |
| Un componente `IconButton` aparte | No existe. Se usa `<Button iconOnly icon={…} aria-label="…" />` | Button |
| `iconOnly` sin más | Con `iconOnly`, **`icon` y `aria-label` son obligatorios**. Si faltan, TypeScript da error | Button |
| `iconPosition="start"` / `"end"` | Los valores son **`left`** y **`right`** | Button |
| Elegir el lado del icono en el campo | Input no tiene `iconPosition`: el icono va **siempre a la izquierda** | Input |

### Nombres de props

| Lo que alguien esperaría | Lo que hay en Faro | Dónde |
|---|---|---|
| `isLoading`, `busy` | **`loading`** | Button |
| `block`, `width="full"` | **`fullWidth`** | Button |
| `helperText`, `description`, `helper` | **`hint`** | Input |
| `error={true}` (sí o no) | `error` es **un texto**: el mensaje que se muestra. Si hay texto, el campo se pone en rojo y el mensaje sustituye a `hint` | Input |
| `invalid`, `hasError` | No existen. Se usa `error` con texto | Input |
| `subtitle` | **`description`** | Card |
| `actions` | **`footer`** | Card |

### Comportamientos ocultos

| Comportamiento | Dónde |
|---|---|
| **El botón es `type="button"` por defecto**, no `submit`. Dentro de un formulario, para enviarlo hay que poner `type="submit"` | Button |
| **`label` es obligatoria** en Input. No hay forma de crear un campo sin etiqueta visible | Input |
| **`size` en Input es `sm` / `md` / `lg`**, no el número que acepta el `<input>` normal de HTML (anchura en caracteres) | Input |
| **`className` en Input se aplica al contenedor**, no al `<input>`. No sirve para cambiar el estilo del propio campo | Input |
| **Input crea su propio `id`** si no se le da uno, para unir etiqueta y campo | Input |
| **El título de Card es siempre un `<h3>`**, y la tarjeta entera un `<article>`. No se puede cambiar el nivel del título | Card |
| **`iconPosition` y `fullWidth` se ignoran** cuando el botón es `iconOnly` | Button |
| **Con `loading`, el icono se sustituye** por uno girando (`IconLoader2`) y el botón se desactiva | Button |
| **Los tipos internos no se exportan** (`Variante`, `Tamano`, `Color`). Para usarlos fuera hay que sacarlos de las props, por ejemplo `ButtonProps['variant']` | Todos |

---

## 5. Prueba sin reglas

Revisión de `src/screens/antes.tsx`, la pantalla del asistente. Se pidió hacerla «usando los componentes del proyecto», pero sin ninguna regla sobre cómo hacerlo. Esta sección recoge lo que salió mal.

Resumen:

- **Usa bien los 4 componentes** (Button, Input, Card y Badge) donde encajan.
- **Todo lo que no cubren se ha resuelto a mano:** 2 piezas copiadas dentro de la pantalla (la burbuja y el indicador «Escribiendo…»), 3 barras hechas con `<div>`, `<header>` y `<form>`, y 35 valores escritos directamente (34 de Tailwind y un tiempo de espera).
- **Solo un color usa un token** (`bg-primary`, línea 54). El resto son grises y medidas de Tailwind.
- **La pantalla tiene su propio vocabulario en español** (`icono`, `texto`, `titulo`, `pensando`…), distinto de los nombres en inglés de las props de los componentes.

### 5.1 Valores escritos a mano

| Archivo | Línea | Valores | Dónde |
|---|---|---|---|
| `src/screens/antes.tsx` | 50 | `gap-1` | Separación entre burbuja y hora |
| `src/screens/antes.tsx` | 53 | `max-w-[80%]`, `rounded-2xl`, `px-4`, `py-2.5`, `text-base` | Burbuja. `max-w-[80%]` es un **valor inventado** (entre corchetes), fuera de la escala de Tailwind |
| `src/screens/antes.tsx` | 54 | `rounded-br-sm`, `rounded-bl-sm`, `bg-gray-100`, `text-gray-900` | Burbuja: esquina «de cola» y colores del asistente |
| `src/screens/antes.tsx` | 60 | `px-1`, `text-xs`, `text-gray-500` | Hora del mensaje |
| `src/screens/antes.tsx` | 100 | `900` | Milisegundos que tarda la respuesta de ejemplo |
| `src/screens/antes.tsx` | 117 | `max-w-3xl` | Ancho máximo de la pantalla |
| `src/screens/antes.tsx` | 118 | `gap-3`, `border-gray-200`, `px-4`, `py-3` | Cabecera |
| `src/screens/antes.tsx` | 119 | `text-lg`, `font-semibold` | Título «Asistente» |
| `src/screens/antes.tsx` | 128 | `px-4`, `py-6` | Zona de mensajes |
| `src/screens/antes.tsx` | 141 | `max-w-md` | Ancho de la tarjeta del estado vacío |
| `src/screens/antes.tsx` | 145 | `gap-4` | Separación entre mensajes |
| `src/screens/antes.tsx` | 151 | `rounded-2xl`, `rounded-bl-sm`, `bg-gray-100`, `px-4`, `py-2.5`, `text-gray-600` | Indicador «Escribiendo…» |
| `src/screens/antes.tsx` | 161 | `gap-2`, `border-gray-200`, `px-4`, `py-3` | Barra para escribir |

**Observaciones:**

- **Tres grises de texto distintos** para cosas parecidas: `gray-900` (línea 54), `gray-600` (línea 151) y `gray-500` (línea 60).
- **El mismo relleno lateral (`px-4`) se repite 5 veces** (líneas 53, 118, 128, 151 y 161) sin un nombre común.
- **No hay ningún hex**, pero solo `bg-primary` (línea 54) sale de un token de Faro.

### 5.2 Componentes copiados en vez de usados

| Archivo | Línea | Qué se ha copiado | De dónde | Problema |
|---|---|---|---|---|
| `src/screens/antes.tsx` | 47–63 | La **burbuja de mensaje** (`Burbuja`), creada dentro de la pantalla | Ningún componente: no existe en Faro | No está en `src/components/`, no tiene historia en Storybook y no aparece en `docs/componentes.md`. Otra pantalla de chat tendría que volver a copiarla |
| `src/screens/antes.tsx` | 151 | El **aspecto de la burbuja** para «Escribiendo…» | La propia `Burbuja`, líneas 53–54 | **Copia dentro del mismo archivo:** repite `rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-2.5` en lugar de reutilizar `Burbuja`. Si cambia una, la otra se queda atrás |
| `src/screens/antes.tsx` | 53 | El **radio `rounded-2xl`** | Card, `src/components/Card.tsx:41` | Mismo valor copiado a mano, no compartido |
| `src/screens/antes.tsx` | 118, 161 | El **borde `border-gray-200`** | Card `outlined`, `src/components/Card.tsx:22` | Mismo valor copiado a mano, no compartido |
| `src/screens/antes.tsx` | 119 | El **estilo de título `text-lg font-semibold`** | Título de Card, `src/components/Card.tsx:52` | Tipografía copiada. No hay un componente ni un token de título |
| `src/screens/antes.tsx` | 118–126 | La **cabecera** (título, etiqueta y acción) | Ningún componente | Hecha a mano con `<header>` y clases |
| `src/screens/antes.tsx` | 161–178 | La **barra para escribir** (campo y botón de enviar) | Ningún componente | Hecha a mano con `<form>` y clases |

Además, dos componentes se usan **para algo para lo que no están pensados**:

| Archivo | Línea | Uso forzado | Problema |
|---|---|---|---|
| `src/screens/antes.tsx` | 131–142 | **Card como estado vacío** | Funciona, pero Card es para agrupar contenido. Hace falta un ajuste a mano (`className="max-w-md"`, línea 141) para que no ocupe todo el ancho |
| `src/screens/antes.tsx` | 162–169 | **Input como campo de chat** | `label` es obligatoria y siempre visible (línea 163), cuando en un chat se suele ocultar. Además, es de una sola línea y su foco es `teal-600`, que no combina con el botón de enviar en `primary` |

### 5.3 Nombres distintos de los de los componentes

Los componentes usan nombres en inglés (`icon`, `title`, `loading`…). La pantalla ha creado sus propios nombres en español para las mismas ideas, y tiene que traducirlos al pasarlos a los componentes.

| Archivo | Línea | Nombre en la pantalla | Nombre en los componentes | Dónde se traduce |
|---|---|---|---|---|
| `src/screens/antes.tsx` | 26–28 | `icono` | `icon` (Button, Input, Card, Badge) | Línea 137: `icon={icono}` |
| `src/screens/antes.tsx` | 26–28 | `texto` | `children` (Button) | Línea 138: `{texto}` dentro de `<Button>` |
| `src/screens/antes.tsx` | 16 | `titulo` | `title` (Card) | — (lo usa el menú de `App.tsx`) |
| `src/screens/antes.tsx` | 68 | `pensando` | `loading` (Button) | Línea 175: `loading={pensando}` |
| `src/screens/antes.tsx` | 114 | `vacio` | — (no hay prop para el estado vacío) | — |
| `src/screens/antes.tsx` | 20 | `autor: 'usuaria' \| 'asistente'` | `variant` (valores en inglés: `solid`, `soft`…) | Línea 54: el autor decide el aspecto, como haría una variante |
| `src/screens/antes.tsx` | 47 | `Burbuja` | Componentes con nombre en inglés: `Button`, `Card`, `Badge`, `Input` | — |
| `src/screens/antes.tsx` | 18–23 | `Mensaje` con `texto` y `hora` | — | — |

**Observación:** si mañana `Burbuja` pasara a `src/components/`, habría que decidir si se llama `Burbuja` o `MessageBubble`, si su prop es `autor` o `variant`, y si sus valores van en español o en inglés. Hoy no hay ninguna regla que lo diga.

### Por qué ha pasado

No es un fallo de una línea concreta, sino de que **no había reglas**:

- **Nada dice qué hacer cuando falta un componente.** ¿Se crea en `src/components/` con su historia, o se resuelve dentro de la pantalla? Se eligió lo segundo.
- **No hay tokens de espaciado, grises, radios ni tipografía.** Sin ellos, la única opción era escribir valores de Tailwind a mano.
- **No hay convención de idioma para los nombres.** Los componentes usan inglés y la pantalla, español.
- **No hay componentes de estructura de pantalla** (cabecera, barra inferior, estado vacío), así que cada pantalla los hará a su manera.

---

## Recomendaciones (para decidir, no aplicadas)

1. **Completar los tokens.** Ya existen `brand`, `primary` y `danger`. Faltan los grises (texto, bordes, fondos), el color de foco y el color de las variantes `soft`, `outline` y `ghost`. Después, sustituir en los componentes los valores de la sección 3.
2. **Usar el token `danger` en todos los rojos de error o peligro:** el error de Input y Badge `red`.
3. **Unificar los nombres de variantes:** decidir entre `outline` y `outlined`, y entre `solid` y `filled`, y usar el mismo en todos los componentes.
4. **Pasar Badge a colores con significado** (`success`, `warning`, `danger`, `info`, `neutral`) cuando estén definidos los tokens.
5. **Alinear el color de foco** con el color principal o con un color de foco propio de Faro.
6. **Fijar una escala de iconos:** un tamaño por tamaño de componente y un único grosor de trazo.
7. **Documentar los nombres de la sección 4** en las historias de Storybook o en `AGENTS.md`, para que personas y agentes los encuentren sin tener que leer el código.
8. **Escribir reglas para las pantallas** (a partir de la sección 5), por ejemplo en `AGENTS.md`:
   - si falta un componente, se crea en `src/components/` con su historia y su fila en `docs/componentes.md`, nunca dentro de la pantalla;
   - en las pantallas no se escriben colores, medidas ni radios a mano: solo tokens o props de los componentes;
   - se fija un idioma para los nombres de componentes, props y valores.
9. **Crear los componentes que faltaron** en la pantalla del asistente: burbuja de mensaje, indicador de «escribiendo», estado vacío, cabecera de pantalla y campo de chat (con etiqueta oculta y varias líneas).
