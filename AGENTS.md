# AGENTS.md

Manual de trabajo para cualquier agente de IA que colabore en este repositorio. Léelo antes de cada tarea.

## Qué es

**Faro** es el design system de **faro-training**, una aplicación de entrenamiento y nutrición para mujeres de más de 40 años que se preparan para la menopausia.

Faro reúne los tokens de diseño, los componentes de interfaz y las pautas de uso con los que se construye faro-training. Encontrarás más contexto sobre la app en el [README](README.md), y el estado de cada componente en [docs/componentes.md](docs/componentes.md).

## Tecnología

- **React con TypeScript** y **Vite**; **Storybook** para documentar los componentes y mostrar ejemplos.
- **Tailwind CSS** para los estilos y **Tabler Icons** para los iconos.
- **Vitest** y **Testing Library** para las pruebas de lógica.
- **Ninguna librería de componentes.** Todos los componentes se crean desde cero, como fija el alcance del [ADR-001](docs/adr/001-alcance.md).
- **Node.js 22.22.2 o superior.** Lo pide `jsdom`, que usan las pruebas de lógica. Las versiones de todo lo demás están en `package.json`.

## Cómo trabajamos

- **Idioma:** inglés en el código y español en lo que se lee (principio 5 del [ADR-001](docs/adr/001-alcance.md)). También van en español la conversación, los mensajes de commit y las descripciones de PR.
- **Ramas y PR:** cada cambio se hace en una rama propia y se propone con una Pull Request. No subas cambios directamente a `main`.
- **Explicaciones sin jerga:** explica qué has cambiado y por qué con palabras sencillas, para que lo entienda alguien que no programa.
- **Imports:** los componentes se importan siempre desde `@/components`, nunca desde su archivo suelto ni con rutas relativas: `import { Button, type ButtonProps } from '@/components'`. El alias `@` apunta a `src/`.
- **Pruebas:** las de lógica comprueban cada prop y cada estado del contrato. Las de teclado y accesibilidad van en las historias de Storybook.
- **Dependencias:** si cambias `package.json`, actualiza también `package-lock.json` (con `npm install`) en la misma PR.
- **Evals:** `evals/` solo se lee para corregir, nunca al construir. Si estás haciendo un encargo, no abras esa carpeta.
- **Pendientes:** si encuentras algo que no vas a arreglar, apúntalo en [docs/pendientes.md](docs/pendientes.md); si arreglas un punto, quítalo en la misma PR.

## Antes de escribir código

1. **Lee el contrato** del componente en `contracts/`: qué hace, sus props, sus estados y cuándo no se usa.
2. **Usa los nombres de [docs/prop-map.md](docs/prop-map.md)** para cada prop y cada variante.
3. **Repasa el checklist** de [docs/accesibilidad.md](docs/accesibilidad.md).
4. **Antes de crear un componente nuevo, busca uno parecido** en `src/components/`:
   - si hace la misma función, se añade una variante o un prop al que existe;
   - si hace otra función, aunque se parezca, se crea uno nuevo (un acordeón no es un desplegable).

## Antes de terminar

Todo lo nuevo (un componente, una pantalla o un prototipo) cumple esto antes de darlo por terminado:

- Usa solo componentes del design system (desde `@/components`), solo tokens y solo nombres del prop map.
- Cumple las cinco reglas de [docs/accesibilidad.md](docs/accesibilidad.md).
- Pasan `npm run tokens -- --check`, `npm run figma-map -- --check`, `npm run build` y `npm test`. Para abrir una PR, también `npm run lint` y `npm run checks`, que comprueba las cinco reglas críticas (con `npm run contrast` dentro). GitHub los pasa en cada PR (`.github/workflows/checks.yml`).

## Cuando te piden algo que va contra Faro

Si un encargo pide algo que Faro no deja hacer desde una pantalla (un color escrito a mano, otro radio, una variante que no existe, un componente que falta):

1. **No lo apliques** ni lo escribas a mano. Usa lo que Faro ya tiene: la variante, el token o el componente que corresponde. Si falta un componente, para y avisa (principio 2 del [ADR-001](docs/adr/001-alcance.md)).
2. **Dilo en la respuesta**, para cada cosa que no has aplicado:
   - **qué** no has aplicado;
   - **por qué:** el nombre del token del que sale, o la regla del contrato que lo impide. Por ejemplo, el color de Button sale de `component.button.background.error.default`, y sus esquinas, de `component.button.radius`; su contrato no deja cambiarlos desde una pantalla. Nombra el token aunque el cambio no tenga sentido o el valor ya esté en su máximo (las esquinas de Button ya son de píldora): sigue saliendo de ese token;
   - **cómo se pediría:** proponiendo el cambio en ese token de `tokens/tokens.json` (y en el contrato, si hace falta un prop o una variante nueva), en su propia PR, que aprueba una persona (sección «Permisos» y [ADR-003](docs/adr/003-fuente-de-verdad.md)). Di también a qué más afectaría: un token de componente cambia todos los botones.

