// Genera docs/figma-map.md a partir de contracts/*.json, figma/reglas.json y la historia
// principal de cada componente (sus args dan el valor por defecto de las variantes):
// por cada componente, qué propiedad de Figma le toca a cada prop del código,
// qué regla lo decide y por qué, y los nombres de las capas (anatomy).
//
// Uso:
//   npm run figma-map            escribe docs/figma-map.md.
//   npm run figma-map -- --check solo comprueba que está al día, sin escribirlo.

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const checkOnly = process.argv.includes('--check')
const target = join(root, 'docs/figma-map.md')

const rules = JSON.parse(readFileSync(join(root, 'figma/reglas.json'), 'utf8'))
const contracts = readdirSync(join(root, 'contracts'))
  .filter((file) => file.endsWith('.json') && file !== 'contract.schema.json')
  .sort()
  .map((file) => JSON.parse(readFileSync(join(root, 'contracts', file), 'utf8')))

const EXCEPTION_RULE = 'figma/reglas.json'
const errors = []

// ---------------------------------------------------------------------------
// Reglas
// ---------------------------------------------------------------------------

/** true si la prop cumple todas las condiciones de una alternativa de match. */
function matchesCondition(prop, contract, condition) {
  if (condition.names && !condition.names.includes(prop.name)) return false
  if (condition.namePattern && !new RegExp(condition.namePattern).test(prop.name)) return false
  if (condition.type && !condition.type.includes(prop.type)) return false
  if (condition.typePattern && !new RegExp(condition.typePattern).test(prop.type)) return false
  if ('required' in condition && condition.required !== prop.required) return false
  if (condition.anatomyPart && !contract.anatomy.some((part) => part.part === condition.anatomyPart)) return false
  if (condition.unlessProp && contract.props.some((other) => other.name === condition.unlessProp)) return false
  return true
}

/** Los valores de un tipo con valores fijos: 'sm' | 'md' → ['sm', 'md']; 2 | 3 → ['2', '3']. */
function literalValues(type) {
  return type.split('|').map((value) => value.trim().replace(/^'(.*)'$/, '$1'))
}

/**
 * Las args de la historia principal de un componente (PorDefecto), sumadas a las de su meta:
 * { color: 'success', … }. Solo las que son un texto, un número o true/false.
 */
