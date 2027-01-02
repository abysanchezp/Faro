# Accesibilidad en Faro

La accesibilidad engloba muchos criterios: las pautas WCAG 2.2 tienen más de 80, desde el contraste de los colores hasta los subtítulos de los vídeos. Este design system cubre **cinco reglas**, las que dependen de cómo se construyen sus componentes: **contraste, navegación por teclado, nombre accesible, lectura con lector de pantalla y zona táctil mínima**. Al final hay una tabla con lo que **no** cubre.

Estas cinco reglas son el principio 4 del [ADR-001](adr/001-alcance.md), que además exige que ningún texto mida menos de 16 px. El público de faro-training son mujeres de más de 40 años: muchas ven peor los contrastes bajos, algunas usan el teclado o un lector de pantalla, y todas agradecen una interfaz fácil de leer.

---

## 1. Contraste

### Qué significa

El **contraste** mide cuánto se distingue un color del que tiene detrás. Se expresa como una proporción, del 1:1 (dos colores iguales, imposible de leer) al 21:1 (negro sobre blanco). Cuanto más alto, mejor se ve.

| Qué | Mínimo | Por qué |
|---|---|---|
| **Texto** | **4,5:1** con su fondo | Para que se lea sin esfuerzo, también con la vista cansada o con el sol en la pantalla |
| **Iconos con significado** | **3:1** con su fondo | Se reconocen por su forma, así que necesitan algo menos que el texto |
| **Bordes de los campos** (Input y similares) | **3:1** con el fondo | Si no se ve el borde, no se sabe dónde hay que escribir |
| **Anillo de foco** | **3:1** con lo que tiene alrededor | Si no se ve, quien usa el teclado no sabe dónde está (ver la regla 2) |

En Faro no hay que medirlo a mano: los tokens de color ya cumplen estos mínimos, y su `$description` en `tokens/tokens.json` dice el contraste de cada uno. La página **Fundamentos → Semánticos** de Storybook lo marca con ✓.

### ✅ Correcto

El botón principal usa los tokens de su componente: texto blanco sobre el fondo de marca.

```tsx
<Button>Empezar entrenamiento</Button>
// Fondo: color.background.brand (#d81b5f) · Texto: color.text.brand.inverted (#ffffff)
// Contraste: 4,95:1 → cumple el 4,5:1 del texto
```

### ❌ Incorrecto

Texto blanco sobre el color de marca puro, o un borde de campo demasiado claro. Las dos cosas ocurrieron en Faro antes de tener tokens.

```tsx
<button className="bg-[#ff2052] text-white">Empezar</button>
// Contraste: 3,76:1 → no llega al 4,5:1 del texto

<input className="border border-gray-300" />
// Borde gris claro sobre blanco: 1,5:1 → no llega al 3:1 de los bordes de campo
```

### Checklist

- [ ] El texto tiene **4,5:1** o más con su fondo, también en los estados `hover`, `pressed` y error.
- [ ] Los iconos con significado, los bordes de los campos y el anillo de foco tienen **3:1** o más.
- [ ] Los colores salen de los **tokens** (`bg-…`, `text-…`, `border-…` de `docs/tokens.md`), nunca de la paleta de Tailwind ni de un hex.
- [ ] Si se crea un color nuevo, su `$description` indica el contraste con el color que lleva encima.
- [ ] Los elementos **desactivados** son la única excepción: WCAG no les exige contraste mínimo.

---

## 2. Navegación por teclado

### Qué significa

Hay personas que no usan el ratón: por una lesión en la mano, por temblores o porque usan un lector de pantalla. **Todo lo que se puede hacer con el ratón se tiene que poder hacer con el teclado:**

| Tecla | Qué hace |
|---|---|
| **Tab** | Pasa al siguiente elemento que se puede usar (botón, campo, enlace…). **Mayúsculas + Tab** vuelve al anterior |
| **Enter** | Activa un botón o un enlace, o envía un formulario |
| **Espacio** | Activa un botón o marca una casilla |
| **Esc** | Cierra lo que está abierto encima: un diálogo, un menú o un desplegable |

Además:

