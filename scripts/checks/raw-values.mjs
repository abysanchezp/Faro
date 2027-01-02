// Check raw-values · regla crítica 1 de AGENTS.md: ningún valor escrito a mano.
//
//   - En src/components, src/screens y src/App.tsx: ningún color en hex, rgb(), hsl() ni oklch(),
//     ninguna medida en px, ningún valor entre corchetes y ningún color de la paleta de Tailwind.
//   - En src/components: toda clase con un valor (color, medida, radio, texto, sombra…) sale
//     de un token de componente (component.<nombre>), del propio componente o de uno que usa por dentro.
//   - En src/screens (principio 2 del ADR-001):
//       · todas las etiquetas, sean componentes de Faro o de HTML, solo llevan clases de colocación
//         en className: nada de color, texto, borde, radio ni sombra, como <Button className="bg-red-500">
//         o <p className="text-body">;
//       · los títulos y los párrafos son Heading y Text, nunca <h1>…<h6> ni <p> sueltos.
//
// src/screens/antes.tsx no se comprueba: se guarda como ejemplo de lo que no se hace (ADR-001).

import {
  EXAMPLE_SCREENS,
  PALETTE_CLASS,
  classTokens,
  componentFiles,
  componentName,
  contractOf,
  createResult,
  exists,
  jsxElements,
  kebab,
  parseClass,
  parseSource,
  screenFiles,
  stringLiterals,
} from './lib.mjs'

/** Clases de colocación que una pantalla puede poner a un componente de Faro (ADR-001, principio 2). */
const LAYOUT = /^(?:flex|inline-flex|grid|inline-grid|block|inline-block|hidden|contents|items-|justify-|self-|place-|content-|order-|col-|row-|grow|shrink|basis-|flex-|gap-|gap$|p[xytrblse]?-|m[xytrblse]?-|w-|h-|size-|min-|max-|overflow-|relative|absolute|fixed|sticky|static|inset-|top-|right-|bottom-|left-|start-|end-|z-|sr-only)/

/** Etiquetas de HTML que tienen su componente de Faro: en una pantalla se usa el componente. */
const TEXT_TAGS = {
  h1: 'Heading level={1}',
  h2: 'Heading level={2}',
  h3: 'Heading level={3}',
  h4: 'Heading level={4}',
  h5: 'Heading level={5}',
  h6: 'Heading level={6}',
  p: 'Text',
}

/** Fallos de valores escritos a mano en cualquier texto del código. */
function rawValueErrors(text) {
  const found = []
  for (const match of text.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) found.push(`color en hex ${match[0]}`)
  for (const match of text.matchAll(/\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/g)) found.push(`color escrito a mano ${match[0]}…)`)
  for (const match of text.matchAll(/(?<![\w-])-?\d*\.?\d+px\b/g)) found.push(`medida escrita a mano ${match[0]}`)
  for (const token of classTokens(text)) {
    const parsed = parseClass(token)
    if (parsed?.arbitrary || /\[[^\]]*\]/.test(token)) found.push(`valor entre corchetes ${token}`)
    else if (PALETTE_CLASS.test(parsed?.base ?? token)) found.push(`color de la paleta de Tailwind ${token}`)
  }
  return found
}

/** Los grupos de tokens que puede usar un componente: los suyos y los de los componentes que usa por dentro. */
function allowedGroups(name) {
  const contract = contractOf(name)?.contract
  return new Set([kebab(name), ...(contract?.composedOf ?? []).map(kebab)])
}

export function run() {
  const result = createResult('raw-values', 'Ningún valor escrito a mano')

  // Componentes: valores escritos a mano y clases que no salen de un token de componente.
  for (const file of componentFiles()) {
    const name = componentName(file)
    const source = parseSource(file)
    const groups = allowedGroups(name)
    for (const { text, line } of stringLiterals(source)) {
      for (const message of rawValueErrors(text)) result.fail(name, file, line, `${message}: usa un token de component.${kebab(name)}.`)
      for (const token of classTokens(text)) {
        const parsed = parseClass(token)
        if (!parsed || parsed.keyword || parsed.arbitrary || PALETTE_CLASS.test(parsed.base)) continue
        if (!parsed.token) {
          result.fail(name, file, line, `la clase ${token} no sale de ningún token: usa la de un token de component.${kebab(name)} (docs/tokens.md).`)
          continue
        }
        const group = parsed.token.startsWith('@utility ')
          ? [...groups].find((item) => parsed.token === `@utility focus-ring-${item}`)
          : /^component\.([a-z0-9-]+)\./.exec(parsed.token)?.[1]
        if (!group) {
          result.fail(name, file, line, `la clase ${token} sale de ${parsed.token.replace('@utility ', 'la utilidad ')}, que no es un token de componente: usa uno de component.${kebab(name)}.`)
        } else if (!groups.has(group)) {
          result.fail(name, file, line, `la clase ${token} sale de un token de component.${group}, que es de otro componente: usa uno de component.${kebab(name)}.`)
        }
      }
    }
  }

  // App.tsx: valores escritos a mano.
  if (exists('src/App.tsx')) {
    const source = parseSource('src/App.tsx')
    for (const { text, line } of stringLiterals(source)) {
      for (const message of rawValueErrors(text)) result.fail(null, 'src/App.tsx', line, `${message}: usa un token de tokens/tokens.json (docs/tokens.md).`)
    }
  }

  // Pantallas: valores escritos a mano, etiquetas con aspecto propio y títulos o párrafos sueltos.
  const dsComponents = new Set(componentFiles().map(componentName))
  for (const file of screenFiles()) {
    if (EXAMPLE_SCREENS.has(file)) continue
    const source = parseSource(file)
    for (const { text, line } of stringLiterals(source)) {
      for (const message of rawValueErrors(text)) result.fail(null, file, line, `${message}: usa un token de tokens/tokens.json (docs/tokens.md).`)
    }
    for (const element of jsxElements(source)) {
      if (Object.hasOwn(TEXT_TAGS, element.tag)) {
        result.fail(null, file, element.line, `<${element.tag}> suelto: en una pantalla, los títulos y los párrafos son componentes de Faro. Usa <${TEXT_TAGS[element.tag]}> (ADR-001, principio 2).`)
      }
      if (!element.className) continue
      const isComponent = dsComponents.has(element.tag)
      for (const text of element.className.texts) {
        for (const token of classTokens(text)) {
          const parsed = parseClass(token)
          const base = parsed?.base ?? token
          if (!LAYOUT.test(base)) {
            result.fail(
              null,
              file,
              element.line,
              isComponent
                ? `<${element.tag} className="…${token}…"> pisa el aspecto del componente: en una pantalla solo van clases de colocación (ADR-001, principio 2). Si hace falta otro aspecto, se pide al design system.`
                : `<${element.tag} className="…${token}…"> da aspecto propio a una etiqueta: en una pantalla solo van clases de colocación, y el aspecto lo ponen los componentes de Faro (ADR-001, principio 2). Si falta uno, se para y se avisa.`,
            )
          } else if (parsed && !parsed.keyword && !parsed.token) {
            result.fail(null, file, element.line, `<${element.tag} className="…${token}…"> usa una medida que no sale de un token: usa una de semantic.space o semantic.size (docs/tokens.md).`)
          }
        }
      }
    }
  }

  return result
}
