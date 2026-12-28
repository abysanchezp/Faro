# ADR-005 · Títulos y textos en las pantallas

## Estado

**Propuesto**

- **Autora:** Abigail Sánchez · Diseñadora de producto
- **Propuesto:** 28/12/2026

## Contexto

Casi todas las pantallas llevan textos sueltos: el título de la pantalla (`<h1>`), un párrafo que explica qué se hace en ella y, a veces, el título de una sección (`<h2>`). Faro no tiene ningún componente para ellos, y dos documentos dicen cosas distintas sobre cómo se pintan:

- **El principio 2 del [ADR-001](001-alcance.md)** dice que una pantalla solo coloca componentes de Faro, y que sus únicas clases son de colocación (`flex`, `gap-…`, `p-…`…), sin clases de color ni de tamaño de texto.
- **[docs/accesibilidad.md](../accesibilidad.md)** (regla 4) dice que el nivel de un encabezado se elige por la estructura y que su tamaño lo dan los tokens (`text-heading`, `text-title`…). Para que un `<h1>` no salga con el tamaño de un párrafo, hay que ponerle una clase de texto.

Como no hay otra forma de hacerlo, cada pantalla resuelve el título a su manera:

- **En los evals 01, 02 y 03** casi todos los intentos ponen clases de texto con tokens al `<h1>` y a los `<p>` (`text-heading`, `text-body`, `text-text-neutral-subtle`), y algunos le ponen un color al contenedor de la pantalla. El 25/12/2026 se decidió darlas por buenas mientras no hubiera un ADR (está en `evals/resultados.md`), y ese criterio se ha aplicado también en las correcciones del 28/12/2026.
- **El límite no está claro:** la decisión del 25/12 cubre el `<h1>` y los `<p>`, pero los intentos también ponen clases de texto a un `<h2>`, a un `<span>` dentro de una Card o a un icono suelto. Quien corrige tiene que decidir cada caso, y dos intentos casi iguales pueden recibir notas distintas.
- **Los checks no lo ven:** `raw-values` solo revisa las clases que una pantalla pone a un componente de Faro. Una etiqueta de HTML como `<h1>` o `<p>` puede llevar cualquier clase con un token, y nadie lo comprueba.
- **No hay un estilo de texto por defecto:** `src/index.css` no le da al `<body>` ni la fuente, ni el tamaño, ni el color de los tokens. Un `<p>` sin clases depende de los estilos de base de Tailwind.

Hace falta decidir cómo se pintan los títulos y los textos de una pantalla, de forma que se pueda comprobar con un script y que un agente acierte sin tener que adivinar.

## Decisión

### 1. Dos componentes nuevos: `Heading` y `Text`

Faro tendrá dos componentes de texto en `src/components/`, con su contrato, sus historias, sus pruebas y sus tokens, como cualquier otro (regla crítica 3 de `AGENTS.md`):

| Componente | Para qué es | Qué pinta |
|---|---|---|
| **`Heading`** | El título de una pantalla o de una sección | Un encabezado de verdad, de `<h1>` a `<h6>`. **El nivel y el tamaño se eligen por separado:** el nivel, por la estructura de la pantalla (un solo `<h1>`, sin saltar niveles); el tamaño, entre los tokens de título (`title`, `heading` y `display`) |
| **`Text`** | Un párrafo o un texto suelto de una pantalla | Un `<p>`, con el tamaño `body` (16 px) y el color de texto de los tokens (`text.neutral.default` o `text.neutral.subtle`) |

Los dos usan solo tokens de componente (`component.heading.*` y `component.text.*`), que apuntan a los tokens semánticos de texto que ya existen. Ninguno de los dos acepta clases que cambien su aspecto: como en el resto de componentes, `className` solo sirve para colocarlos.

**Lo que este ADR no fija:** los nombres exactos de sus props y sus valores. Los fija el contrato de cada componente, con los nombres de [docs/prop-map.md](../prop-map.md) ([ADR-002](002-api.md)). Por ejemplo, el tamaño de `Heading` sería `size` (`sm`, `md` y `lg`), que ya está en el mapa. Si hace falta un nombre que no está (como el del nivel del encabezado, o el de la forma de elegir el gris suave de `Text`), se añade a `docs/prop-map.md` en la misma PR que el contrato. Los contratos y los tokens nuevos los aprueba una persona (sección «Permisos» de `AGENTS.md`).

### 2. En las pantallas no hay clases de texto, en ninguna etiqueta

El principio 2 del ADR-001 se mantiene tal cual y se aplica a **todas** las etiquetas de una pantalla, no solo a los componentes de Faro:

- el título de la pantalla es `<Heading>` con el nivel 1, y los títulos de sección, `<Heading>` con el nivel que les toca;
- los párrafos son `<Text>`;
- una etiqueta de HTML (`<main>`, `<section>`, `<ul>`, `<li>`, `<form>`…) solo lleva clases de colocación;
- el contenedor de la pantalla no lleva color de texto: lo da el estilo de base (punto 3).

Así se acaba la excepción del 25/12/2026: `text-heading`, `text-body` o `text-text-*` en una pantalla pasan a ser un fallo, igual que cualquier otra clase que no sea de colocación.