- **El orden tiene que ser lógico:** Tab recorre la pantalla en el mismo orden en que se lee, de arriba abajo y de izquierda a derecha.
- **El foco tiene que verse siempre:** el elemento activo se marca con un **anillo doble**, uno **de color** y otro **blanco por fuera**. El de color va separado del elemento por un hueco blanco, para que no se confunda con un botón de su mismo color. Así se ve sobre cualquier fondo: sobre un fondo claro destaca el anillo de color (`color.border.focus.default`, 4,95:1 con el blanco), y sobre un fondo oscuro o de color destaca el anillo blanco (`color.border.focus.inverted`, 17,75:1 con el fondo oscuro). En los botones, el anillo solo aparece al usar el teclado (`focus-visible`), no al hacer clic; en los campos de texto aparece siempre que se está escribiendo (`focus`).
- **El anillo se pone con una sola clase,** que pinta los dos a la vez con sus tokens: `focus-ring` (con los tokens semánticos) o la del componente, como `focus-ring-button` o `focus-ring-input`. Están en `docs/tokens.md`.

### ✅ Correcto

Un elemento que se pulsa es un `<button>` de verdad (el componente `Button`). El navegador ya lo hace accesible con Tab, Enter y Espacio, y el foco se marca con el anillo doble.

```tsx
<Button iconStart={IconPlayerPlay} onClick={empezar}>
  Empezar
</Button>
// Se llega con Tab, se activa con Enter o Espacio
// y, con el foco, muestra el anillo doble: de color por dentro y blanco por fuera.

// Un elemento propio que se pulsa usa la misma clase de anillo:
<a href="/comidas" className="focus-visible:focus-ring">Ver comidas</a>
```

### ❌ Incorrecto

Un `<div>` que solo responde al clic, un orden de Tab forzado y el foco escondido.

```tsx
<div onClick={empezar} className="bg-button-background-brand">Empezar</div>
// Con el teclado no se puede llegar a él ni activarlo.

<input tabIndex={3} />
// Cambia el orden natural: Tab salta de un sitio a otro sin lógica.

<button className="focus:outline-none">Enviar</button>
// Quita el anillo de foco sin poner otro: quien usa el teclado no sabe dónde está.
```

### Checklist

- [ ] Todo lo que se pulsa es un `<button>`, un `<a href>` o un campo de formulario, nunca un `<div>` o un `<span>` con `onClick`.
- [ ] Se puede llegar a cada elemento con **Tab** y volver con **Mayúsculas + Tab**.
- [ ] Los botones se activan con **Enter** y **Espacio**.
- [ ] Lo que se abre encima (diálogos, menús) se cierra con **Esc**, y al cerrarse el foco vuelve a donde estaba.
- [ ] El orden de Tab sigue el orden de lectura. No hay `tabIndex` mayor que 0.
- [ ] Al usar el teclado se ve el **anillo doble** (de color por dentro, blanco por fuera) en todos los elementos, puesto con `focus-ring` o `focus-ring-<componente>`.
- [ ] Nunca se quita el anillo (`outline-none`) sin poner otro igual de visible.
- [ ] Ningún elemento con el foco queda tapado por otro (una cabecera fija o un aviso, por ejemplo).
- [ ] Un botón que está cargando **no pierde el foco**: se bloquea con `aria-disabled`, no con `disabled` (el componente `Button` ya lo hace con `isLoading`).
- [ ] El componente tiene en Storybook una historia **Teclado** que recorre sus partes con Tab y comprueba que el foco se ve. Se ejecuta sola al abrir la historia, y el resultado aparece en el panel **Interactions**.

---

## 3. Nombre accesible

### Qué significa

Un **lector de pantalla** es un programa que lee en voz alta lo que hay en la pantalla. Lo usan personas ciegas o con poca visión. Cuando llega a un botón o a un campo, dice su **nombre**: «Botón, Empezar entrenamiento» o «Campo de texto, Peso en kilos».

Cada componente interactivo tiene que tener un nombre que se entienda **fuera de contexto**. El nombre sale, por este orden de preferencia, de:

1. **Su texto visible:** el texto de un botón o de un enlace.
2. **Su etiqueta (`label`):** la etiqueta de un campo. En Faro, `Input` la exige.
3. **Un `aria-label`:** un texto que no se ve, para los elementos sin texto visible, como un botón de solo icono. En Faro, `Button` con `iconOnly` lo exige.

