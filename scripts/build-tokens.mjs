// Genera, a partir de tokens/tokens.json:
//   - src/styles/tokens.css: una variable CSS por token.
//   - src/styles/theme.css: un bloque @theme de Tailwind que convierte los
//     tokens semánticos y de componente en clases.
//   - docs/tokens.md: la tabla token → clase de Tailwind.
//
// Uso:
//   npm run tokens            escribe los tres archivos.
//   npm run tokens -- --check solo comprueba que están al día, sin escribirlos.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const checkOnly = process.argv.includes('--check')

const tokens = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'))

const HEADER = (what) =>
  `Archivo generado por scripts/build-tokens.mjs a partir de tokens/tokens.json.\n` +
  `No lo edites a mano: cambia tokens/tokens.json y ejecuta npm run tokens.\n${what}`

// ---------------------------------------------------------------------------
// Lectura de tokens
// ---------------------------------------------------------------------------

/** Recorre un grupo y devuelve sus tokens con su ruta y su $type (heredado del grupo). */
function collect(group, path = [], inheritedType) {
  const type = group.$type ?? inheritedType
  return Object.entries(group).flatMap(([name, value]) => {
    if (name.startsWith('$') || typeof value !== 'object' || value === null) return []
    const next = [...path, name]
    if ('$value' in value) return [{ path: next, type: value.$type ?? type, value: value.$value }]
    return collect(value, next, type)
  })
}

const all = collect(tokens)
const byPath = new Map(all.map((token) => [token.path.join('.'), token]))
const errors = []

/** Nombre de la variable CSS de un token: --semantic-color-background-brand-default. */
const cssVar = (path) => `--${path.join('-')}`

/** Convierte un alias {a.b.c} en var(--a-b-c) y comprueba que apunta al nivel correcto. */
function alias(value, from) {
  const match = /^\{(.+)\}$/.exec(value)
  if (!match) return null
  const target = match[1]
  if (!byPath.has(target)) errors.push(`${from}: el alias ${value} no apunta a ningún token.`)
  const layer = from.split('.')[0]
  const expected = { semantic: 'primitive', component: 'semantic' }[layer]
  if (!expected || !target.startsWith(`${expected}.`)) {
    errors.push(`${from}: el nivel ${layer} solo puede apuntar a ${expected ?? 'valores reales'} (apunta a ${target}).`)
  }
  return `var(${cssVar(target.split('.'))})`
}

const round = (n) => Math.round(n * 10000) / 10000

function cssValue(token) {
  const from = token.path.join('.')
  const { type, value } = token
  if (typeof value === 'string') {
    const ref = alias(value, from)
    if (ref) return ref
  }
  const composite = type === 'shadow' && typeof value === 'object'
  if (token.path[0] !== 'primitive' && !composite) errors.push(`${from}: solo el nivel primitive puede tener valores reales.`)
  switch (type) {
    case 'color': {
      const [a, b, c] = value.components
      const alpha = value.alpha ?? 1
      const tail = alpha === 1 ? '' : ` / ${alpha}`
      if (value.colorSpace === 'oklch') return `oklch(${round(a)} ${round(b)} ${round(c)}${tail})`
      return `rgb(${Math.round(a * 255)} ${Math.round(b * 255)} ${Math.round(c * 255)}${tail})`
    }
    case 'dimension':
      return `${value.value}${value.unit}`
    case 'fontWeight':
    case 'number':
      return String(value)
    case 'duration':
      return `${value.value}${value.unit}`
    case 'cubicBezier':
      return `cubic-bezier(${value.join(', ')})`
    case 'fontFamily':
      return value.map((name) => (/[\s]/.test(name) ? `'${name}'` : name)).join(', ')
    case 'shadow':
      // Una sombra es un objeto: cada pieza es un alias, como cualquier otro token.
      return ['offsetX', 'offsetY', 'blur', 'spread', 'color']
        .map((part) => {
          const ref = alias(value[part], `${from}.${part}`)
          if (!ref) errors.push(`${from}.${part}: cada pieza de la sombra debe ser un alias.`)
          return ref
        })
        .join(' ')
    default:
      errors.push(`${from}: tipo ${type} no soportado.`)
      return ''
  }
}

// ---------------------------------------------------------------------------
// Nombres de las clases de Tailwind
// ---------------------------------------------------------------------------

