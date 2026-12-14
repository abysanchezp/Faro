# AGENTS.md

Manual de trabajo para cualquier agente de IA que colabore en este repositorio. Léelo antes de cada tarea.

## Qué es

**Faro** es el design system de **faro-training**, una aplicación de entrenamiento y nutrición para mujeres de más de 40 años que se preparan para la menopausia.

Faro reúne los tokens de diseño, los componentes de interfaz y las pautas de uso con los que se construye faro-training. Encontrarás más contexto sobre la app en el [README](README.md), y el estado de cada componente en [docs/componentes.md](docs/componentes.md).

## Tecnología

- **React con TypeScript**, usando **Vite** como herramienta de desarrollo y compilación.
- **Storybook** para documentar los componentes y mostrar ejemplos.
- **Tailwind CSS** para los estilos.
- **Tabler Icons** para los iconos.
- **Vitest** y **Testing Library** para las pruebas de lógica.
- **Ninguna librería de componentes.** Todos los componentes se crean desde cero, como fija el alcance del [ADR-001](docs/adr/001-alcance.md).
- **Node.js 22.12 o superior.** Las versiones de todo lo demás están en `package.json`.

## Cómo trabajamos

- **Idioma:** inglés en el código y español en lo que se lee, como dice el principio 5 del [ADR-001](docs/adr/001-alcance.md). También van en español la conversación, los mensajes de commit y las descripciones de PR.
- **Ramas y PR:** cada cambio se hace en una rama propia y se propone con una Pull Request. No subas cambios directamente a `main`.
- **Explicaciones sin jerga:** explica qué has cambiado y por qué con palabras sencillas, para que lo entienda alguien que no programa.
- **Tokens:** todo valor visual sale de `tokens/tokens.json` (principio 1 del ADR-001).
  - Cómo se construye y se nombra un token: [tokens/README.md](tokens/README.md).
  - Qué clase de Tailwind tiene cada token: [docs/tokens.md](docs/tokens.md).
  - Después de cambiar `tokens/tokens.json`, ejecuta `npm run tokens`. Genera `src/styles/tokens.css`, `src/styles/theme.css` y `docs/tokens.md`, que no se editan a mano.
  - El contraste de los colores se comprueba con `npm run contrast`. Las reglas están en `tokens/contrast-pairs.json` y el resultado, en [docs/contraste.md](docs/contraste.md).
- **Componentes:** cada componente de `src/components/` tiene, junto a él y con su mismo nombre, sus historias (`Button.stories.tsx`) y sus pruebas (`Button.test.tsx`). Además tiene:
  - su contrato en `contracts/`, que cumple [contracts/contract.schema.json](contracts/contract.schema.json);
  - su fila en [docs/componentes.md](docs/componentes.md).
- **Nombres de props y variantes:** están en [docs/prop-map.md](docs/prop-map.md), según el [ADR-002](docs/adr/002-api.md). Un nombre que no está en el mapa no se inventa.
- **Accesibilidad:** las cinco reglas, con sus ejemplos y su checklist, están en [docs/accesibilidad.md](docs/accesibilidad.md) (principio 4 del ADR-001).
- **Imports de componentes:** se importan siempre desde `@/components` (el archivo `src/components/index.ts`), nunca desde su archivo suelto ni con rutas relativas. Por ejemplo, `import { Button, type ButtonProps } from '@/components'`. Cada componente nuevo se añade a ese archivo, con su tipo de props. El alias `@` apunta a `src/` y está configurado en `vite.config.ts`, `tsconfig.app.json` y `.storybook/main.ts`.
- **Pruebas:** las pruebas de lógica comprueban lo que hace cada prop y cada estado del contrato, y se ejecutan con `npm test`. Las pruebas de teclado y de accesibilidad no van ahí: están en las historias de Storybook. Si cambias un componente o su contrato, cambia también sus pruebas.
- **Comandos:** están en los `scripts` de `package.json`. Antes de abrir una PR, comprueba que pasan `npm run lint`, `npm test`, `npm run build`, `npm run tokens -- --check` y `npm run contrast`.
- **Dependencias:** si cambias `package.json`, actualiza también `package-lock.json` (con `npm install`) y súbelo en la misma PR.
- **Pendientes:** lo que queda por resolver está en [docs/pendientes.md](docs/pendientes.md). Si arreglas un punto, quítalo de la lista en la misma PR; si encuentras algo nuevo que no vas a arreglar, apúntalo ahí.

## Decisiones

Las decisiones del design system viven en `docs/adr/`, cada una en su propio archivo (ADR, registro de decisión).

- **Léelas antes de proponer** cualquier cambio que afecte al alcance de Faro o a sus principios.
- **Nunca las contradigas sin escribir un ADR nuevo.** Si un cambio va en contra de una decisión, no lo hagas: avisa y propón un ADR que la sustituya o la amplíe.
- **Apunta cada ADR nuevo en esta tabla**, con una fila por ADR, en la misma PR que lo crea.

| ADR | Título | Estado |
|---|---|---|
| [ADR-001](docs/adr/001-alcance.md) | Alcance y principios | Aceptado |
| [ADR-002](docs/adr/002-api.md) | Nombres de props y variantes | Aceptado |
