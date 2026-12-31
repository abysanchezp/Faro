// Ayudas que comparten los checks de scripts/checks/: rutas, lectura de tokens y contratos,
// las clases que crea cada token y la lectura del código con el compilador de TypeScript.

import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

export const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
export const rel = (file) => relative(root, file).replaceAll('\\', '/')
export const readText = (file) => readFileSync(join(root, file), 'utf8')
export const readJson = (file) => JSON.parse(readText(file))
export const exists = (file) => existsSync(join(root, file))

// ---------------------------------------------------------------------------
// Resultado de un check
// ---------------------------------------------------------------------------

/**
 * Crea el resultado de un check. Cada fallo dice qué componente toca (o null si es
 * del repositorio entero), el archivo y la línea, y qué falta, en español.
 */
export function createResult(id, title) {
  const errors = []
  return {
    id,
    title,
    errors,
    /** Apunta un fallo. */
    fail(component, file, line, message) {
      errors.push({ component: component ?? null, file: file ?? null, line: line ?? null, message })
    },
    /** Los fallos de un componente. */
    errorsOf(component) {
      return errors.filter((error) => error.component === component)
    },
    get passed() {
      return errors.length === 0
    },
  }
}

/** Una línea de fallo para la terminal: archivo:línea · mensaje. */
export function formatError(error) {
  const where = error.file ? `${error.file}${error.line ? `:${error.line}` : ''}` : error.component ?? 'repositorio'
  return `${where} · ${error.message}`
}

// ---------------------------------------------------------------------------
// Tokens
// ---------------------------------------------------------------------------

/** Recorre un grupo de tokens y devuelve cada token con su ruta y su $type (heredado del grupo). */
export function collectTokens(group, path = [], inheritedType) {
  const type = group.$type ?? inheritedType
  return Object.entries(group).flatMap(([name, value]) => {
    if (name.startsWith('$') || typeof value !== 'object' || value === null) return []
    const next = [...path, name]
    if ('$value' in value) return [{ path: next, id: next.join('.'), type: value.$type ?? type, value: value.$value, token: value }]
    return collectTokens(value, next, type)
  })
}

let tokenCache
export function loadTokens() {
  if (tokenCache) return tokenCache
  const json = readJson('tokens/tokens.json')
  const all = collectTokens(json)
  tokenCache = { json, all, byId: new Map(all.map((token) => [token.id, token])) }
  return tokenCache
}

/** Los componentes que tienen tokens propios (component.<nombre>): button, field-message… */
export function componentTokenGroups() {
  return Object.keys(loadTokens().json.component ?? {}).filter((key) => !key.startsWith('$'))
}

/** PascalCase → kebab-case: FieldMessage → field-message. */
export const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

// ---------------------------------------------------------------------------
// Clases de Tailwind que crean los tokens (src/styles/theme.css)
// ---------------------------------------------------------------------------

let themeCache
/**
 * Lee src/styles/theme.css, que genera npm run tokens. Devuelve, por cada espacio de nombres
 * de Tailwind (color, spacing, radius…), los nombres que existen, cada uno con el token del
 * que sale; y las utilidades propias (@utility focus-ring-button…).
 */
