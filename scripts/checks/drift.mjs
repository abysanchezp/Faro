// Check drift · regla crítica 5 de AGENTS.md: tokens y Figma, sin diferencias (ADR-003).
//
//   - Tokens: cada token de tokens/tokens.json (salvo los breakpoints) está en figma/variables.json,
//     en su colección (Primitives, Semantic o Component), con el mismo nombre, el mismo tipo y el
//     mismo valor o alias. Cada sombra tiene su estilo de sombra. Y en Figma no hay variables de
//     tokens que ya no existen.
//   - Componentes: cada componente de src/components está en figma/components.json, con su id y su
//     clave de Figma, y las propiedades que guardó components-to-figma (nombre, tipo, valores, valor
//     por defecto y orden) son las que dice docs/figma-map.md para ese componente. El orden se
//     compara por grupos (las propiedades normales y, detrás, las variantes), porque Figma siempre
//     pone las variantes al final.

import { componentFiles, componentName, createResult, exists, loadTokens, readJson, readText } from './lib.mjs'

const COLLECTIONS = { primitive: 'Primitives', semantic: 'Semantic', component: 'Component' }
const FIGMA_TYPES = { color: 'COLOR', dimension: 'FLOAT', fontWeight: 'FLOAT', number: 'FLOAT', duration: 'FLOAT', fontFamily: 'STRING', cubicBezier: 'STRING' }

/** Valor que tiene que tener en Figma un token primitivo, según la skill tokens-to-figma (paso 3). */
function expectedValue(token) {
  const { type, value } = token
  switch (type) {
    case 'color': {
      const alpha = value.alpha ?? 1
      const hex = String(value.hex).toLowerCase()
      return alpha === 1 ? hex : `${hex}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`
    }
    case 'dimension':
      return value.unit === 'rem' ? value.value * 16 : value.value
    case 'duration':
      return value.unit === 's' ? value.value * 1000 : value.value
    case 'fontWeight':
    case 'number':
      return Number(value)
    case 'cubicBezier':
      return `cubic-bezier(${value.join(', ')})`
    default:
      return value
  }
}

/** Figma no tiene la pila de fuentes: vale cualquier familia de la pila (Nunito Variable → Nunito). */
const fontMatches = (stack, figmaValue) => stack.some((family) => family.replace(/ Variable$/, '') === figmaValue)

/** Alias de un token en el formato de Figma: {semantic.color.x} → Semantic/color/x. */
function expectedAlias(value) {
  const match = /^\{(.+)\}$/.exec(String(value))
  if (!match) return null
  const [layer, ...rest] = match[1].split('.')
  return `${COLLECTIONS[layer]}/${rest.join('/')}`
}

function checkTokens(result) {
  if (!exists('figma/variables.json')) {
    result.fail(null, 'figma/variables.json', null, 'no existe: pasa los tokens a Figma con la skill tokens-to-figma.')
    return
  }
  const figma = readJson('figma/variables.json')
  const { all } = loadTokens()
  const variables = new Map()
  for (const [collection, list] of Object.entries(figma.collections ?? {})) {
    for (const variable of list) variables.set(variable.token, { ...variable, collection })
  }
  const effectStyles = new Set((figma.effectStyles ?? []).map((style) => style.token))
  const file = 'figma/variables.json'

  for (const token of all) {
    if (token.path[0] === 'primitive' && token.path[1] === 'breakpoint') continue
    if (token.type === 'shadow') {
      if (!effectStyles.has(token.id)) result.fail(null, file, null, `${token.id} es una sombra y no tiene su estilo de sombra en Figma.`)
      continue
    }
    const variable = variables.get(token.id)
    const collection = COLLECTIONS[token.path[0]]
    const name = token.path.slice(1).join('/')
    if (!variable) {
      result.fail(null, file, null, `${token.id} no está en Figma: falta la variable ${collection}/${name}.`)
      continue
    }
    if (variable.collection !== collection || variable.name !== name) {
      result.fail(null, file, null, `${token.id} está en Figma como ${variable.collection}/${variable.name}, y tiene que ser ${collection}/${name}.`)
    }
    const type = FIGMA_TYPES[token.type]
    if (type && variable.type !== type) result.fail(null, file, null, `${token.id} es de tipo ${variable.type} en Figma, y tiene que ser ${type}.`)
    const alias = expectedAlias(token.value)
    if (alias) {
      if (variable.alias !== alias) result.fail(null, file, null, `${token.id} apunta en Figma a ${variable.alias ?? 'un valor fijo'}, y en los tokens a ${alias}.`)
    } else if (token.type === 'fontFamily') {
      if (!fontMatches(token.value, variable.value)) result.fail(null, file, null, `${token.id} vale «${variable.value}» en Figma, que no es ninguna familia de su pila.`)
    } else {
      const expected = expectedValue(token)
      const same = typeof expected === 'number' ? Math.abs(Number(variable.value) - expected) < 0.001 : String(variable.value).toLowerCase() === String(expected).toLowerCase()
      if (!same) result.fail(null, file, null, `${token.id} vale ${JSON.stringify(variable.value)} en Figma y ${JSON.stringify(expected)} en los tokens.`)
    }
  }

  const known = new Set(all.map((token) => token.id))
  for (const [tokenId, variable] of variables) {
    if (!known.has(tokenId)) result.fail(null, file, null, `la variable ${variable.collection}/${variable.name} está en Figma, pero el token ${tokenId} ya no existe.`)
  }
  for (const tokenId of effectStyles) {
    if (!known.has(tokenId)) result.fail(null, file, null, `el estilo de sombra de ${tokenId} está en Figma, pero el token ya no existe.`)
  }
}

