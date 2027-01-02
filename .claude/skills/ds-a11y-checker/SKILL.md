---
name: ds-a11y-checker
description: Revisa la accesibilidad de un componente de src/components o de una pantalla de src/screens con las cinco reglas de docs/accesibilidad.md, agrupadas en cuatro puntos (contraste; teclado, foco visible y zona táctil; nombre accesible; y encabezados en orden y texto alternativo), da un informe por regla y arregla lo que falle. Úsala cuando alguien pida revisar, auditar o comprobar la accesibilidad de un componente o de una pantalla, antes de dar por terminado un componente o una pantalla nuevos, o antes de abrir su PR. No sirve para el contenido o los criterios que docs/accesibilidad.md deja fuera, ni para revisar Figma.
---

# ds-a11y-checker

Revisa un componente o una pantalla de Faro con las reglas de accesibilidad del design system, dice qué cumple y qué no, regla a regla, y arregla lo que falla.

## Alcance

- **Revisa una cosa cada vez:** un componente de `src/components/` (con sus historias) o una pantalla de `src/screens/`. Si piden revisar varias, se hace un informe para cada una.
- **Las cinco reglas de [docs/accesibilidad.md](../../../docs/accesibilidad.md),** con sus checklists, en cuatro puntos:
  1. **Contraste** (regla 1).
  2. **Teclado, foco visible y zona táctil** (reglas 2 y 5). Van juntas porque la historia `Teclado` comprueba las dos: mide cada elemento al que llega con Tab.
  3. **Nombre accesible** (regla 3).
  4. **Encabezados en orden y texto alternativo** (regla 4, lectura con lector de pantalla).
- **No revisa lo que `docs/accesibilidad.md` deja fuera** (su tabla «Lo que este design system no cubre»): ampliar el texto, movimiento reducido, lenguaje sencillo…
- **Revisa el código y lo que se ve en el navegador,** no Figma.
- **`src/screens/antes.tsx` no se arregla nunca:** se guarda tal cual como ejemplo del estado anterior a las reglas ([ADR-001](../../../docs/adr/001-alcance.md)). Se puede revisar para enseñar sus fallos, pero solo se informa.
- **Qué arregla sola y qué propone,** según la sección «Permisos» de [AGENTS.md](../../../AGENTS.md):
  - **Arregla:** el código del componente o de la pantalla, sus historias (también la historia `Teclado` si falta) y sus pruebas, usando solo los tokens y los componentes que ya existen.
  - **Propone y espera:** un token nuevo o un cambio de valor de un token (por ejemplo, un color que no llega al contraste), un cambio de contrato (también actualizar sus `a11y.notes`) y un componente nuevo que haga falta.

## Archivos que lee

- **`docs/accesibilidad.md`:** las reglas, sus mínimos y sus checklists. Es la fuente: si esta skill y el documento no coinciden, manda el documento.
- **Lo que se revisa:**
  - un componente: `src/components/<Componente>.tsx`, sus historias `<Componente>.stories.tsx` y su contrato `contracts/<componente>.json` (sobre todo `a11y`, `states` y `anatomy`);
  - una pantalla: `src/screens/<pantalla>.tsx` y los componentes que usa.
- **`docs/tokens.md`:** las clases de cada token, para saber qué color pinta cada clase y si es un token de Faro.
- **`tokens/tokens.json`:** la `$description` de cada color, que dice su contraste, y `size.control`, las alturas de los controles (32, 40 y 48 px).
- **`tokens/contrast-pairs.json` y `docs/contraste.md`:** qué parejas de color se comprueban y su resultado.
- **`src/stories/keyboard.ts`:** las ayudas de la historia `Teclado` (`tabTo`, `tabOut`, `expectFocusVisible`, `expectMinTargetSize`).
- **`.storybook/preview.ts`:** la configuración del panel Accessibility.

## Pasos

### 1. Prepara la revisión