/** Quita "default" del final: el valor en reposo no lo repite en la clase. */
const dropDefault = (parts) => (parts.at(-1) === 'default' ? parts.slice(0, -1) : parts)
const TYPE_PROPS = { 'font-size': '', 'line-height': '--line-height', 'font-weight': '--font-weight' }

/**
 * Para cada token semántico o de componente devuelve:
 *   themeVar: la variable del @theme de Tailwind (--color-background-brand).
 *   className: la clase principal que crea (bg-background-brand).
 */
function tailwindName(token) {
  const [layer, first, ...rest] = token.path

  if (layer === 'semantic') {
    if (first === 'color') {
      const [element] = rest
      const name = dropDefault(rest).join('-')
      const prefix = element === 'background' ? 'bg' : element === 'border' ? (rest[1] === 'focus' ? 'outline' : 'border') : 'text'
      return { themeVar: `--color-${name}`, className: `${prefix}-${name}` }
    }
    if (first in TYPE_PROPS) return { themeVar: `--text-${rest[0]}${TYPE_PROPS[first]}`, className: `text-${rest[0]}` }
    if (first === 'space') return { themeVar: `--spacing-space-${rest.join('-')}`, className: `p-space-${rest.join('-')}` }
    if (first === 'size') {
      // Las alturas de control se usan con h-; los anchos máximos, con max-w-;
      // y los tamaños de icono y de contenedor de icono, con size- (alto y ancho).
      const prefix = { control: 'h', container: 'max-w' }[rest[0]] ?? 'size'
      return { themeVar: `--spacing-size-${rest.join('-')}`, className: `${prefix}-size-${rest.join('-')}` }
    }
    if (first === 'radius') return { themeVar: `--radius-radius-${rest.join('-')}`, className: `rounded-radius-${rest.join('-')}` }
    if (first === 'border-width') {
      return { themeVar: `--border-width-${rest.join('-')}`, className: `${rest[0] === 'focus' ? 'outline-width' : 'border-width'}-${rest.join('-')}` }
    }
    if (first === 'elevation') return { themeVar: `--shadow-elevation-${rest.join('-')}`, className: `shadow-elevation-${rest.join('-')}` }
    if (first === 'stroke-width') {
      return { themeVar: `--icon-stroke-width-${rest.join('-')}`, className: `stroke-width-${rest.join('-')}` }
    }
    if (first === 'motion') {
      const [kind, ...name] = rest
      if (kind === 'duration') return { themeVar: `--transition-duration-motion-${name.join('-')}`, className: `duration-motion-${name.join('-')}` }
      if (kind === 'easing') return { themeVar: `--ease-motion-${name.join('-')}`, className: `ease-motion-${name.join('-')}` }
    }
  }

  if (layer === 'component') {
    const component = first
    const [prop, ...keys] = rest
    const name = dropDefault([component, ...rest]).join('-')
    if (['background', 'text', 'icon', 'border'].includes(prop)) {
      const prefix = prop === 'background' ? 'bg' : prop === 'border' ? (keys[0] === 'focus' ? 'outline' : 'border') : 'text'
      return { themeVar: `--color-${name}`, className: `${prefix}-${name}` }
    }
    if (prop in TYPE_PROPS) {
      const style = [component, ...keys].join('-')
      return { themeVar: `--text-${style}${TYPE_PROPS[prop]}`, className: `text-${style}` }
    }
    const spacing = {
      'padding-x': 'px',
      'padding-y': 'py',
      padding: 'p',
      gap: 'gap',
      'gap-icon': 'gap',
      height: 'h',
      width: 'w',
      'max-width': 'max-w',
      'icon-size': 'size',
      'icon-container-size': 'size',
    }
    if (prop in spacing) return { themeVar: `--spacing-${name}`, className: `${spacing[prop]}-${name}` }
    if (prop === 'radius') return { themeVar: `--radius-${name}`, className: `rounded-${name}` }
    if (prop === 'border-width') {
      return { themeVar: `--border-width-${name}`, className: `${keys[0] === 'focus' ? 'outline-width' : 'border-width'}-${name}` }
    }
    if (prop === 'elevation') return { themeVar: `--shadow-${name}`, className: `shadow-${name}` }
    if (prop === 'icon-stroke') {
      return { themeVar: `--icon-stroke-width-${name}`, className: `stroke-width-${name}` }
    }
    if (prop === 'transition') {
      // La duración y la curva del cambio de color: duration-<componente>-transition y ease-<componente>-transition.
      const base = `${component}-transition`
      if (keys[0] === 'duration') return { themeVar: `--transition-duration-${base}`, className: `duration-${base}` }
      if (keys[0] === 'easing') return { themeVar: `--ease-${base}`, className: `ease-${base}` }
    }
    if (prop === 'spinner' && ['duration', 'easing'].includes(keys[0])) {
      // Los dos tokens de la rueda de carga forman una sola animación: animate-<componente>-spinner.
      return { themeVar: null, className: `animate-${component}-spinner` }
    }
  }

  errors.push(`${token.path.join('.')}: no sé qué clase de Tailwind le corresponde.`)
  return { themeVar: '', className: '' }
}