### ✅ Correcto

```tsx
<Button>Guardar comida</Button>
// Nombre: «Guardar comida»

<Input label="Peso (kg)" />
// Nombre: «Peso (kg)»

<Button iconOnly icon={IconTrash} aria-label="Borrar entrenamiento" />
// Nombre: «Borrar entrenamiento». También aparece al pasar el ratón.
```

### ❌ Incorrecto

```tsx
<button><IconTrash /></button>
// Sin nombre: el lector de pantalla solo dice «Botón».

<input placeholder="Peso (kg)" />
// El placeholder desaparece al escribir y muchos lectores no lo leen como nombre.

<Button iconOnly icon={IconTrash} aria-label="Botón" />
// El nombre no dice qué hace.

<a href="/comidas">Haz clic aquí</a>
// Fuera de contexto, «Haz clic aquí» no dice adónde lleva.
```

### Checklist

- [ ] Cada botón, enlace y campo tiene nombre: texto visible, `label` o `aria-label`.
- [ ] El nombre dice **qué hace o qué pide**, y se entiende sin ver lo que hay alrededor.
- [ ] Los botones de solo icono llevan `aria-label` (en `Button`, con `iconOnly`).
- [ ] Los campos tienen una `label` visible; el placeholder es solo un ejemplo, nunca el nombre.
- [ ] Si el texto visible y el `aria-label` existen a la vez, el `aria-label` **empieza por el texto visible**, para que quien da órdenes por voz pueda decir lo que ve.
- [ ] El panel **Accessibility** de Storybook (complemento `@storybook/addon-a11y`) no muestra fallos en la historia. Revisa sobre todo `button-name` (botón sin nombre), `label` (campo sin nombre) y `label-content-name-mismatch` (el nombre no coincide con lo que se ve).

**Qué impiden ya los componentes de Faro** (TypeScript da error al escribir el código):

| Componente | Qué impide |
|---|---|
| `Button` | Un botón sin texto y sin `iconOnly`; un botón de solo icono sin `aria-label`; un botón con texto y además `aria-label` (su nombre es su texto) |
| `Input` | Un campo sin `label`; un `aria-label` o `aria-labelledby` que tape la etiqueta visible |
| `Badge` | Una etiqueta sin texto (su icono está oculto para el lector de pantalla) |

Lo que TypeScript no puede ver, como un texto vacío (`aria-label=""` o `label=""`), lo avisa la consola del navegador mientras se desarrolla, con un mensaje que empieza por «Faro ·».

---

## 4. Lectura con lector de pantalla

### Qué significa

Quien usa un lector de pantalla no ve la pantalla entera de un vistazo: la recorre **por encabezados**, como el índice de un libro, y oye **todo lo que tiene texto**. Por eso:

- **Los encabezados van en orden:** un `<h1>` por pantalla (su título) y, debajo, `<h2>` para las secciones y `<h3>` para lo que hay dentro, sin saltarse niveles. El nivel se elige por la estructura, nunca por el tamaño de letra. En una pantalla, cada título es un `Heading`: el nivel va en `level` y el tamaño, aparte, en `size`. Los párrafos son `Text`. Ninguno de los dos lleva clases de texto.
- **Los iconos e imágenes con significado tienen texto alternativo:** algo que el lector pueda leer y que diga lo mismo que la imagen.
- **Los iconos e imágenes decorativos se ocultan,** para que el lector no los anuncie y no repita lo que ya dice el texto.

### ✅ Correcto

```tsx
<Heading level={1}>Asistente</Heading>
<Heading level={2} size="sm">Entrenamiento de hoy</Heading>
{/* level 2 por la estructura; size="sm" porque tiene que verse más pequeño que el título */}
<Card heading="Fuerza: tren inferior" headingLevel={3} />
<Text variant="secondary">Tres ejercicios, unos 20 minutos.</Text>

<Badge color="success" iconStart={IconCheck}>Completado</Badge>
// El icono repite lo que dice el texto: es decorativo y está oculto (aria-hidden).

<img src="grafica-peso.png" alt="Tu peso ha bajado 2 kg en el último mes" />
// La imagen tiene significado: el texto alternativo dice lo mismo que la gráfica.

<img src="fondo-olas.svg" alt="" />
// La imagen es decorativa: alt vacío para que el lector la ignore.
```

