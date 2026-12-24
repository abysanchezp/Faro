// Check prop-map · regla crítica 2 de AGENTS.md: solo nombres del mapa de props (ADR-002).
//
// Lee docs/prop-map.md y comprueba, en el código de src/components y en los contratos:
//   - que ningún prop se llama como un nombre prohibido (isOpen, onPress, leftIcon…);
//   - que los valores de variant, size y color son los del mapa, y ninguno de los prohibidos
//     (danger, outline, small, gray…).
// No cuentan type, name y title: son atributos de HTML y el mapa los deja usar con su
// significado de HTML (sección 3), aunque estén prohibidos para otra cosa.

import { codeProps, componentFiles, componentName, contractOf, createResult, readText } from './lib.mjs'

/** Lo que va entre comillas invertidas en un texto: `isOpen` → isOpen. */
const backticked = (text) => [...text.matchAll(/`([^`]+)`/g)].map((match) => match[1].trim())

/** Las filas de las tablas de una sección del mapa (## 1. …), sin la cabecera. */
function tableRows(markdown, heading) {
  const start = markdown.indexOf(heading)
  if (start === -1) return []
  const rest = markdown.slice(start + heading.length)
  const end = rest.search(/\n## /)
  const section = end === -1 ? rest : rest.slice(0, end)
  return section
    .split('\n')
    .filter((line) => line.startsWith('|') && !/^\|\s*-/.test(line))
    .slice(1)
    .map((line) => line.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim()))
}

/** Lee docs/prop-map.md: los nombres correctos, los prohibidos y los valores de cada prop. */
export function loadPropMap() {
  const markdown = readText('docs/prop-map.md')
  const vocabulary = tableRows(markdown, '## 1. Vocabulario')
  const variants = tableRows(markdown, '## 2. Valores de variant')
  const html = tableRows(markdown, '### Atributos de HTML')

  const correct = new Set(vocabulary.flatMap(([name]) => backticked(name)))
  const htmlAttributes = new Set(html.flatMap(([cell]) => backticked(cell)))
  // type, name y title son atributos de HTML: no cuentan como prohibidos.
  const ignored = new Set(['type', 'name', 'title'])

  const forbiddenNames = new Map()
  for (const [name, forbidden] of vocabulary) {
    const right = backticked(name)[0]
    for (const word of backticked(forbidden)) {
      // `icon` con `iconPosition="left"`: solo cuenta el primer nombre de cada trozo.
      const bare = word.split(/[=\s]/)[0]
      if (!/^[a-z][A-Za-z-]*$/.test(bare)) continue
      if (correct.has(bare) || htmlAttributes.has(bare) || ignored.has(bare) || bare.startsWith('aria-')) continue
      forbiddenNames.set(bare, right)
    }
  }

  /** Los valores de un prop, sacados de sus notas: «Valores: `sm`…» y «Prohibidos `small`…». */
  const valuesFromNotes = (prop) => {
    const row = vocabulary.find(([name]) => backticked(name)[0] === prop)
    if (!row) return { allowed: null, forbidden: new Set() }
    const sentences = row[2].split(/(?<=\.)\s+/)
    const allowed = sentences.filter((sentence) => /valores (son|:)|^Valores:/i.test(sentence)).flatMap((sentence) => backticked(sentence.split(/Prohibid/)[0]))
    const forbidden = sentences.filter((sentence) => /Prohibid/.test(sentence)).flatMap((sentence) => backticked(sentence.slice(sentence.search(/Prohibid/))))
    return { allowed: allowed.length ? new Set(allowed) : null, forbidden: new Set(forbidden) }
  }

  const values = {
    variant: {
      allowed: new Set(variants.flatMap(([name]) => backticked(name))),
      forbidden: new Set(variants.flatMap(([, forbidden]) => backticked(forbidden))),
    },
    size: valuesFromNotes('size'),
    color: valuesFromNotes('color'),
  }
  // Un valor correcto de variant (error) puede salir como prohibido en otra fila (warning es otro rol).
  for (const value of values.variant.allowed) values.variant.forbidden.delete(value)
  return { forbiddenNames, values }
}

/** Los valores fijos de un tipo escrito en el contrato: 'sm' | 'md' → sm, md. */
const contractValues = (type) => [...type.matchAll(/'([^']+)'/g)].map((match) => match[1])

export function run() {
  const result = createResult('prop-map', 'Solo nombres del mapa de props')
  const { forbiddenNames, values } = loadPropMap()

  const checkName = (component, file, line, name, where) => {
    if (forbiddenNames.has(name)) {
      result.fail(component, file, line, `${where}: el prop ${name} está prohibido en docs/prop-map.md; se llama ${forbiddenNames.get(name)}.`)
    }
  }
  const checkValues = (component, file, line, prop, list, where) => {
    const rule = values[prop]
    if (!rule) return
    for (const value of list) {
      if (rule.forbidden.has(value)) result.fail(component, file, line, `${where}: ${prop}="${value}" está prohibido en docs/prop-map.md.`)
      else if (rule.allowed && !rule.allowed.has(value)) {
        result.fail(component, file, line, `${where}: ${prop}="${value}" no está en docs/prop-map.md (valores: ${[...rule.allowed].join(', ')}).`)
      }
    }
  }

  for (const file of componentFiles()) {
    const name = componentName(file)
    const props = codeProps(name)
    if (props) {
      for (const prop of props.values()) {
        if (!prop.own) continue
        checkName(name, file, prop.line, prop.name, `${name}Props`)
        checkValues(name, file, prop.line, prop.name, prop.values, `${name}Props`)
      }
    }
    const entry = contractOf(name)
    if (!entry?.contract?.props) continue
    for (const prop of entry.contract.props) {
      checkName(name, entry.file, null, prop.name, `contrato de ${name}`)
      checkValues(name, entry.file, null, prop.name, contractValues(prop.type), `contrato de ${name}`)
    }
  }
  return result
}