- **Decide qué se revisa** y dónde se ve:
  - un componente, en Storybook: `npm run storybook` y cada historia en `http://localhost:6006/iframe.html?id=componentes-<componente>--<historia>`;
  - una pantalla, en la app: `npm run dev` y la pantalla en `http://localhost:5173/#/<pantalla>` (el nombre del archivo, sin `.tsx`).
- **Trabaja en una rama propia** si vas a arreglar algo, como cualquier otro cambio.
- **Apunta el punto de partida:** `npm run contrast` y `npm test` tienen que pasar antes de tocar nada. Si ya fallan, dilo en el informe.

### 2. Pasa la revisión automática

Con Playwright (ya instalado), abre cada historia del componente, o la pantalla, e inyecta axe (`node_modules/axe-core/axe.min.js`), el mismo motor del panel Accessibility de Storybook:

- **Activa también** `target-size` (como en `.storybook/preview.ts`) y `label-content-name-mismatch` (viene apagada en axe y la pide la regla 3).
- **En una pantalla, analiza solo la pantalla,** no el menú de la app que la envuelve (la `nav` «Páginas de Faro» de `src/App.tsx`).
- **Revisa también los estados que no se ven al cargar:** el foco (pulsa Tab), el error (`invalid`), lo desactivado y lo que se abre encima, como un diálogo.
- **Reparte cada fallo de axe en su regla** con esta tabla. Lo que no esté en ella se apunta como «fuera de esta revisión»:

  | Regla | Fallos de axe |
  |---|---|
  | 1. Contraste | `color-contrast` |
  | 2. Teclado, foco visible y zona táctil | `tabindex`, `nested-interactive`, `scrollable-region-focusable`, `aria-hidden-focus`, `focus-order-semantics`, `target-size` |
  | 3. Nombre accesible | `button-name`, `link-name`, `label`, `input-button-name`, `aria-input-field-name`, `select-name`, `label-content-name-mismatch` |
  | 4. Encabezados y texto alternativo | `heading-order`, `page-has-heading-one`, `empty-heading`, `image-alt`, `svg-img-alt`, `role-img-alt` |

axe no lo ve todo: encuentra los fallos que se pueden medir. Los pasos 3 a 6 revisan lo demás, leyendo el código.

### 3. Regla 1 · Contraste

- **Cada color sale de un token:** en el código no hay hex, `rgb()`, `oklch()`, corchetes (`text-[#…]`) ni colores de la paleta de Tailwind (`gray-500`). Compruébalo con `docs/tokens.md`.
- **Cada pareja de color que se usa está comprobada:** el texto, el icono con significado, el borde de un campo o el anillo de foco, con el fondo que tiene detrás, está en `docs/contraste.md` y pasa (4,5:1 el texto, 3:1 lo demás). Mira también los estados: `hover`, `pressed`, error y foco.
- **Si una pareja no está en `docs/contraste.md`,** añade su fondo o su color al grupo que le toca en `tokens/contrast-pairs.json` y ejecuta `npm run contrast`.
- **Lo desactivado está exento:** no se cuenta como fallo.
- **Si una pareja no llega al mínimo,** el arreglo es cambiar de token por otro que ya cumpla. Si ninguno cumple, no se cambia el valor de un token: se propone (paso 7).

### 4. Reglas 2 y 5 · Teclado, foco visible y zona táctil

