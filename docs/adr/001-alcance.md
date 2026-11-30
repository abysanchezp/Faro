# ADR-001 · Alcance y principios

## Estado

**Aceptado**

- **Autora:** Abigail Sánchez · Diseñadora de producto
- **Propuesto:** 30/11/2026
- **Aceptado:** 30/11/2026, después de reescribir los 5 principios para que todos se puedan comprobar revisando el código o en Storybook
- **Modificado:** 30/11/2026. Por decisión de la autora, y como excepción a la regla de `AGENTS.md` de no cambiar un ADR sin escribir otro nuevo, se edita este ADR directamente: la fuente de los tokens pasa de ser el `@theme` de `src/index.css` a ser `tokens/tokens.json` (principios 1 y 4)

## Contexto

**Faro** es el design system de **faro-training**, una app web de salud para mujeres de más de 40 años que se preparan para la menopausia. Incluye entrenamientos, comidas, un asistente de IA y un panel de datos y métricas.

Hasta ahora Faro ha crecido **sin reglas escritas**. La auditoría (`docs/audit.md`) muestra el resultado:

- **Hay 4 componentes** (Button, Input, Card y Badge), pero **solo 7 tokens**, todos de color (`brand`, `primary` y `danger`, con sus estados). Los únicos componentes que usan tokens son las variantes `solid` y `danger` de Button. El resto de colores, espaciados, radios y tamaños de texto se escriben directamente con la paleta de Tailwind (secciones 2 y 3).
- **Hay tres rojos distintos** para «error» o «peligro» y varios grises para el mismo uso (sección 3).
- **Los nombres no son coherentes:** `outline` frente a `outlined` y `solid` frente a `filled` (sección 4).
- **La primera pantalla hecha sin reglas** (`src/screens/antes.tsx`) tiene 35 valores escritos a mano, copia una burbuja de mensaje en lugar de usar un componente y mezcla nombres en español con los nombres en inglés de los componentes (sección 5).
- **Varios textos miden menos de 16 px:** `text-sm` (14 px) y `text-xs` (12 px) en etiquetas, mensajes de ayuda, Badge, el botón `sm` y la hora de los mensajes. Para el público de faro-training eso dificulta la lectura.

El estado previo a este ADR está guardado en la rama **`antes`**, para poder compararlo más adelante.

Hace falta decidir **qué cubre Faro** y **qué reglas debe cumplir todo lo que se haga con él**, tanto si lo hace una persona como un agente de IA.

## Decisión

### Alcance

| | Dentro | Fuera (por ahora) |
|---|---|---|
| **Plataforma** | Web, con React y TypeScript | Apps móviles nativas |
| **Marca** | Una sola: faro-training | Otras marcas o versiones de marca blanca |
| **Componentes** | Propios, creados desde cero en `src/components/` | Librerías de componentes (MUI, Chakra, shadcn/ui, Radix…) |
| **Estilos** | Tailwind CSS, a través de los tokens de Faro | CSS escrito a mano fuera de Tailwind |
| **Iconos** | Tabler Icons (`@tabler/icons-react`) | Otras librerías de iconos |
| **Gráficas** | — | Las gráficas del panel de datos y métricas. Se decidirán en otro ADR |

El modo oscuro no se decide en este ADR.

### Principios

Cada principio se puede comprobar **revisando el código** o **mirándolo en Storybook**, sin tener que interpretarlo. La tabla de debajo resume cómo.

**Excepción:** `src/screens/antes.tsx` se conserva tal cual como ejemplo del estado anterior a este ADR (ver Consecuencias), así que queda fuera de estas comprobaciones.

#### 1. Todo valor visual sale de un token de Faro

Los colores, fuentes, espaciados, radios, tamaños de texto y sombras se definen como tokens en **`tokens/tokens.json`**, en formato DTCG. Es la **única fuente** de esos valores: el `@theme` de `src/index.css` se genera a partir de ese archivo y no se edita a mano. En `src/components/` y `src/screens/`, toda clase de Tailwind que fije uno de esos valores usa el nombre de un token de `tokens/tokens.json`.

