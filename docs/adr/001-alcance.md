# ADR-001 · Alcance y principios

## Estado

**Propuesto**

- **Autora:** Abigail Sánchez · Diseñadora de producto
- **Fecha:** 30/11/2026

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

Cada principio dice **cómo se comprueba**, para que cualquiera (persona o agente) pueda saber si se cumple sin interpretarlo.

#### 1. Todo valor visual sale de un token de Faro

Los colores, espaciados, radios, tamaños de texto y sombras se definen como tokens en `src/index.css` (`@theme`). Los componentes y las pantallas solo usan esos tokens.

**Cómo se comprueba:** en `src/components/` y `src/screens/` no aparece ninguno de estos:
- colores hexadecimales (`#…`), `rgb()` ni `oklch()`;
- valores entre corchetes (`[80%]`, `[13px]`…);
- nombres de la paleta de Tailwind (`teal-600`, `gray-100`, `red-700`…).

#### 2. Las pantallas solo usan componentes de Faro; si falta uno, el trabajo se para y se avisa

Una pantalla de `src/screens/` se construye únicamente con componentes de `src/components/`. Si para hacerla falta un componente que no existe, **no se improvisa**: se para el trabajo y se avisa de qué falta, sin crear nada. La persona responsable decide si se crea el componente y cómo.

**Cómo se comprueba:**
- los archivos de `src/screens/` solo definen la pantalla, sin componentes propios dentro;
- cada elemento visual de la pantalla es un componente importado de `src/components/`;
- ante un componente que falta, la respuesta es un aviso, no código nuevo.

#### 3. Todo componente está documentado

Cada componente de `src/components/` tiene una historia en Storybook con sus variantes y estados, y una fila en `docs/componentes.md`.

**Cómo se comprueba:** para cada `src/components/X.tsx`:
- existe `src/components/X.stories.tsx`;
- hay una fila `| X | ✅ |` en `docs/componentes.md`.

#### 4. Todo cumple WCAG 2.2 nivel AA, con texto de 16 px como mínimo

Todos los componentes y pantallas cumplen las pautas de accesibilidad WCAG 2.2 en el nivel AA. Además, para facilitar la lectura a las usuarias de faro-training, **ningún texto mide menos de 16 px**.

**Cómo se comprueba:**
- el texto tiene un contraste de 4,5 a 1 como mínimo con su fondo, y los bordes y controles, de 3 a 1;
- el foco del teclado es siempre visible;
- las zonas que se pulsan miden 24 × 24 px como mínimo;
- no aparecen `text-xs` ni `text-sm`, ni ningún tamaño de texto por debajo de 16 px (`text-base`).

#### 5. Inglés para el código, español para todo lo demás

Los nombres de componentes, props, valores de props, tokens, variables y archivos de código van **en inglés**. Lo que lee una persona va **en español**: textos de la interfaz, documentación, comentarios, mensajes de commit y descripciones de PR.

**Cómo se comprueba:**
- en `src/` no hay nombres de código en español (como `Burbuja`, `icono` o `pensando`);
- todos los textos visibles en la interfaz y los documentos de `docs/` están en español.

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
| 1. Tokens | Crear tokens de grises, espaciado, radios, tipografía y foco, y sustituir todos los valores de Tailwind de los 4 componentes | Secciones 2 y 3 |
| 2. Solo componentes | Crear los componentes que faltaron en la pantalla del asistente: burbuja de mensaje, indicador de «escribiendo», estado vacío, cabecera y campo de chat | Sección 5.2 |
| 3. Documentación | Se cumple hoy. Habrá que mantenerlo con cada componente nuevo | — |
| 4. Accesibilidad y 16 px | Revisar los textos `text-sm` y `text-xs` de Input, Card, Badge y Button `sm`. Badge y Button `sm` tendrán que crecer o cambiar de diseño | Secciones 2 y 5.1 |
| 5. Idioma | Los componentes ya cumplen. Las pantallas nuevas deberán usar nombres en inglés | Sección 5.3 |

Además:

- **Trabajo más lento al principio:** el principio 2 obliga a parar cuando falta un componente, así que una pantalla puede quedar bloqueada hasta que se cree lo que necesita.
- **Componentes más grandes:** con 16 px como mínimo, algunos componentes (Badge y Button `sm`) ocuparán más espacio.
- **`src/screens/antes.tsx` se queda como está** en `main`, como ejemplo de lo que ocurre sin reglas, y también en la rama `antes`. Las pantallas nuevas sí deben cumplir este ADR.

### Próximos pasos

1. Revisar y aceptar este ADR (pasar el estado a **Aceptado**).
2. Enlazarlo desde `AGENTS.md` para que los agentes lo lean antes de cada tarea.
3. Abrir una PR por principio para poner `main` al día, empezando por los tokens (principio 1).
