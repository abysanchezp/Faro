# AGENTS.md

Manual de trabajo para cualquier agente de IA que colabore en este repositorio. Léelo antes de cada tarea.

## Qué es

**Faro** es el design system de **faro-training**, una aplicación de entrenamiento y nutrición para mujeres de más de 40 años que se preparan para la menopausia.

Faro reúne los tokens de diseño, los componentes de interfaz y las pautas de uso con los que se construye faro-training. Encontrarás más contexto sobre la app y el estado del proyecto en el [README](README.md).

## Tecnología

- **React con TypeScript**, usando **Vite** como herramienta de desarrollo y compilación.
- **Storybook** para documentar los componentes y mostrar ejemplos.
- **Tailwind CSS** para los estilos.
- **Tabler Icons** para los iconos.
- **Ninguna librería de componentes.** Todos los componentes se crean desde cero. No instales librerías como MUI, Chakra, shadcn/ui, Radix, Headless UI u otras parecidas.
- **Node.js LTS 22.12 o superior.**

## Cómo trabajamos

- **Idioma:** inglés en el código y español en todo lo demás, como dice el principio 5 del [ADR-001](docs/adr/001-alcance.md). En español van la conversación, la documentación, los comentarios del código, los textos de la interfaz, los mensajes de commit y las descripciones de PR.
- **Ramas y PR:** cada cambio se hace en una rama propia y se propone con una Pull Request. No subas cambios directamente a `main`.
- **Explicaciones sin jerga:** explica qué has cambiado y por qué con palabras sencillas, para que lo entienda alguien que no programa.
- **Imports de componentes:** se importan siempre desde `@/components` (el archivo `src/components/index.ts`), nunca desde su archivo suelto ni con rutas relativas. Por ejemplo, `import { Button, type ButtonProps } from '@/components'`. Cada componente nuevo se añade a ese archivo, con su tipo de props. El alias `@` apunta a `src/` y está configurado en `vite.config.ts`, `tsconfig.app.json` y `.storybook/main.ts`.
- **Pruebas:** cada componente tiene un archivo de pruebas de lógica junto a él (`Button.test.tsx`), que comprueba lo que hace cada prop y cada estado de su contrato. Se ejecutan con `npm test`. Las pruebas de teclado y de accesibilidad no van ahí: están en las historias de Storybook. Si cambias un componente o su contrato, cambia también sus pruebas.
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