**Cómo se comprueba, revisando el código** de `src/components/` y `src/screens/`:
- no aparecen colores hexadecimales (`#…`), `rgb()` ni `oklch()`;
- no aparecen valores entre corchetes (`[80%]`, `[13px]`…);
- cada clase de color, fuente, espaciado, radio, tamaño de texto o sombra (por ejemplo `bg-…`, `font-…`, `p-…`, `gap-…`, `rounded-…`, `text-…`, `shadow-…`) termina en el nombre de un token que existe en `tokens/tokens.json`. Por ejemplo, `bg-primary` cumple si existe el token de color `primary`; `bg-teal-50` o `rounded-lg` no cumplen, porque no son tokens de Faro;
- en `src/index.css` no hay tokens escritos a mano: todo lo que hay dentro de `@theme` sale de `tokens/tokens.json`.

#### 2. Las pantallas solo se construyen con componentes de Faro

Una pantalla de `src/screens/` solo coloca componentes de `src/components/`. No define componentes propios ni les da aspecto con clases.

Si para hacer una pantalla falta un componente, **no se improvisa**: se para el trabajo y se avisa de qué falta, sin crear nada. La persona responsable decide si se crea y cómo, y el componente se añade en su propia PR antes que la pantalla.

**Cómo se comprueba, revisando el código** de cada archivo de `src/screens/`:
- la única función que devuelve JSX es la pantalla que se exporta por defecto: no hay otros componentes dentro (como `Burbuja`);
- todas las etiquetas con aspecto propio son componentes importados de `src/components/`;
- las únicas clases de Tailwind son de colocación: `flex`, `grid`, `items-…`, `justify-…`, `gap-…`, `p-…`, `m-…`, `w-…`, `h-…`, `min-…`, `max-…` y `overflow-…`. No hay clases de color, borde, radio, sombra ni tamaño de texto.

#### 3. Todo componente está documentado en Storybook con todas sus opciones

Cada componente de `src/components/` tiene una historia en Storybook que enseña todas sus variantes, tamaños y estados, y una fila en `docs/componentes.md`.

**Cómo se comprueba:**
- **revisando el código:** para cada `src/components/X.tsx` existe `src/components/X.stories.tsx` y hay una fila `| X | ✅ |` en `docs/componentes.md`;
- **en Storybook:** en la página del componente se ve al menos una vez cada valor de `variant`, cada valor de `size` y cada estado que acepte (por ejemplo `disabled`, `loading` o `error`).

#### 4. Accesibilidad WCAG 2.2 AA en contraste, foco, tamaño y nombres, con texto de 16 px como mínimo

Faro sigue las pautas WCAG 2.2 de nivel AA. Este principio fija las comprobaciones que se exigen en cada componente y pantalla:

- **Contraste:** cada pareja de color de texto y fondo cumple 4,5 a 1, y cada borde o control, 3 a 1.
- **Foco:** todo lo que se puede usar con el teclado muestra un contorno visible al recibir el foco.
- **Tamaño de pulsación:** todo lo que se pulsa mide 24 × 24 px como mínimo.
- **Nombre accesible:** todo control tiene un nombre que leen los lectores de pantalla.
- **Tamaño de texto:** ningún texto mide menos de 16 px.

**Cómo se comprueba:**
- **revisando el código:**
  - cada token de color de `tokens/tokens.json` que se usa con texto encima indica en su `$description` su contraste con ese texto, y ese contraste llega al mínimo;
  - los elementos que se pulsan tienen un alto y un ancho de 24 px o más (`h-6` / `size-6` o mayores);
  - cada campo tiene `label` y cada botón sin texto, `aria-label`;
  - no aparecen `text-xs` ni `text-sm`, ni ningún tamaño de texto por debajo de 16 px (`text-base`).
- **en Storybook:** al recorrer las historias con la tecla Tab, cada botón, campo o enlace muestra un contorno visible.

#### 5. Inglés en el código, español en lo que se lee

Todo nombre de código va **en inglés**: componentes, props, valores de props, tokens, tipos, variables, funciones y archivos de `src/`. Todo texto que lee una persona va **en español**: textos visibles de la interfaz, comentarios del código y documentos de `docs/`.

**Cómo se comprueba:**
- **revisando el código:** en `src/` no hay nombres de código en español (como `Burbuja`, `Variante`, `icono` o `pensando`); los comentarios y los documentos de `docs/` están en español;
- **en Storybook:** todos los textos que se ven en las historias (botones, etiquetas, mensajes y descripciones) están en español. Los nombres de opciones del panel de controles, como `variant` o `size`, son código y van en inglés.