/** Las propiedades de Figma que dice docs/figma-map.md para cada componente, en orden. */
export function figmaMapProperties() {
  const markdown = readText('docs/figma-map.md')
  const sections = new Map()
  for (const section of markdown.split(/\n## /).slice(1)) {
    const name = section.split('\n')[0].trim()
    const table = section.split('### Propiedades')[1]?.split('### Capas')[0]
    if (!table) continue
    const rows = table
      .split('\n')
      .filter((line) => line.startsWith('| `') || line.startsWith('| —'))
      .map((line) => line.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim()))
    const unquote = (cell) => cell.replace(/^`|`$/g, '')
    sections.set(
      name,
      rows
        .filter((cells) => cells[1].startsWith('`'))
        .map((cells) => ({
          name: unquote(cells[1]),
          type: unquote(cells[2]),
          values: cells[3] === '—' ? null : cells[3].split(', ').map(unquote),
          default: cells[4] === '—' ? null : unquote(cells[4]),
        })),
    )
  }
  return sections
}

const list = (values) => (values ? values.join(', ') : 'ninguno')

/** Compara un componente de figma/components.json con docs/figma-map.md. Devuelve los fallos. */
export function componentDrift(name, entry, expected) {
  const problems = []
  if (!entry) return [`no está en Figma: pásalo con la skill components-to-figma.`]
  if (!entry.id || !entry.key) problems.push('le falta su id o su clave de Figma en figma/components.json.')
  if (!expected) return [...problems, 'no está en docs/figma-map.md: ejecuta npm run figma-map.']
  const actual = entry.properties ?? []
  const byName = new Map(actual.map((property) => [property.name, property]))
  for (const property of expected) {
    const found = byName.get(property.name)
    if (!found) {
      problems.push(`falta la propiedad ${property.name} (${property.type}).`)
      continue
    }
    if (found.type !== property.type) problems.push(`la propiedad ${property.name} es ${found.type} en Figma y ${property.type} en docs/figma-map.md.`)
    const values = found.values ?? null
    if (list(values) !== list(property.values)) problems.push(`la propiedad ${property.name} tiene los valores ${list(values)} en Figma y ${list(property.values)} en docs/figma-map.md.`)
    if (property.default !== null && String(found.default) !== property.default) {
      problems.push(`la propiedad ${property.name} vale ${JSON.stringify(found.default)} por defecto en Figma y "${property.default}" en docs/figma-map.md.`)
    }
  }
  const expectedNames = new Set(expected.map((property) => property.name))
  for (const property of actual) {
    if (!expectedNames.has(property.name)) problems.push(`la propiedad ${property.name} está en Figma, pero no en docs/figma-map.md.`)
  }
  // Figma pone siempre las propiedades normales (textos, booleanas e iconos) delante y las
  // variantes detrás, y no deja cambiarlo: ni a mano con la API de plugins ni al crearlas. Por
  // eso el orden se compara por grupos: primero las que no son variantes y después las variantes,
  // cada grupo en el orden de docs/figma-map.md.
  const figmaOrder = [...expected.filter((property) => property.type !== 'VARIANT'), ...expected.filter((property) => property.type === 'VARIANT')]
  const order = (names) => names.filter((name) => expectedNames.has(name) && byName.has(name))
  const actualOrder = order(actual.map((property) => property.name))
  const expectedOrder = order(figmaOrder.map((property) => property.name))
  if (actualOrder.join(',') !== expectedOrder.join(',')) {
    problems.push(`las propiedades van en otro orden: en Figma ${actualOrder.join(', ')}; según docs/figma-map.md (primero las normales y después las variantes) ${expectedOrder.join(', ')}.`)
  }
  return problems
}

function checkComponents(result) {
  const file = 'figma/components.json'
  const components = exists(file) ? readJson(file).components ?? [] : []
  const expected = figmaMapProperties()
  const names = new Set(componentFiles().map(componentName))
  for (const name of names) {
    const entry = components.find((item) => item.name === name)
    for (const problem of componentDrift(name, entry, expected.get(name))) result.fail(name, file, null, `${name}: ${problem}`)
  }
  for (const entry of components) {
    if (!names.has(entry.name)) result.fail(null, file, null, `${entry.name} está en Figma, pero no en src/components.`)
  }
}

export function run() {
  const result = createResult('drift', 'Tokens y Figma, sin diferencias')
  checkTokens(result)
  checkComponents(result)
  return result
}