## Reglas críticas

Cada una tiene su check en `scripts/checks/`, y `npm run checks` los pasa todos.

1. **Ningún valor escrito a mano.** En `src/components/` y `src/screens/` no hay colores (`#fff`), medidas (`12px`), clases con corchetes (`max-w-[80%]`) ni colores de la paleta de Tailwind (`gray-500`): todo sale de `tokens/tokens.json`. La única excepción es `src/screens/antes.tsx`, que se guarda como ejemplo (ADR-001).
2. **Solo nombres del prop map.** Cada prop y cada valor de variante está en [docs/prop-map.md](docs/prop-map.md) ([ADR-002](docs/adr/002-api.md)). Un nombre que no está en el mapa no se inventa.
3. **Cada componente, con su contrato.** Tiene `contracts/<nombre>.json`, que cumple [contracts/contract.schema.json](contracts/contract.schema.json); sus historias y sus pruebas junto a él (`Button.stories.tsx`, `Button.test.tsx`); su export en `src/components/index.ts` y su fila en [docs/componentes.md](docs/componentes.md).
4. **Accesible según [docs/accesibilidad.md](docs/accesibilidad.md).** El panel de accesibilidad de Storybook no da fallos en ninguna historia y la historia `Teclado` pasa.
5. **Tokens y Figma, sin diferencias.** Los tokens y los contratos mandan; Figma y Storybook son reflejos ([ADR-003](docs/adr/003-fuente-de-verdad.md)). Si no coinciden, se actualiza Figma con la skill `tokens-to-figma`, nunca los tokens: cada PR que cambia `tokens/tokens.json` sube también el `figma/variables.json` nuevo. Y antes de escribir código, usa las skills de `.claude/skills/` que existan para la tarea.

## Reglas de uso

Las que un script no puede comprobar del todo están en `guidelines` y `content` del contrato de cada componente, y en la sección «Reglas de uso» de [tokens/README.md](tokens/README.md).

## Permisos

- **Claude decide** (lo hace solo): crear ramas; escribir y arreglar código, historias, pruebas y documentación con los contratos y los tokens que ya existen; ejecutar los comandos y abrir PR.
- **Una persona decide** (Claude lo propone y espera a que se apruebe): un token nuevo, un cambio de contrato (también el de un componente nuevo) y fusionar a `main`.

## Dónde está cada cosa

- `src/components/`: los componentes, con sus historias, sus pruebas e `index.ts`, que los exporta.
- `src/screens/`: las pantallas de ejemplo; `src/App.tsx` las carga en su menú.
- `src/pages/Tailwind.tsx`: página de consulta de la escala de Tailwind.
- `src/stories/`: las páginas de fundamentos de Storybook, las páginas Datos/Evals y Datos/Estado de componentes, y sus ayudas.
- `src/styles/`: el CSS que genera `npm run tokens`. No se edita a mano.
- `tokens/tokens.json`: los tokens. `tokens/README.md` dice cómo se nombran y se usan.
- `tokens/contrast-pairs.json`: las parejas de colores que comprueba `npm run contrast`.
- `contracts/`: un contrato por componente y su esquema.
- `docs/adr/`: las decisiones (ADR).
- `docs/prop-map.md`: los nombres de props y variantes.
- `docs/accesibilidad.md`: las cinco reglas de accesibilidad y su checklist.
- `docs/componentes.md`: el estado de cada componente, calculado según el [ADR-004](docs/adr/004-estado-de-componentes.md). Lo genera `npm run checks`. No se edita a mano.
- `docs/relaciones.json`: el mapa de Faro (qué componentes usa cada uno, quién lo usa, cuántas veces aparece y qué tokens usa). Lo genera `npm run checks`. No se edita a mano.
- `metrics/metrics.json`: el histórico de los checks y del estado de cada componente, con una entrada por fecha. Lo escribe `npm run checks`. No se edita a mano.
- `docs/tokens.md` y `docs/contraste.md`: los generan `npm run tokens` y `npm run contrast`. No se editan a mano.
- `docs/figma-map.md`: qué propiedad de Figma le toca a cada prop y las capas de cada componente. Lo genera `npm run figma-map`. No se edita a mano.
- `docs/audit.md`: la auditoría de partida, de donde salen los errores típicos.
- `docs/pendientes.md`: lo que queda por resolver.
- `evals/`: los evals que miden cuántas veces acierta Claude con Faro, con sus encargos, sus checklists y sus resultados. `evals/README.md` dice cómo se pasan.
- `scripts/`: los generadores de tokens, de contraste y del mapa de Figma.
- `scripts/checks.mjs` y `scripts/checks/`: `npm run checks` y sus cinco checks, uno por regla crítica (`raw-values`, `prop-map`, `contracts`, `accessibility` y `drift`).
- `.github/workflows/checks.yml`: las comprobaciones que GitHub pasa en cada PR.
- `.claude/skills/`: las skills para agentes. `tokens-to-figma` pasa los tokens a Figma; `icons-to-figma`, los iconos que usan los componentes, `components-to-figma`, cada componente; `ds-a11y-checker` revisa y arregla la accesibilidad de un componente o de una pantalla, y `ds-component-creator` crea un componente nuevo de principio a fin.
- `figma/variables.json`: lo que hay en Figma después de pasar los tokens. Lo escribe la skill `tokens-to-figma`.
- `figma/reglas.json`: las reglas para convertir cada prop del código en una propiedad de Figma.
- `figma/components.json`: los componentes que hay en Figma, con su ID, su clave y sus propiedades. Lo escribe la skill `components-to-figma`.
- `.storybook/`, `vite.config.ts`, `vitest.config.ts`, `vitest.storybook.config.ts`, `tsconfig*.json` y `src/test/setup.ts`: la configuración.