- **Todo lo que se pulsa es un elemento nativo:** `<button>`, `<a href>` o un campo, o un componente de Faro que lo sea. Ningún `<div>` o `<span>` con `onClick`.
- **No hay `tabIndex` mayor que 0,** y Tab recorre todo en el orden de lectura.
- **El foco se ve con el anillo doble,** puesto con `focus-ring` o `focus-ring-<componente>`. Nunca `outline-none` sin otro anillo.
- **Lo que se abre encima se cierra con Esc,** y al cerrarse el foco vuelve a donde estaba.
- **Lo que está cargando no pierde el foco:** se bloquea con `aria-disabled`, no con `disabled`.
- **Un componente tiene su historia `Teclado`:** recorre con `tabTo` cada parte que se usa, en orden, y acaba con `tabOut`. Si falta, créala con las ayudas de `src/stories/keyboard.ts`. Ábrela y comprueba que pasa: en el panel Interactions de Storybook, o con Playwright (si la historia falla, Storybook enseña el error en lugar de la historia).
- **En una pantalla,** recorre con Tab de arriba abajo con Playwright y comprueba en cada paso, con `expectFocusVisible` o a mano, que el foco se ve, que el orden es el de lectura y que el elemento mide al menos 24 × 24 px.
- **Todo lo que se pulsa mide al menos 24 × 24 px,** contando todo el área que responde, no solo el icono. Los botones y campos usan los tamaños de Faro (`sm`, `md` o `lg`), que salen de `size.control`, y las acciones principales en el móvil, `md` o `lg`.
- **Entre dos elementos que se pulsan hay separación,** con los tokens `space` o los `gap` de cada componente: si uno mide menos de 24 px, un círculo de 24 px a su alrededor no toca a su vecino.
- **Nada que no sea un control responde al toque:** un icono suelto, una `Badge` o un texto con `onClick` es un fallo; si hace falta pulsarlo, se usa un `Button`.

### 5. Regla 3 · Nombre accesible

- **Cada botón, enlace y campo tiene nombre:** su texto visible, su `label` o, si no tiene texto, un `aria-label`.
- **El nombre dice qué hace o qué pide,** y se entiende sin ver lo de alrededor: nada de «Haz clic aquí» ni «Botón».
- **Los campos tienen una etiqueta visible;** el placeholder es solo un ejemplo.
- **Si hay texto visible y `aria-label`,** el `aria-label` empieza por el texto visible.
- **Lo que ya impiden los componentes** (la tabla de la regla 3 de `docs/accesibilidad.md`) no hace falta revisarlo a mano, pero sí lo que TypeScript no ve: un texto vacío (`label=""`) o un nombre que no dice nada. Mira también la consola: los avisos que empiezan por «Faro ·» son fallos.

### 6. Regla 4 · Encabezados en orden y texto alternativo

- **Una pantalla tiene un solo `<h1>`,** y los encabezados bajan de uno en uno (`h1` → `h2` → `h3`). En un componente, su encabezado tiene el nivel que le toca donde se usa (en Card, `headingLevel`).
- **El nivel lo decide la estructura, y el tamaño va aparte:** en Heading, `level` y `size`. Un encabezado elegido por su tamaño es un fallo.
- **En una pantalla, los títulos son `Heading` y los párrafos, `Text`:** un `<h1>`…`<h6>` o un `<p>` suelto, o una clase de texto, es un fallo (lo marca también el check `raw-values`).
- **Cada icono o imagen con significado tiene texto alternativo** (`alt`, `aria-label` o un texto con `sr-only`).
- **Cada icono decorativo lleva `aria-hidden="true"` y cada imagen decorativa, `alt=""`.**
- **Lo que cambia sin que la persona lo pida se anuncia** (`role="alert"`, `role="status"`, `role="log"` o `aria-live`).

### 7. Arregla lo que falla

- **Arregla cada fallo en su sitio:**
  - en un componente, en el propio componente;
  - en una pantalla, en la pantalla. Si el fallo es de un componente de Faro, se arregla en el componente, no se tapa desde la pantalla.
- **Usa solo tokens y componentes que ya existen,** y los nombres de [docs/prop-map.md](../../../docs/prop-map.md). Ningún valor escrito a mano.
- **Si el arreglo cambia lo que el componente hace,** añade o cambia la prueba que lo comprueba (`<Componente>.test.tsx`) o la historia `Teclado`.
- **Lo que no puedes arreglar sola, propónlo y espera** (sección «Permisos» de `AGENTS.md`):
  - un token que no llega al contraste y no tiene sustituto;
  - un cambio de contrato, también actualizar sus `a11y.notes` para que digan lo que hace ahora el componente;
  - un componente que falta (por ejemplo, una pantalla que necesita un enlace y Faro no tiene Link).