### 3. El `<body>` toma la fuente, el tamaño y el color de los tokens

`npm run tokens` genera también un estilo de base para el `<body>`: la fuente de la marca, el tamaño `body` y el color `text.neutral.default`. Sale de `tokens/tokens.json` como el resto del CSS generado, así que no se escribe a mano en `src/index.css` (principio 1 del ADR-001). Es solo una red de seguridad para lo que no sea `Heading`, `Text` ni otro componente, no una forma de pintar textos.

### 4. Lo que no sea un título ni un párrafo sigue pidiendo un componente

`Heading` y `Text` no sirven para todo lo que lleve texto. Un estado vacío (un icono, un título y una frase centrados), una lista con su aspecto propio o una cabecera siguen siendo componentes que faltan: se para el trabajo y se avisa, como dice el principio 2 del ADR-001. Montarlos en la pantalla con `Heading`, `Text` y clases de colocación es forzar dos componentes para otra función (error típico 3 de `AGENTS.md`).

### Cómo se comprueba

| Qué | Cómo |
|---|---|
| **Los componentes existen y cumplen** | `npm run checks`, como cualquier otro componente: contrato, prop map, historias y pruebas, solo tokens y accesibilidad (ADR-004) |
| **Ninguna etiqueta de una pantalla lleva clases de texto** | El check `raw-values` revisa las clases de **todas** las etiquetas de `src/screens/` (hoy solo revisa las de los componentes de Faro) y falla con cualquier clase que no sea de colocación. `src/screens/antes.tsx` sigue fuera |
| **El título de la pantalla es un `Heading` de nivel 1** | El check `accessibility` busca en cada pantalla un solo encabezado de nivel 1 y ningún `<h1>`…`<h6>` escrito a mano |
| **El `<body>` toma los tokens** | `npm run tokens -- --check` comprueba que el estilo de base generado está al día |

## Alternativas que se han descartado

| Alternativa | Por qué no |
|---|---|
| **Permitir clases de texto con tokens en las etiquetas de texto** (`<h1>`, `<h2>`, `<p>`, `<span>`) de una pantalla | Es lo más barato, pero cada pantalla elegiría su combinación de tamaño, peso y color, que es lo que ADR-001 quiere evitar: un significado, un token (error típico 4). El límite (¿un `<span>` dentro de una Card? ¿un icono?) habría que decidirlo cada vez, y un agente tendría que acertar tres clases en lugar de un componente |
| **Dejarlo como está, con la excepción del 25/12/2026** | Mantiene la contradicción entre el ADR-001 y `docs/accesibilidad.md`, y deja sin comprobar las etiquetas de HTML de las pantallas |
| **Un solo componente para títulos y textos** | Un título y un párrafo son etiquetas distintas, con reglas de accesibilidad distintas (el nivel del encabezado). Juntarlos obligaría a un prop que diga qué etiqueta pintar, fácil de usar mal |

## Consecuencias

### Lo que ganamos

- **Se acaba la contradicción** entre el principio 2 del ADR-001 y `docs/accesibilidad.md`: el tamaño de un título sale de los tokens, pero a través de `Heading`, no de una clase en la pantalla.
- **Reglas que comprueba un script, sin excepciones:** en una pantalla, cualquier clase que no sea de colocación es un fallo, esté donde esté.
- **Los agentes aciertan más:** escribir `<Heading>` con su nivel es más fácil de acertar que combinar `text-heading` con un color, y el contrato les dice cómo elegir el nivel.
- **Las correcciones de los evals no dependen de interpretar:** el punto 6 de los evals 01, 02 y 03 se corrige igual en todos los intentos.

### Lo que cuesta

- **Dos componentes nuevos de principio a fin:** contrato, tokens de componente, código, historias, pruebas, Figma y su fila en `docs/componentes.md`. Hasta que tengan evals que los usen y estén en Figma no serán `stable` (ADR-004).
- **Un check más estricto:** `raw-values` empezará a fallar en cualquier pantalla con clases de texto. Hoy solo hay `antes.tsx`, que queda fuera, así que no rompe nada en `main`.
- **Los evals que ya se han corregido no cambian:** sus resultados se quedan con el criterio del 25/12/2026. Las pasadas que se hagan cuando `Heading` y `Text` estén en `main` se corrigen con este ADR, y lo que cambie en sus checklists se hace en su propia PR.
- **Hay que actualizar dos documentos:** la regla 4 de `docs/accesibilidad.md` (el tamaño de un título lo da `Heading`, no una clase) y la frase del principio 2 del ADR-001 que solo habla de componentes.

### Próximos pasos

1. Revisar y aceptar este ADR.
2. Proponer los contratos y los tokens de `Heading` y `Text` con la skill `ds-component-creator`, en su propia PR, para que los apruebe una persona.
3. Construir los dos componentes y pasarlos a Figma con la skill `components-to-figma`.
4. Generar el estilo de base del `<body>` con `npm run tokens`.
5. Ampliar los checks `raw-values` y `accessibility` como dice «Cómo se comprueba».
6. Actualizar `docs/accesibilidad.md` y la frase del principio 2 del ADR-001, y quitar el punto de `docs/pendientes.md`.
