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

- **Idioma:** todo en español: conversación, documentación, mensajes de commit y descripciones de PR.
- **Ramas y PR:** cada cambio se hace en una rama propia y se propone con una Pull Request. No subas cambios directamente a `main`.
- **Explicaciones sin jerga:** explica qué has cambiado y por qué con palabras sencillas, para que lo entienda alguien que no programa.
- **Dependencias:** si cambias `package.json`, actualiza también `package-lock.json` (con `npm install`) y súbelo en la misma PR.