- **No toques `src/screens/antes.tsx`.**

### 8. Vuelve a comprobar

- **Repite los pasos 2 a 6** sobre lo que has cambiado, hasta que no quede ningún fallo que puedas arreglar.
- **Pasa los comandos de `AGENTS.md`:** `npm run tokens -- --check`, `npm run figma-map -- --check`, `npm run build`, `npm test`, `npm run lint` y `npm run contrast`.
- **Si el arreglo cambia cómo se ve un componente que ya está en Figma** (`figma/components.json`), dilo: hay que volver a pasarlo con `components-to-figma`.

## Resultado

- **Un informe en la respuesta,** con una sección por regla, en este orden y con esta forma:

  ```md
  ## Accesibilidad de <Componente o pantalla>

  | Regla | Estado | Fallos | Arreglados | Por decidir |
  |---|---|---|---|---|
  | 1. Contraste | ✅ / ❌ | 0 | 0 | 0 |
  | 2. Teclado, foco visible y zona táctil | … | … | … | … |
  | 3. Nombre accesible | … | … | … | … |
  | 4. Encabezados y texto alternativo | … | … | … | … |

  ### 1. Contraste
  - **Qué se ha revisado:** historias, estados y parejas de color.
  - **Fallos:** qué falla, dónde (`archivo:línea` o historia) y qué dice la regla.
  - **Arreglo:** qué se ha cambiado, o qué se propone y por qué no se ha hecho.
  ```

  - **Estado ✅** si no queda ningún fallo; **❌** si queda alguno, aunque sea uno por decidir.
  - Al final, **«Fuera de esta revisión»**: lo que axe ha marcado fuera de estas reglas (por ejemplo, `landmark-one-main` o `region`), sin arreglar.
  - Explicado sin jerga, para que lo entienda alguien que no programa.
- **Si hay arreglos:** en una rama y con una PR, con el informe en la descripción y la lista de lo que queda por decidir.
- **Lo que queda por decidir** y no se va a resolver en esta PR se apunta en [docs/pendientes.md](../../../docs/pendientes.md).

## Checklist

Antes de terminar, comprueba:

- [ ] Se ha revisado todo lo que se ve: cada historia del componente, o la pantalla entera, también en foco, error, desactivado y abierto.
- [ ] axe se ha pasado con `target-size` y `label-content-name-mismatch` activadas, y cada fallo está en su regla o en «fuera de esta revisión».
- [ ] Los cuatro puntos tienen su sección en el informe, con estado, fallos y arreglo, aunque no haya fallos.
- [ ] Ningún color está escrito a mano y cada pareja de color que se usa está en `docs/contraste.md` y pasa.
- [ ] Tab llega a todo, en orden, con el anillo doble visible; el componente tiene una historia `Teclado` que pasa.
- [ ] Todo lo que se pulsa mide al menos 24 × 24 px, tiene separación con su vecino y es un control de verdad.
- [ ] Cada botón, enlace y campo tiene un nombre que dice qué hace.
- [ ] Los encabezados van en orden, los iconos e imágenes con significado tienen texto alternativo y los decorativos están ocultos.
- [ ] Los arreglos usan solo tokens, componentes y nombres del prop map, y no se ha tocado `src/screens/antes.tsx`.
- [ ] No se ha cambiado ningún token ni ningún contrato: lo que los necesita está propuesto, no hecho.
- [ ] Pasan `npm run tokens -- --check`, `npm run figma-map -- --check`, `npm run build`, `npm test`, `npm run lint` y `npm run contrast`.
- [ ] Lo que queda por decidir está en el informe y, si no se resuelve en esta PR, en `docs/pendientes.md`.