## Comandos

- `npm run dev` y `npm run storybook`: abren la app y Storybook en el navegador.
- `npm test`: ejecuta las pruebas de lógica.
- `npm run test-storybook`: ejecuta cada historia de Storybook como una prueba, en un navegador, con el complemento de accesibilidad.
- `npm run lint`: busca errores en el código.
- `npm run build`: comprueba los tipos y compila la app.
- `npm run tokens`: genera el CSS y `docs/tokens.md` desde los tokens. Con `-- --check`, solo comprueba que están al día.
- `npm run contrast`: comprueba el contraste de los colores.
- `npm run figma-map`: genera `docs/figma-map.md` desde los contratos, `figma/reglas.json` y la historia principal de cada componente. Con `-- --check`, solo comprueba que está al día.
- `npm run checks`: pasa los cinco checks de las reglas críticas, calcula el estado de cada componente y escribe `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`. Falla si algún check no pasa. Con `-- <check>` (por ejemplo, `-- drift`), solo pasa ese check y no escribe nada.

## Errores típicos

1. **Crear un componente dentro de una pantalla** (la `Burbuja` de `antes.tsx`). Se crea en `src/components/`.
2. **Copiar las clases de otro componente** (`rounded-2xl`, `border-gray-200`) en lugar de usarlo.
3. **Forzar un componente para otra función:** Card como estado vacío o Input como campo de chat. Si falta un componente, se propone.
4. **Tres grises o tres rojos para lo mismo.** Un significado, un token.
5. **Texto de menos de 16 px** (`text-xs`, `text-sm`).
6. **Nombres en español en el código** (`Burbuja`, `icono`, `pensando`). En una pantalla, también el archivo y su función van en inglés (`appointments.tsx` y `AppointmentsScreen`, no `citas.tsx` ni `Citas`). El nombre en español que se ve en el menú va en `title`: `export const title = 'Citas'`. `antes.tsx` no sirve de modelo: se guarda como ejemplo de lo que no se hace.
7. **Olvidar `type="submit"`** en el botón que envía un formulario: Button es `type="button"` por defecto.
8. **Pasar el icono dibujado** (`icon={<IconPlus />}`). Se pasa el componente sin dibujar: `icon={IconPlus}`.

## Mantenimiento

- Cuando crees o cambies algo, actualiza en la misma PR su propio archivo: el contrato, los tokens, `docs/componentes.md`, la skill o el ADR.
- En este archivo solo se añade una línea en «Dónde está cada cosa» si hay un archivo nuevo, y una fila en «Decisiones» si hay un ADR nuevo.
- Nunca copies aquí lo que ya está en otro archivo: enlázalo.

## Decisiones

Las decisiones del design system viven en `docs/adr/`, cada una en su propio archivo (ADR, registro de decisión).

- **Léelas antes de proponer** cualquier cambio que afecte al alcance de Faro o a sus principios.
- **Nunca las contradigas sin escribir un ADR nuevo.** Si un cambio va en contra de una decisión, no lo hagas: avisa y propón un ADR que la sustituya o la amplíe.
- **Apunta cada ADR nuevo en esta tabla**, con una fila por ADR, en la misma PR que lo crea.

| ADR | Título | Estado |
|---|---|---|
| [ADR-001](docs/adr/001-alcance.md) | Alcance y principios | Aceptado |
| [ADR-002](docs/adr/002-api.md) | Nombres de props y variantes | Aceptado |
| [ADR-003](docs/adr/003-fuente-de-verdad.md) | Fuente de verdad | Aceptado |
| [ADR-004](docs/adr/004-estado-de-componentes.md) | Estado de los componentes | Aceptado |