function mainStoryArgs(name) {
  const file = join(root, `src/components/${name}.stories.tsx`)
  if (!existsSync(file)) return {}
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const argsOf = (object) => {
    const found = {}
    if (!object) return found
    if (ts.isSatisfiesExpression(object) || ts.isAsExpression(object)) object = object.expression
    if (!ts.isObjectLiteralExpression(object)) return found
    const args = object.properties.find((prop) => ts.isPropertyAssignment(prop) && prop.name.getText(source) === 'args')
    if (!args || !ts.isObjectLiteralExpression(args.initializer)) return found
    for (const prop of args.initializer.properties) {
      if (!ts.isPropertyAssignment(prop)) continue
      const key = prop.name.getText(source).replace(/^['"]|['"]$/g, '')
      const value = prop.initializer
      if (ts.isStringLiteral(value) || ts.isNumericLiteral(value)) found[key] = value.text
      else if (value.kind === ts.SyntaxKind.TrueKeyword) found[key] = 'true'
      else if (value.kind === ts.SyntaxKind.FalseKeyword) found[key] = 'false'
    }
    return found
  }
  const declarations = source.statements.filter(ts.isVariableStatement).flatMap((statement) => statement.declarationList.declarations)
  const initializer = (variable) => declarations.find((declaration) => declaration.name.getText(source) === variable)?.initializer
  return { ...argsOf(initializer('meta')), ...argsOf(initializer('PorDefecto')) }
}

/**
 * Valor por defecto de una variante de Figma, como lo pone la skill components-to-figma: el de
 * las args de la historia principal (PorDefecto) y, si no lo dice, el del contrato ('md' → md,
 * 3 → 3), o false si es una booleana sin valor por defecto. Solo se fija en las variantes: el de
 * los textos, los iconos y las booleanas que enseñan una parte lo elige diseño.
 */
function variantDefault(property, prop, storyArgs) {
  if (property.type !== 'VARIANT') return null
  if (prop.name in storyArgs) return storyArgs[prop.name]
  if (prop.default === null) return prop.type === 'boolean' ? 'false' : null
  return String(prop.default).replace(/^'(.*)'$/, '$1')
}

/** Las propiedades de Figma que salen de una regla para una prop. */
function figmaProperties(rule, prop, storyArgs) {
  return rule.figma
    .filter((property) => !(property.onlyIfOptional && prop.required))
    .map((property) => ({
      name: property.name.replace('{prop}', prop.name),
      type: property.type,
      values: property.values === '{values}' ? literalValues(prop.type) : (property.values ?? null),
      default: variantDefault(property, prop, storyArgs),
    }))
}

/** La excepción del contrato para una prop, si la hay. */
function exceptionFor(contract, prop) {
  return (contract.exceptions ?? []).find((exception) => exception.rule === EXCEPTION_RULE && exception.prop === prop.name)
}

function mapProp(contract, prop, storyArgs) {
  const exception = exceptionFor(contract, prop)
  if (exception) {
    for (const property of exception.figma ?? []) {
      if (!rules.figmaTypes.includes(property.type)) {
        errors.push(`${contract.name}.${prop.name}: la excepción usa el tipo ${property.type}, que no es de Figma (${rules.figmaTypes.join(', ')}).`)
      }
    }
    return {
      prop,
      rule: 'exception',
      why: exception.reason,
      properties: (exception.figma ?? []).map((property) => ({ values: null, ...property, default: variantDefault(property, prop, storyArgs) })),
    }
  }
  let rule, condition
  for (const candidate of rules.rules) {
    condition = candidate.match.find((option) => matchesCondition(prop, contract, option))
    if (condition) {
      rule = candidate
      break
    }
  }
  if (!rule) {
    errors.push(
      `${contract.name}.${prop.name} (${prop.type}) no encaja en ninguna regla de figma/reglas.json. ` +
        `Añade una excepción a contracts/${contract.name.toLowerCase()}.json (rule «${EXCEPTION_RULE}», prop y figma), que aprueba una persona.`,
    )
    return { prop, rule: '—', why: 'Sin regla.', properties: [] }
  }
  return { prop, rule: rule.id, why: condition.why ?? rule.why, properties: figmaProperties(rule, prop, storyArgs) }
}

/** La propiedad state, con los estados del navegador que tiene el componente. */
function stateRow(contract) {
  const state = rules.figmaOnly.find((rule) => rule.id === 'state')
  const present = new Set(contract.states.intrinsic.map((intrinsic) => state.stateNames[intrinsic.name]))
  for (const intrinsic of contract.states.intrinsic) {
    if (!state.stateNames[intrinsic.name]) {
      errors.push(`${contract.name}: el estado ${intrinsic.name} de states.intrinsic no tiene valor en la propiedad state de figma/reglas.json.`)
    }
  }
  if (present.size === 0) return null
  const values = state.figma.values.filter((value) => value === 'default' || present.has(value))
  return { prop: null, rule: state.id, why: state.why, properties: [{ name: state.figma.name, type: state.figma.type, values, default: 'default' }] }
}

// ---------------------------------------------------------------------------
// Markdown
// ---------------------------------------------------------------------------

const code = (text) => `\`${text}\``
/** icon-start → iconStart: las capas van en camelCase, como las props. */
const camelCase = (text) => text.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase())
const cell = (text) => String(text).replaceAll('|', '\\|').replaceAll('\n', ' ')

function componentSection(contract) {
  const storyArgs = mainStoryArgs(contract.name)
  const rows = contract.props.map((prop) => mapProp(contract, prop, storyArgs))
  const state = stateRow(contract)
  if (state) rows.push(state)

  const names = rows.flatMap((row) => row.properties.map((property) => property.name))
  for (const name of new Set(names)) {
    if (names.filter((other) => other === name).length > 1) errors.push(`${contract.name}: la propiedad de Figma ${name} sale dos veces.`)
  }

  const lines = [
    `## ${contract.name}`,
    '',
    `Contrato: [contracts/${contract.name.toLowerCase()}.json](../contracts/${contract.name.toLowerCase()}.json)`,
    '',
    '### Propiedades',
    '',
    '| Prop del código | Propiedad de Figma | Tipo | Valores | Por defecto | Regla | Por qué |',
    '|---|---|---|---|---|---|---|',
  ]
  for (const row of rows) {
    const prop = row.prop ? code(row.prop.name) : '— (solo en Figma)'
    const properties = row.properties.length ? row.properties : [null]
    for (const property of properties) {
      const cells = [
        prop,
        property ? code(property.name) : '— (no pasa a Figma)',
        property ? code(property.type) : '—',
        property?.values ? property.values.map(code).join(', ') : '—',
        property?.default ? code(property.default) : '—',
        code(row.rule),
        cell(row.why),
      ]
      lines.push(`| ${cells.join(' | ')} |`)
    }
  }

  lines.push('', '### Capas', '', '| Capa | Opcional | Qué es |', '|---|---|---|')
  for (const part of contract.anatomy) {
    lines.push(`| ${code(camelCase(part.part))} | ${part.optional ? 'Sí' : 'No'} | ${cell(part.description)} |`)
  }
  lines.push('')
  return lines.join('\n')
}

function ruleSummary() {
  const lines = ['## Reglas', '', 'Se prueban en este orden y gana la primera que encaja.', '', '| Regla | Cuándo | Propiedades de Figma |', '|---|---|---|']
  for (const rule of rules.rules) {
    const properties = rule.figma.length
      ? rule.figma
          .map((property) => {
            const values = Array.isArray(property.values) ? ` (${property.values.map(code).join(', ')})` : property.values ? ' (los mismos valores)' : ''
            const optional = property.onlyIfOptional ? ', si es opcional' : ''
            return `${code(property.name)}: ${code(property.type)}${values}${optional}`
          })
          .join('; ')
      : 'Ninguna: no pasa a Figma.'
    lines.push(`| ${code(rule.id)} | ${cell(rule.description)} | ${properties} |`)
  }
  for (const rule of rules.figmaOnly) {
    lines.push(`| ${code(rule.id)} | ${cell(rule.description)} | ${code(rule.figma.name)}: ${code(rule.figma.type)} (${rule.figma.values.map(code).join(', ')}) |`)
  }
  lines.push(
    `| ${code('exception')} | Lo que no encaja en ninguna regla: una excepción del contrato, con rule «${EXCEPTION_RULE}», que aprueba una persona. | Las que diga la excepción. |`,
    '',
  )
  return lines.join('\n')
}

const content = [
  '# Props del código y propiedades de Figma',
  '',
  '> Archivo generado por scripts/figma-map.mjs a partir de contracts/ y figma/reglas.json. No lo edites a mano: cambia el contrato o las reglas y ejecuta npm run figma-map.',
  '',
  'Qué propiedad de Figma le toca a cada prop del código y cómo se llaman las capas de cada componente. Todo lo que acaba en Figma (las propiedades, sus tipos, sus valores y las capas) va en inglés, igual que en el código.',
  '',
  '- **Las propiedades van en el mismo orden que las props del contrato.** `state`, que solo existe en Figma, va al final. En Figma, las variantes van siempre detrás de las demás propiedades (Figma no deja mezclarlas): cada grupo sigue el orden de esta tabla.',
  '- **El valor por defecto solo se fija en las variantes,** como lo pone la skill `components-to-figma`: el de las `args` de la historia principal (`PorDefecto`) y, si no lo dice, el `default` del contrato (`false` en una booleana sin valor por defecto). El de los textos, los iconos y las booleanas que enseñan una parte lo elige diseño.',
  '- **Un nombre con un punto al final** (`hint.`, `iconStart.`) es la booleana que enseña u oculta la propiedad que se llama igual sin el punto. Figma no deja que dos propiedades se llamen igual.',
  '- **Las capas son las partes de `anatomy` del contrato**, en camelCase, como las props: `icon-start` es `iconStart`. La parte `root` es el propio componente.',
  '',
  ruleSummary(),
  ...contracts.map(componentSection),
].join('\n')

if (errors.length) {
  console.error('No se puede generar docs/figma-map.md:\n' + errors.map((error) => `  - ${error}`).join('\n'))
  process.exit(1)
}

if (checkOnly) {
  const current = existsSync(target) ? readFileSync(target, 'utf8') : ''
  if (current !== content) {
    console.error('docs/figma-map.md no está al día. Ejecuta npm run figma-map.')
    process.exit(1)
  }
  console.log(`docs/figma-map.md está al día (${contracts.length} componentes).`)
} else {
  writeFileSync(target, content)
  console.log(`Escrito docs/figma-map.md (${contracts.length} componentes).`)
}