### ❌ Incorrecto

```tsx
<Heading level={1}>Asistente</Heading>
<Heading level={4}>Entrenamiento de hoy</Heading>
// Salta del nivel 1 al 4 porque «el 4 tenía el tamaño que quería». El tamaño se elige con size.

<h2 className="text-title">Entrenamiento de hoy</h2>
<p className="text-body">Tres ejercicios, unos 20 minutos.</p>
// Título y párrafo sueltos, con clases de texto: en una pantalla son Heading y Text.

<IconAlertTriangle />
// Icono solo, sin texto, que avisa de algo: el lector no lo anuncia y el aviso se pierde.

<img src="grafica-peso.png" />
// Sin alt: el lector lee el nombre del archivo, «grafica-peso punto png».

<img src="fondo-olas.svg" alt="Imagen de fondo con olas" />
// Una imagen decorativa con alt: el lector la anuncia sin aportar nada.
```

### Checklist

- [ ] Cada pantalla tiene **un solo `<h1>`**.
- [ ] Los encabezados bajan de uno en uno (`h1` → `h2` → `h3`), sin saltarse niveles.
- [ ] El nivel del encabezado se elige por la estructura (`level` de Heading, `headingLevel` de Card); su tamaño, aparte, con `size`.
- [ ] Los títulos y los párrafos de una pantalla son `Heading` y `Text`, sin clases de texto ni `<h1>`…`<h6>` o `<p>` sueltos.
- [ ] Cada icono o imagen **con significado** tiene texto alternativo (`alt`, `aria-label` o un texto oculto con `sr-only`).
- [ ] Cada icono **decorativo** lleva `aria-hidden="true"` (los componentes de Faro ya lo hacen) y cada imagen decorativa, `alt=""`.
- [ ] Lo que cambia en la pantalla sin que la persona lo pida (un mensaje nuevo del asistente, un error) se anuncia al lector (con `role="log"`, `role="alert"` o `aria-live`).

**Qué hacen ya los componentes de Faro:**

| Componente | Cómo cumple esta regla |
|---|---|
| `Heading` | Pinta un encabezado de verdad (`<h1>` a `<h6>`). `level` es obligatorio y no tiene valor por defecto, para que siempre se elija por la estructura; el tamaño va aparte, en `size` |
| `Text` | Pinta un párrafo (`<p>`), que el lector lee como texto y no como título |
| `Card` | Su título (`heading`) es un encabezado cuyo nivel se elige con `headingLevel` (por defecto, `h3`): un nivel más que el encabezado bajo el que va la tarjeta. Su icono es decorativo y está oculto |
| `Input` | Con `invalid`, el campo se marca como no válido (`aria-invalid`). Su `errorMessage` se anuncia en cuanto aparece (`role="alert"`) y va unido al campo (`aria-describedby`). Sus iconos son decorativos y están ocultos |
| `Button` y `Badge` | Sus iconos son decorativos y están ocultos: el nombre lo da el texto o el `aria-label` |

---

## 5. Zona táctil mínima

### Qué significa

La **zona táctil** es el área que responde al toque o al clic. Si es pequeña, cuesta acertar con el dedo, sobre todo en el móvil, con temblores o con la vista cansada, y es fácil pulsar lo que hay al lado.

- **Todo lo que se pulsa mide al menos 24 × 24 px.** Es el mínimo de WCAG 2.2 (pauta 2.5.8).
- **Las acciones importantes, mejor más grandes:** en el móvil, usa el tamaño `md` (40 px) o `lg` (48 px) de los controles.
- **Lo que es más pequeño necesita espacio alrededor:** si un elemento mide menos de 24 px, tiene que haber hueco libre suficiente para que un círculo de 24 px a su alrededor no toque a su vecino.

En Faro, la altura de Button e Input sale de los tokens `size.control` (32, 40 y 48 px), así que **todos los tamaños cumplen**. Los botones de solo icono son cuadrados de esa misma medida.