// ---------------------------------------------------------------------------
// Comprobaciones
// ---------------------------------------------------------------------------

const values = new Map(all.map((token) => [token.path.join('.'), cssValue(token)]))
const themed = all.filter((token) => token.path[0] !== 'primitive').map((token) => ({ token, ...tailwindName(token) }))

// Ninguna variable del @theme puede existir ya en Tailwind: así no se cambian sus escalas
// ni ninguna clase se llama igual que una de Tailwind.
const tailwindTheme = readFileSync(join(root, 'node_modules/tailwindcss/theme.css'), 'utf8')
const tailwindVars = new Set([...tailwindTheme.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((match) => match[1]))
const seen = new Map()
for (const { token, themeVar } of themed) {
  if (themeVar === null) continue
  if (tailwindVars.has(themeVar)) errors.push(`${token.path.join('.')}: ${themeVar} ya existe en Tailwind.`)
  const other = seen.get(themeVar)
  if (other) errors.push(`${token.path.join('.')} y ${other} generarían la misma variable ${themeVar}.`)
  seen.set(themeVar, token.path.join('.'))
}

/**
 * Estilo de base del texto de la app: lo que lleva el <body> y, por herencia, todo texto que no
 * pinta un componente. La familia ya la pone --default-font-family del @theme.
 */
const baseStyle = [
  { property: 'font-size', path: ['semantic', 'font-size', 'body'] },
  { property: 'line-height', path: ['semantic', 'line-height', 'body'] },
  { property: 'font-weight', path: ['semantic', 'font-weight', 'body'] },
  { property: 'color', path: ['semantic', 'color', 'text', 'neutral', 'default'] },
  { property: 'background-color', path: ['semantic', 'color', 'background', 'neutral', 'default'] },
]
for (const { path } of baseStyle) {
  if (!byPath.has(path.join('.'))) errors.push(`Estilo de base del <body>: falta el token ${path.join('.')}.`)
}

if (errors.length) {
  console.error(`No se han generado los archivos. Hay ${errors.length} problemas en tokens/tokens.json:\n`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

// ---------------------------------------------------------------------------
// Anillo de foco doble
// ---------------------------------------------------------------------------

// Una clase por cada sitio que tiene los tokens del anillo de foco: focus-ring (semánticos)
// y focus-ring-<componente>. Pinta, del elemento hacia fuera y cada franja del grosor de
// border-width.focus: un hueco blanco, el anillo de color (outline) y el anillo blanco.
// El hueco evita que el anillo de color se confunda con un elemento de su mismo color.
// Una animación de rueda de carga por cada componente que tiene spinner.duration y spinner.easing:
// --animate-<componente>-spinner, que crea la clase animate-<componente>-spinner.
const spinners = Object.keys(tokens.component ?? {})
  .filter((name) => !name.startsWith('$'))
  .filter((name) => ['duration', 'easing'].every((key) => byPath.has(['component', name, 'spinner', key].join('.'))))
  .map((name) => ({
    themeVar: `--animate-${name}-spinner`,
    className: `animate-${name}-spinner`,
    duration: ['component', name, 'spinner', 'duration'],
    easing: ['component', name, 'spinner', 'easing'],
  }))

const focusRings = [
  { className: 'focus-ring', color: ['semantic', 'color', 'border', 'focus'], width: ['semantic', 'border-width', 'focus'] },
  ...Object.keys(tokens.component ?? {})
    .filter((name) => !name.startsWith('$'))
    .map((name) => ({
      className: `focus-ring-${name}`,
      color: ['component', name, 'border', 'focus'],
      width: ['component', name, 'border-width', 'focus'],
    })),
].filter(({ color, width }) =>
  ['default', 'inverted'].every((key) => byPath.has([...color, key].join('.'))) && byPath.has(width.join('.')),
)

// ---------------------------------------------------------------------------
// src/styles/tokens.css
// ---------------------------------------------------------------------------

const LAYER_TITLES = {
  primitive: 'Primitivos: los valores reales.',
  semantic: 'Semánticos: para qué se usa cada valor. Apuntan a los primitivos.',
  component: 'Componentes: las decisiones de cada componente. Apuntan a los semánticos.',
}

function tokensCss() {
  const lines = [`/*\n  ${HEADER('\n  Una variable CSS por token. Los alias se escriben con var(), así que\n  la cadena componente → semántico → primitivo se mantiene en el navegador.').replace(/\n/g, '\n  ')}\n*/`, '', ':root {']
  for (const layer of ['primitive', 'semantic', 'component']) {
    lines.push(`  /* ${LAYER_TITLES[layer]} */`)
    let group = ''
    for (const token of all.filter((t) => t.path[0] === layer)) {
      const current = token.path.slice(0, layer === 'primitive' ? 2 : 3).join('.')
      if (current !== group && group) lines.push('')
      group = current
      lines.push(`  ${cssVar(token.path)}: ${values.get(token.path.join('.'))};`)
    }
    lines.push('')
  }
  lines[lines.length - 1] = '}'
  return lines.join('\n') + '\n'
}

// ---------------------------------------------------------------------------
// src/styles/theme.css
// ---------------------------------------------------------------------------

function themeCss() {
  const lines = [
    `/*\n  ${HEADER(
      '\n' +
        'Convierte los tokens semánticos y de componente en clases de Tailwind.\n' +
        'Cada variable del @theme crea sus clases: --color-background-brand crea\n' +
        'bg-background-brand, text-background-brand, border-background-brand…\n' +
        'Ninguna existe ya en Tailwind, así que sus escalas no cambian.\n' +
        'La tabla completa token → clase está en docs/tokens.md.',
    ).replace(/\n/g, '\n  ')}\n*/`,
    '',
    '@theme inline {',
    '  /* Letra de toda la app: la familia sans de los tokens. */',
    `  --default-font-family: var(${cssVar(['primitive', 'font-family', 'sans'])});`,
  ]
  let group = ''
  for (const { token, themeVar } of themed) {
    if (themeVar === null) continue
    const current = token.path.slice(0, 2).join('.')
    if (current !== group) lines.push('', `  /* ${current} */`)
    group = current
    lines.push(`  ${themeVar}: var(${cssVar(token.path)});`)
  }
  if (spinners.length) lines.push('', '  /* Ruedas de carga: giran con la duración y la curva de sus tokens. */')
  for (const spinner of spinners) {
    lines.push(`  ${spinner.themeVar}: spin var(${cssVar(spinner.duration)}) var(${cssVar(spinner.easing)}) infinite;`)
  }
  lines.push('}', '')
  for (const ring of focusRings) {
    const width = `var(${cssVar(ring.width)})`
    lines.push(
      `/* Anillo de foco doble: de color por dentro y blanco por fuera (${ring.color.slice(0, -2).join('.')}). */`,
      `@utility ${ring.className} {`,
      `  outline: ${width} solid var(${cssVar([...ring.color, 'default'])});`,
      `  outline-offset: ${width};`,
      `  box-shadow: 0 0 0 calc(${width} * 3) var(${cssVar([...ring.color, 'inverted'])});`,
      '}',
      '',
    )
  }
  lines.push(
    '/* Tailwind no tiene clases de grosor de borde con nombre: se crean aquí. */',
    '@utility border-width-* {',
    '  border-width: --value(--border-width-*);',
    '}',
    '',
    '@utility outline-width-* {',
    '  outline-width: --value(--border-width-*);',
    '}',
    '',
    '/* Grosor del trazo de los iconos. Gana al atributo stroke-width que pone Tabler. Su variable no empieza por --stroke- para que no la tome la clase de color stroke-*. */',
    '@utility stroke-width-* {',
    '  stroke-width: --value(--icon-stroke-width-*);',
    '}',
    '',
    '/* Estilo de base del texto: el cuerpo (body) en el color principal, sobre el fondo de la pantalla. Todo texto que no pinta un componente lo hereda. */',
    '@layer base {',
    '  body {',
    ...baseStyle.map(({ property, path }) => `    ${property}: var(${cssVar(path)});`),
    '  }',
    '}',
  )
  return lines.join('\n') + '\n'
}

// ---------------------------------------------------------------------------
// docs/tokens.md
// ---------------------------------------------------------------------------

function tokensMd() {
  const count = (layer) => themed.filter(({ token }) => token.path[0] === layer).length
  const lines = [
    '# Tokens y clases de Tailwind',
    '',
    `> ${HEADER('').trim().replace(/\n/g, ' ')}`,
    '',
    'Cada token semántico y de componente tiene una **clase de Tailwind** con su nombre. Esta tabla dice cuál usar.',
    '',
    '- **La clase de la tabla es la principal**, pero la misma variable sirve con otras utilidades del mismo tipo. Por ejemplo, un color de fondo también funciona con `text-` o `border-`, y un espaciado con `p-`, `m-`, `gap-`, `w-` o `h-`.',
    '- **El valor en reposo (`default`) no se repite en la clase:** `semantic.color.background.brand.default` es `bg-background-brand`.',
    '- **Los tres tokens de un estilo de texto (tamaño, interlineado y peso) comparten una clase:** `text-heading` aplica los tres a la vez.',
    '- **Los dos tokens de una rueda de carga (duración y curva) comparten una clase:** `animate-button-spinner` la hace girar con los dos.',
    '- **Los tokens primitivos no tienen clase:** solo existen como variables CSS en `src/styles/tokens.css`, para que los usen los otros niveles.',
    '',
  ]
  lines.push(
    '## Anillo de foco',
    '',
    'El foco del teclado se marca con un **anillo doble**: uno de color, separado del elemento por un hueco blanco, y otro blanco por fuera, para que se vea sobre cualquier fondo (ver `docs/accesibilidad.md`). Cada clase pinta los dos anillos a la vez con sus tokens. Se usa con `focus-visible:` (botones y enlaces) o con `focus:` (campos de texto).',
    '',
    '| Clase | Anillo de color | Anillo blanco | Grosor de cada anillo |',
    '|---|---|---|---|',
  )
  for (const ring of focusRings) {
    lines.push(
      `| \`${ring.className}\` | \`${[...ring.color, 'default'].join('.')}\` | \`${[...ring.color, 'inverted'].join('.')}\` | \`${ring.width.join('.')}\` |`,
    )
  }
  lines.push(
    '',
    '## Estilo de base',
    '',
    'El `<body>` lleva el estilo del cuerpo de texto, y todo texto que no pinta un componente lo hereda. En las pantallas, los títulos y los párrafos son `Heading` y `Text` (ver `docs/accesibilidad.md`, regla 4): este estilo solo es la red por si se escapa algún texto. La familia es `primitive.font-family.sans`, para toda la app.',
    '',
    '| Propiedad | Token |',
    '|---|---|',
    ...baseStyle.map(({ property, path }) => `| \`${property}\` | \`${path.join('.')}\` |`),
    '',
  )
  for (const layer of ['semantic', 'component']) {
    lines.push(`## ${layer === 'semantic' ? 'Semánticos' : 'Componentes'} (${count(layer)})`, '')
    lines.push('| Token | Clase de Tailwind | Variable CSS |', '|---|---|---|')
    for (const { token, className } of themed.filter(({ token }) => token.path[0] === layer)) {
      lines.push(`| \`${token.path.join('.')}\` | \`${className}\` | \`${cssVar(token.path)}\` |`)
    }
    lines.push('')
  }
  return lines.join('\n')
}

// ---------------------------------------------------------------------------
// Escribir o comprobar
// ---------------------------------------------------------------------------

const tidy = (text) => text.replace(/[ \t]+$/gm, '')
const outputs = {
  'src/styles/tokens.css': tidy(tokensCss()),
  'src/styles/theme.css': tidy(themeCss()),
  'docs/tokens.md': tidy(tokensMd()),
}

if (checkOnly) {
  const stale = Object.entries(outputs).filter(([file, content]) => {
    const target = join(root, file)
    return !existsSync(target) || readFileSync(target, 'utf8') !== content
  })
  if (stale.length) {
    console.error('Estos archivos no están al día con tokens/tokens.json:')
    for (const [file] of stale) console.error(`  - ${file}`)
    console.error('\nEjecuta npm run tokens para regenerarlos.')
    process.exit(1)
  }
  console.log(`Los archivos generados están al día (${all.length} tokens).`)
} else {
  for (const [file, content] of Object.entries(outputs)) {
    const target = join(root, file)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, content)
    console.log(`Escrito ${file}`)
  }
  console.log(`\n${all.length} tokens: ${themed.length} con clase de Tailwind.`)
}
