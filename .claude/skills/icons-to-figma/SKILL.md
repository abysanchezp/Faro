---
name: icons-to-figma
description: Lleva a la página Icons de Figma los iconos de Tabler Icons que usan los componentes de src/components, y solo esos, como componentes de Figma de 24 × 24 px enlazados a los tokens. Úsala cuando alguien pida pasar o sincronizar los iconos con Figma, cuando un componente empiece a usar un icono nuevo, o antes de components-to-figma. No sirve para los tokens (tokens-to-figma) ni para los componentes (components-to-figma).
---

# icons-to-figma

Pasa a Figma los iconos que usan los componentes de Faro, para que los componentes de Figma puedan intercambiarlos igual que el código.

## Alcance

- **Pasa a Figma los iconos que usan los componentes,** no toda la librería de Tabler Icons. Cuenta solo los que importan los componentes; los que solo salen en sus historias (`*.stories.tsx`) o en sus pruebas (`*.test.tsx`) son ejemplos y no se pasan.
- **Solo la versión outline, nunca la filled.** Si un componente usa un icono filled (su nombre termina en `Filled`, como `IconHeartFilled`), no lo pases: para y dilo.
- **Se usa antes de `components-to-figma`,** que necesita los iconos para el intercambio de instancia.
- **Requisito: `tokens-to-figma` ya ejecutada.** Los iconos se enlazan a sus variables. Si en Figma no están `Semantic/color/icon/neutral/default` y `Semantic/border-width/strong`, para y pide que se pase antes `tokens-to-figma`.
- **No pasa los tokens** (los pasa `tokens-to-figma`) **ni los componentes** (los pasa `components-to-figma`).

## Archivos que lee

- `src/components/*.tsx`, salvo `*.stories.tsx` y `*.test.tsx`: qué iconos importan de `@tabler/icons-react`. Se cuentan los que se importan por su nombre (`import { IconX } from '@tabler/icons-react'`); `TablerIcon` es un tipo, no un icono.
- `node_modules/@tabler/icons-react/dist/esm/icons/<Nombre>.mjs`: el dibujo de cada icono. Su `__iconNode` tiene los paths (y, a veces, círculos o rectángulos), y `createReactComponent("outline", …)` confirma que es la versión outline.
- `node_modules/@tabler/icons-react/dist/esm/defaultAttributes.mjs`: los atributos del SVG outline (`viewBox="0 0 24 24"`, `fill="none"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).

## Pasos

### 0. Prepara el conector

Igual que en `tokens-to-figma`:

- **Con el MCP de Figma** (herramienta `use_figma`): carga antes la skill `figma-use` y abre una sesión con `create_session` sobre el archivo.
- **Con figma-cli:** usa el mismo código de plugin que con el MCP.
- Si no hay ningún conector de Figma conectado, para y dilo.
- Pide a la persona el enlace del archivo de Figma si no lo ha dado.

### 1. Crea solo los iconos que falten

- Busca la página `Icons`; si no existe, créala.
- Mira qué componentes de icono tiene ya y **crea solo los que falten, sin duplicar ninguno.** Así, cuando un componente use un icono nuevo, basta con volver a usar la skill.
- Un icono que ya existe no se vuelve a crear ni se borra: sus instancias en otros componentes siguen enlazadas a él.
- Si en la página hay iconos que ya no usa ningún componente, no los borres: haz una lista y pregunta.

### 2. Ponle el nombre del código sin `Icon`

El nombre del componente de Figma es el del código sin el prefijo `Icon`:

- `IconPlus` → `Plus`
- `IconAlertCircle` → `AlertCircle`

Nunca `IconPlus` ni `tabler/Plus`.

### 3. Haz un componente de 24 × 24 px

Cada icono es un componente nativo de Figma (`figma.createComponent()`) de 24 × 24 px, sin relleno, listo para intercambiarse dentro de otros componentes.

### 4. Copia el dibujo de Tabler Icons tal cual

- Monta el SVG del icono con los atributos outline y los elementos de su `__iconNode`, sin cambiar nada, y conviértelo con `figma.createNodeFromSvg()`.
- **Junta todos sus paths en un único trazo vectorizado** (`figma.flatten()`), en **una sola capa que se llama siempre `SVG`**, dentro del componente. El vector mantiene el trazo (no se convierte en relleno), para que su grosor se pueda enlazar en el paso 5.
- **No vectorices el trazo** (ni con `outlineStroke()` ni con «Contornear trazo»). Si hace falta, lo hace una persona a mano en Figma, después de la skill.
- **El color del trazo usa el token semántico `color.icon.neutral`**: la variable `Semantic/color/icon/neutral/default`, enlazada al color del trazo.
- **El vector conserva su tamaño y su posición naturales** dentro de los 24 px: no se estira ni se centra a mano. Sus restricciones son `SCALE` en los dos ejes, para que escale con el componente sin deformarse.
- Borra el marco que deja `createNodeFromSvg()` cuando el vector ya esté dentro del componente.

### 5. Enlaza el grosor del trazo

El grosor del trazo se enlaza a la variable `Semantic/border-width/strong` (2 px, el mismo `stroke-width` de Tabler Icons).

### 6. Escribe la descripción

La descripción de cada icono dice que es un icono outline de Tabler Icons, su nombre completo y su trazo:

> Icono outline de Tabler Icons · IconPlus · trazo 2px

No pongas los componentes que lo usan: eso cambia cada vez que se añade un componente.

### 7. Colócalos en una cuadrícula

- Los iconos van **directamente en la página**, sin marcos ni secciones que los agrupen.
- En una cuadrícula, por orden alfabético, con **24 px entre uno y otro**, en horizontal y en vertical (8 por fila).
- Cuando se añaden iconos nuevos, se vuelve a ordenar toda la cuadrícula. Mover un icono no rompe sus instancias.

### 8. Devuelve la lista para `components-to-figma`

Al terminar, devuelve la lista **nombre → componente** de todos los iconos de la página, con su ID y su clave, para que `components-to-figma` los use en el intercambio de instancia:

```text
AlertCircle → 12:34 (key 1a2b3c…)
X → 12:40 (key 4d5e6f…)
```

## Resultado

- **En Figma:** la página `Icons`, con un componente por icono que usan los componentes.
- **En la respuesta:**
  - cuántos iconos se han creado y cuántos ya estaban;
  - la lista nombre → componente del paso 8;
  - lo que hay que decidir: iconos de la página que ya no usa ningún componente e iconos filled que se hayan encontrado.

## Checklist

Antes de terminar, comprueba:

- [ ] Los nombres no tienen prefijo: `Plus`, no `IconPlus` ni `tabler/Plus`.
- [ ] Cada icono es un componente de Figma de 24 × 24 px.
- [ ] Cada icono tiene una sola capa, `SVG`, con un único trazo vectorizado.
- [ ] El dibujo es igual que el de Tabler Icons: los mismos paths, el mismo tamaño y la misma posición.
- [ ] Ningún icono está deformado: el vector conserva su tamaño natural y escala con el componente.
- [ ] El grosor del trazo está enlazado a `Semantic/border-width/strong` y el color a `Semantic/color/icon/neutral/default`.
- [ ] La descripción tiene el nombre completo y el trazo: «Icono outline de Tabler Icons · IconPlus · trazo 2px».
- [ ] No hay ningún icono duplicado.
- [ ] Solo están los iconos que usan los componentes, y ninguno es filled.