### ✅ Correcto

```tsx
<Button size="lg" iconStart={IconPlayerPlay}>Empezar entrenamiento</Button>
// 48 px de alto: fácil de pulsar en el móvil.

<Button iconOnly icon={IconTrash} aria-label="Borrar" size="sm" />
// Aunque el icono mida 16 px, la zona que se pulsa es todo el botón: 32 × 32 px.
```

### ❌ Incorrecto

```tsx
<IconTrash size={16} onClick={borrar} />
// Solo responde el icono: 16 × 16 px. Además, no se puede usar con el teclado (regla 2).

<Badge color="error" onClick={quitarFiltro}>Hierro ✕</Badge>
// Badge no es un control: no tiene altura de control ni se puede usar con el teclado.

<div className="flex gap-0.5">
  <Button iconOnly size="sm" … /><Button iconOnly size="sm" … />
</div>
// Botones pegados: es fácil pulsar el de al lado.
```

### Checklist

- [ ] Todo lo que se pulsa mide al menos **24 × 24 px**, contando todo el área que responde, no solo el icono.
- [ ] Los botones y campos usan los tamaños de Faro (`sm`, `md` o `lg`), que salen de `size.control`.
- [ ] Las acciones principales en el móvil usan `md` o `lg`.
- [ ] Entre dos elementos que se pulsan hay separación (los tokens `space` o los `gap` de cada componente).
- [ ] Nada que no sea un control (un icono suelto, una `Badge`, un texto) responde al toque: si hace falta pulsarlo, se usa un `Button`.
- [ ] El panel **Accessibility** de Storybook no marca la regla `target-size`. axe la trae desactivada; en Faro está activada en `.storybook/preview.ts`.
- [ ] La historia **Teclado** del componente pasa: además del foco, mide cada elemento al que llega con Tab y falla si mide menos de 24 × 24 px.

---

## Lo que este design system no cubre

Estos criterios también forman parte de la accesibilidad, pero **no están en las cinco reglas anteriores**. Algunos dependen de cómo se escribe el contenido o de cómo se monta cada pantalla, y no solo de los componentes. Hay que tenerlos en cuenta en cada pantalla, aunque Faro todavía no los garantice.

| Criterio | Qué es | Pauta WCAG 2.2 |
|---|---|---|
| **No depender solo del color** | La información no se puede dar únicamente con un color. Un error en rojo también lleva un icono o un texto que diga «error» | 1.4.1 (A) |
| **Texto ampliable al 200 %** | Si la persona amplía el texto al doble, todo se tiene que seguir leyendo, sin cortes ni textos encima de otros | 1.4.4 (AA) |
| **Pantallas estrechas sin scroll horizontal** | En una pantalla de 320 px de ancho (un móvil pequeño o una ventana ampliada al 400 %) el contenido se reorganiza y solo hay que desplazarse hacia abajo | 1.4.10 (AA) |
| **Movimiento reducido** | Si la persona ha pedido en su sistema menos animaciones, la interfaz las quita o las suaviza. Las animaciones pueden marear | 2.3.3 (AAA) |
| **Tiempo suficiente** | Si algo tiene un tiempo límite (una sesión que caduca, un aviso que desaparece), la persona puede pararlo, alargarlo o quitarlo | 2.2.1 (A) |
| **Subtítulos y transcripciones** | Los vídeos llevan subtítulos, y los audios, una transcripción escrita. Por ejemplo, los vídeos de los ejercicios | 1.2.1, 1.2.2 (A) |
| **Idioma de la página** | La página dice en qué idioma está (`lang="es"`), para que el lector de pantalla lo pronuncie bien | 3.1.1 (A) |
| **Lenguaje sencillo** | Los textos usan frases cortas y palabras de uso común, y evitan tecnicismos o los explican | 3.1.5 (AAA) |
| **Sin destellos** | Nada parpadea más de tres veces por segundo: puede provocar crisis en personas con epilepsia fotosensible | 2.3.1 (A) |
| **Ayuda con los errores** | Cuando algo sale mal, se dice qué ha fallado y cómo arreglarlo, en texto y junto al campo con el error | 3.3.1 (A), 3.3.3 (AA) |