#### Cómo se comprueba cada principio

| Principio | Revisando el código | Mirándolo en Storybook |
|---|---|---|
| **1. Todo valor visual sale de un token** | ✅ Sin hex, `rgb()`, `oklch()` ni corchetes, cada clase visual usa el nombre de un token de `tokens/tokens.json` y el `@theme` de `src/index.css` no tiene nada escrito a mano | — |
| **2. Las pantallas solo usan componentes de Faro** | ✅ En `src/screens/`: un solo componente por archivo, nada con aspecto propio y solo clases de colocación | — |
| **3. Todo componente está documentado** | ✅ Existe `X.stories.tsx` y la fila en `docs/componentes.md` | ✅ Aparecen todos los valores de `variant` y `size` y todos los estados |
| **4. Accesibilidad AA y 16 px** | ✅ Contraste anotado en cada token, zonas de 24 px, `label` / `aria-label` y nada por debajo de `text-base` | ✅ Contorno visible al recorrer con Tab |
| **5. Inglés en el código, español en lo que se lee** | ✅ Nombres de código en inglés, comentarios y `docs/` en español | ✅ Textos visibles de las historias en español |

## Consecuencias

### Lo que ganamos

- **Coherencia:** si todo sale de los tokens, cambiar un color o una medida se hace en un solo sitio y se aplica en todo faro-training.
- **Reglas que se pueden comprobar:** cada principio tiene una forma clara de saber si se cumple. Se puede revisar a mano en cada PR y, más adelante, automatizar.
- **Agentes de IA más fiables:** con el principio 2, un agente no se inventa componentes ni valores. Se detiene y pregunta.
- **Accesibilidad pensada para el público real:** el texto de 16 px como mínimo y el nivel AA tienen en cuenta a las usuarias de faro-training.

### Lo que cuesta

Hoy `main` **no cumple** varios principios. Ponerse al día requiere trabajo:

| Principio | Qué falta | Referencia en `docs/audit.md` |
|---|---|---|
| 1. Tokens | `tokens/tokens.json` solo tiene la capa primitive. Falta: añadir la capa semántica (`primary`, `danger`, textos, fondos, bordes, foco…); crear el generador que convierta `tokens.json` en el `@theme` de `src/index.css`, donde hoy `brand`, `primary`, `danger` y `font-sans` están escritos a mano; y sustituir todos los valores de Tailwind de los 4 componentes y de las pantallas | Secciones 2 y 3 |
| 2. Solo componentes | Crear los componentes que faltaron en la pantalla del asistente: burbuja de mensaje, indicador de «escribiendo», estado vacío, cabecera y campo de chat | Sección 5.2 |
| 3. Documentación | Se cumple hoy en los 4 componentes. Habrá que mantenerlo con cada componente nuevo | — |
| 4. Accesibilidad y 16 px | Sustituir los textos `text-sm` y `text-xs` de Input, Card, Badge y Button `sm`; Badge y Button `sm` tendrán que crecer o cambiar de diseño. Anotar el contraste en la `$description` de los tokens de `tokens/tokens.json` que llevan texto encima | Secciones 2 y 5.1 |
| 5. Idioma | Traducir al inglés los nombres internos de los 4 componentes (`Variante`, `Tamano`, `variantes`, `tamanos`, `IconoVisible`, `conTexto`…) y de la pantalla del asistente (`Burbuja`, `icono`, `pensando`…) | Secciones 4 y 5.3 |

Además:

- **Trabajo más lento al principio:** el principio 2 obliga a parar cuando falta un componente, así que una pantalla puede quedar bloqueada hasta que se cree lo que necesita.
- **Componentes más grandes:** con 16 px como mínimo, algunos componentes (Badge y Button `sm`) ocuparán más espacio.
- **`src/screens/antes.tsx` se queda como está** en `main`, como ejemplo de lo que ocurre sin reglas, y también en la rama `antes`. Las pantallas nuevas sí deben cumplir este ADR.

### Próximos pasos

1. ~~Revisar y aceptar este ADR~~. Hecho: aceptado el 30/11/2026.
2. Enlazarlo desde `AGENTS.md` para que los agentes lo lean antes de cada tarea.
3. Abrir una PR por principio para poner `main` al día, empezando por los tokens (principio 1).