export function loadTheme() {
  if (themeCache) return themeCache
  const css = readText('src/styles/theme.css')
  const { all } = loadTokens()
  const tokenByCssVar = new Map(all.map((token) => [`--${token.path.join('-')}`, token.id]))
  const namespaces = new Map()
  for (const match of css.matchAll(/^\s*--([a-z-]+?)-([a-z0-9-]+):\s*(.+);$/gm)) {
    const [, rawNamespace, rawName, value] = match
    // --text-badge--line-height es parte del estilo de texto badge.
    const name = rawName.replace(/--.*$/, '')
    const namespace = rawNamespace
    if (!namespaces.has(namespace)) namespaces.set(namespace, new Map())
    if (rawName.includes('--') && namespaces.get(namespace).has(name)) continue
    const ref = /var\((--[a-z0-9-]+)\)/.exec(value)
    namespaces.get(namespace).set(name, ref ? tokenByCssVar.get(ref[1]) ?? null : null)
  }
  // Algunos espacios de nombres tienen guiones (border-width, icon-stroke-width, transition-duration).
  const fixed = new Map()
  for (const [namespace, names] of namespaces) {
    for (const [name, token] of names) {
      const full = `${namespace}-${name}`
      for (const known of ['border-width', 'icon-stroke-width', 'transition-duration', 'default-font', 'animate']) {
        if (full.startsWith(`${known}-`)) {
          if (!fixed.has(known)) fixed.set(known, new Map())
          fixed.get(known).set(full.slice(known.length + 1), token)
        }
      }
      if (!fixed.has(namespace)) fixed.set(namespace, new Map())
      fixed.get(namespace).set(name, token)
    }
  }
  const utilities = new Set([...css.matchAll(/^@utility ([a-z0-9-]+)(?:-\*)? \{/gm)].map((match) => match[1]))
  themeCache = { namespaces: fixed, utilities }
  return themeCache
}

/** Quita las variantes (hover:, md:, group-disabled:…) y el ! de una clase: deja la utilidad. */
export function baseClass(className) {
  let depth = 0
  let cut = 0
  for (let index = 0; index < className.length; index++) {
    const char = className[index]
    if (char === '[' || char === '(') depth++
    else if (char === ']' || char === ')') depth--
    else if (char === ':' && depth === 0) cut = index + 1
  }
  return className.slice(cut).replace(/^!/, '').replace(/!$/, '').replace(/^-/, '')
}

/** Utilidades que llevan un valor y en qué espacios de nombres del tema se busca ese valor. */
export const VALUE_UTILITIES = [
  ['border-width', ['border-width']],
  ['outline-width', ['border-width']],
  ['stroke-width', ['icon-stroke-width']],
  ['focus-ring', ['@utility']],
  ['animate', ['animate']],
  ['duration', ['transition-duration']],
  ['ease', ['ease']],
  ['rounded-tl', ['radius']],
  ['rounded-tr', ['radius']],
  ['rounded-bl', ['radius']],
  ['rounded-br', ['radius']],
  ['rounded-t', ['radius']],
  ['rounded-b', ['radius']],
  ['rounded-l', ['radius']],
  ['rounded-r', ['radius']],
  ['rounded-s', ['radius']],
  ['rounded-e', ['radius']],
  ['rounded', ['radius']],
  ['shadow', ['shadow', 'color']],
  ['bg', ['color']],
  ['text', ['color', 'text']],
  ['border-x', ['color']],
  ['border-y', ['color']],
  ['border-t', ['color']],
  ['border-b', ['color']],
  ['border-l', ['color']],
  ['border-r', ['color']],
  ['border', ['color']],
  ['outline', ['color']],
  ['ring', ['color']],
  ['fill', ['color']],
  ['stroke', ['color']],
  ['divide', ['color']],
  ['accent', ['color']],
  ['caret', ['color']],
  ['placeholder', ['color']],
  ['decoration', ['color']],
  ['font', ['font-weight', 'font']],
  ['leading', ['leading']],
  ['tracking', ['tracking']],
  ['opacity', ['opacity']],
  ['z', ['z-index']],
  ['gap-x', ['spacing']],
  ['gap-y', ['spacing']],
  ['gap', ['spacing']],
  ['space-x', ['spacing']],
  ['space-y', ['spacing']],
  ['min-w', ['spacing', 'container']],
  ['min-h', ['spacing']],
  ['max-w', ['spacing', 'container']],
  ['max-h', ['spacing']],
  ['size', ['spacing']],
  ['inset-x', ['spacing']],
  ['inset-y', ['spacing']],
  ['inset', ['spacing']],
  ['top', ['spacing']],
  ['right', ['spacing']],
  ['bottom', ['spacing']],
  ['left', ['spacing']],
  ['start', ['spacing']],
  ['end', ['spacing']],
  ['translate-x', ['spacing']],
  ['translate-y', ['spacing']],
  ['px', ['spacing']],
  ['py', ['spacing']],
  ['pt', ['spacing']],
  ['pr', ['spacing']],
  ['pb', ['spacing']],
  ['pl', ['spacing']],
  ['ps', ['spacing']],
  ['pe', ['spacing']],
  ['p', ['spacing']],
  ['mx', ['spacing']],
  ['my', ['spacing']],
  ['mt', ['spacing']],
  ['mr', ['spacing']],
  ['mb', ['spacing']],
  ['ml', ['spacing']],
  ['ms', ['spacing']],
  ['me', ['spacing']],
  ['m', ['spacing']],
  ['w', ['spacing', 'container']],
  ['h', ['spacing']],
]

/**
 * Valores con nombre de Tailwind que no son una medida ni un color, así que no necesitan
 * token: w-full, m-auto, border-none, bg-transparent, text-center…
 */
export const KEYWORD_VALUES = new Set([
  'full', 'auto', 'fit', 'min', 'max', 'screen', 'dvh', 'svh', 'lvh', 'lh', '0', 'px', 'none',
  'current', 'transparent', 'inherit', 'solid', 'dashed', 'dotted', 'double', 'hidden',
  'left', 'center', 'right', 'justify', 'start', 'end', 'wrap', 'nowrap', 'balance', 'pretty',
  'ellipsis', 'clip', 'x', 'y', 'both', 'spin', 'pulse', 'colors', 'all', 'opacity', 'transform',
])

/**
 * Lee una clase: si es una utilidad con valor (bg-…, p-…, rounded-…), devuelve la utilidad,
 * el valor y el token del que sale (o null si no sale de ninguno). Si no lleva valor
 * (flex, items-center, group…), devuelve null.
 */
export function parseClass(className) {
  const base = baseClass(className)
  if (base.includes('[') || base.includes('(')) return { base, utility: null, value: base, arbitrary: true, token: null, keyword: false }
  const { namespaces, utilities } = loadTheme()
  for (const [utility, spaces] of VALUE_UTILITIES) {
    if (base !== utility && !base.startsWith(`${utility}-`)) continue
    const value = base === utility ? '' : base.slice(utility.length + 1)
    // border-solid, outline-none, text-left… son palabras clave, no valores.
    if (value === '' || KEYWORD_VALUES.has(value) || /^\d+\/\d+$/.test(value)) {
      return { base, utility, value, arbitrary: false, token: null, keyword: true }
    }
    for (const space of spaces) {
      if (space === '@utility') {
        if (utilities.has(base)) return { base, utility, value, arbitrary: false, token: `@utility ${base}`, keyword: false }
        continue
      }
      const names = namespaces.get(space)
      if (names?.has(value)) return { base, utility, value, arbitrary: false, token: names.get(value) ?? `--${space}-${value}`, keyword: false }
    }
    return { base, utility, value, arbitrary: false, token: null, keyword: false }
  }
  return null
}

const PALETTE = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
/** Color de la paleta de Tailwind (bg-gray-500, text-white…). */
export const PALETTE_CLASS = new RegExp(`^(?:[a-z-]+-)?(?:${PALETTE})-(?:50|[1-9]00|950)(?:/\\d+)?$|^(?:bg|text|border|outline|ring|fill|stroke|divide|shadow|from|via|to|decoration|accent|caret|placeholder)-(?:white|black)(?:/\\d+)?$`)

// ---------------------------------------------------------------------------
// Código: componentes, pantallas y contratos
// ---------------------------------------------------------------------------

export const listFiles = (dir, filter) =>
  exists(dir)
    ? readdirSync(join(root, dir))
        .filter(filter)
        .sort()
        .map((file) => `${dir}/${file}`)
    : []

/** src/components/Button.tsx… (sin historias ni pruebas). */
export const componentFiles = () => listFiles('src/components', (file) => /^[A-Z][A-Za-z0-9]*\.tsx$/.test(file))
/** src/screens/appointments.tsx… (sin historias). */
export const screenFiles = () => listFiles('src/screens', (file) => /\.tsx$/.test(file) && !/\.(stories|test)\.tsx$/.test(file))
export const componentName = (file) => file.split('/').pop().replace(/\.tsx$/, '')

/** La única pantalla que no se comprueba: se guarda como ejemplo de lo que no se hace (ADR-001). */
export const EXAMPLE_SCREENS = new Set(['src/screens/antes.tsx'])

let contractCache
/** Los contratos de contracts/, con el archivo del que salen. */
export function loadContracts() {
  if (contractCache) return contractCache
  contractCache = listFiles('contracts', (file) => file.endsWith('.json') && file !== 'contract.schema.json').map((file) => {
    try {
      return { file, contract: JSON.parse(readText(file)) }
    } catch (error) {
      return { file, contract: null, error: error.message }
    }
  })
  return contractCache
}

/** El contrato de un componente, buscándolo por su campo name o por el nombre del archivo. */
export function contractOf(name) {
  return (
    loadContracts().find(({ contract }) => contract?.name === name) ??
    loadContracts().find(({ file }) => file === `contracts/${name.toLowerCase()}.json`)
  )
}

const sourceCache = new Map()
/** Árbol de sintaxis de un archivo .ts o .tsx. */
export function parseSource(file) {
  if (!sourceCache.has(file)) {
    const kind = file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    sourceCache.set(file, ts.createSourceFile(file, readText(file), ts.ScriptTarget.Latest, true, kind))
  }
  return sourceCache.get(file)
}

export const lineOf = (sourceFile, node) => sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1

/** Recorre todos los nodos de un árbol. */
export function walk(node, visit) {
  visit(node)
  ts.forEachChild(node, (child) => walk(child, visit))
}

/** Los textos literales del código (no los comentarios): '…', `…` y los textos de JSX. */
export function stringLiterals(sourceFile) {
  const found = []
  walk(sourceFile, (node) => {
    if (
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddle(node) ||
      ts.isTemplateTail(node)
    ) {
      // Las rutas de los import no son clases ni valores.
      if (node.parent && (ts.isImportDeclaration(node.parent) || ts.isExportDeclaration(node.parent))) return
      found.push({ node, text: node.text, line: lineOf(sourceFile, node) })
    } else if (ts.isJsxText(node) && node.text.trim()) {
      found.push({ node, text: node.text, line: lineOf(sourceFile, node), jsxText: true })
    }
  })
  return found
}

const CLASS_TOKEN = /^[!-]?[a-z0-9@*][a-z0-9:@[\]/.\-_()%#,=&>*'"!]*$/
/**
 * Las clases de un texto: solo si todo el texto tiene forma de lista de clases
 * (palabras en minúscula sin espacios raros). Así se saltan los textos en español.
 */
export function classTokens(text) {
  const tokens = text.split(/\s+/).filter(Boolean)
  if (!tokens.length || !tokens.every((token) => CLASS_TOKEN.test(token))) return []
  return tokens
}

/** Los elementos JSX de un archivo: su nombre, su className (si es un texto) y su línea. */
export function jsxElements(sourceFile) {
  const elements = []
  walk(sourceFile, (node) => {
    if (!ts.isJsxOpeningElement(node) && !ts.isJsxSelfClosingElement(node)) return
    const tag = node.tagName.getText(sourceFile)
    let className = null
    for (const attribute of node.attributes.properties) {
      if (!ts.isJsxAttribute(attribute) || attribute.name.getText(sourceFile) !== 'className') continue
      className = { node: attribute, texts: [] }
      walk(attribute, (inner) => {
        if (ts.isStringLiteral(inner) || ts.isNoSubstitutionTemplateLiteral(inner) || ts.isTemplateHead(inner) || ts.isTemplateMiddle(inner) || ts.isTemplateTail(inner)) {
          className.texts.push(inner.text)
        }
      })
    }
    elements.push({ tag, node, className, line: lineOf(sourceFile, node) })
  })
  return elements
}

// ---------------------------------------------------------------------------
// Props del código, con el comprobador de tipos de TypeScript
// ---------------------------------------------------------------------------

let programCache
function program() {
  if (programCache) return programCache
  const config = ts.getParsedCommandLineOfConfigFile(join(root, 'tsconfig.app.json'), {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} })
  const files = componentFiles().map((file) => join(root, file))
  programCache = ts.createProgram(files, { ...config.options, noEmit: true })
  return programCache
}

/** Las partes de un tipo unión o intersección, aplanadas. */
function flattenType(type) {
  if (type.isUnion() || type.isIntersection()) return type.types.flatMap(flattenType)
  return [type]
}

/**
 * Las props de <Nombre>Props, mirando todas las ramas de sus uniones (ButtonProps =
 * comunes & (con texto | solo icono)). Para cada prop: si es propia (declarada en
 * src/components) o heredada de HTML, si solo existe como never (prohibida) y su tipo.
 */
export function codeProps(name) {
  const file = join(root, `src/components/${name}.tsx`)
  const source = program().getSourceFile(file)
  if (!source) return null
  const checker = program().getTypeChecker()
  const symbol = checker.getSymbolAtLocation(source)
  const exported = symbol ? checker.getExportsOfModule(symbol).find((item) => item.name === `${name}Props`) : null
  if (!exported) return null
  const type = checker.getDeclaredTypeOfSymbol(exported)
  const props = new Map()
  for (const part of flattenType(type)) {
    for (const property of checker.getPropertiesOfType(part)) {
      const declarations = property.getDeclarations() ?? []
      const own = declarations.some((declaration) => rel(declaration.getSourceFile().fileName).startsWith('src/components/'))
      const propertyType = checker.getTypeOfSymbol(property)
      const never = flattenType(propertyType).every((item) => item.flags & ts.TypeFlags.Never || item.flags & ts.TypeFlags.Undefined)
      const typeText = checker.typeToString(checker.getNonNullableType(propertyType), undefined, ts.TypeFormatFlags.NoTypeReduction | ts.TypeFormatFlags.InTypeAlias)
      // Los valores fijos del tipo ('primary' | 'secondary' → primary, secondary).
      const literals = flattenType(propertyType).filter((item) => item.isStringLiteral() || item.isNumberLiteral()).map((item) => String(item.value))
      const line = declarations[0] ? lineOf(declarations[0].getSourceFile(), declarations[0]) : null
      const current = props.get(property.name)
      if (!current) props.set(property.name, { name: property.name, own, never, line, types: new Set(never ? [] : [typeText]), values: new Set(literals) })
      else {
        current.own ||= own
        current.never &&= never
        if (!never) current.types.add(typeText)
        for (const literal of literals) current.values.add(literal)
      }
    }
  }
  return props
}

/**
 * Los valores por defecto de la función del componente: function Button({ variant = 'primary' }).
 * Devuelve un mapa prop → texto del valor ('primary', false, 2…).
 */
export function codeDefaults(name) {
  const file = `src/components/${name}.tsx`
  const source = parseSource(file)
  const defaults = new Map()
  walk(source, (node) => {
    const isComponent =
      (ts.isFunctionDeclaration(node) && node.name?.text === name) ||
      (ts.isVariableDeclaration(node) && node.name.getText(source) === name && node.initializer && (ts.isArrowFunction(node.initializer) || ts.isFunctionExpression(node.initializer)))
    if (!isComponent) return
    const fn = ts.isFunctionDeclaration(node) ? node : node.initializer
    const param = fn.parameters[0]
    if (!param || !ts.isObjectBindingPattern(param.name)) return
    for (const element of param.name.elements) {
      if (element.dotDotDotToken) continue
      const prop = (element.propertyName ?? element.name).getText(source).replace(/^['"]|['"]$/g, '')
      if (!element.initializer) continue
      const init = element.initializer
      let value = init.getText(source)
      if (ts.isStringLiteral(init)) value = init.text
      else if (init.kind === ts.SyntaxKind.TrueKeyword) value = true
      else if (init.kind === ts.SyntaxKind.FalseKeyword) value = false
      else if (ts.isNumericLiteral(init)) value = Number(init.text)
      defaults.set(prop, value)
    }
  })
  return defaults
}

// ---------------------------------------------------------------------------
// Git
// ---------------------------------------------------------------------------

/**
 * Fecha del último cambio de un archivo: la del último commit que lo toca o, si tiene
 * cambios sin guardar en un commit, ahora. null si git no la sabe.
 */
export function lastChange(file) {
  try {
    const dirty = execFileSync('git', ['status', '--porcelain', '--', file], { cwd: root, encoding: 'utf8' }).trim()
    if (dirty) return new Date()
    const date = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { cwd: root, encoding: 'utf8' }).trim()
    return date ? new Date(date) : null
  } catch {
    return null
  }
}

/** El commit más reciente que añadió un texto a un archivo (git log -S), o null. */
export function commitThatAdded(file, text) {
  try {
    return execFileSync('git', ['log', '-1', `-S${text}`, '--format=%H', '--', file], { cwd: root, encoding: 'utf8' }).trim() || null
  } catch {
    return null
  }
}

/** true si el archivo ha cambiado después de un commit: en commits posteriores o sin guardar. */
export function changedSince(commit, file) {
  try {
    if (execFileSync('git', ['status', '--porcelain', '--', file], { cwd: root, encoding: 'utf8' }).trim()) return true
    return Boolean(execFileSync('git', ['rev-list', `${commit}..HEAD`, '--', file], { cwd: root, encoding: 'utf8' }).trim())
  } catch {
    return false
  }
}

export function currentCommit() {
  try {
    return execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim()
  } catch {
    return null
  }
}
