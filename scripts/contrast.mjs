// Calcula el contraste de todas las parejas de color que salen de las reglas de
// tokens/contrast-pairs.json y lo guarda en docs/contraste.md.
//
// Uso: npm run contrast

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const tokens = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'))
const config = JSON.parse(readFileSync(join(root, 'tokens/contrast-pairs.json'), 'utf8'))
const problems = []

// ---------------------------------------------------------------------------
// Tokens de color semánticos y su color final
// ---------------------------------------------------------------------------

/** Rutas de todos los tokens de un grupo, por ejemplo 'color.text.brand.default'. */
function paths(group, prefix = []) {
  return Object.entries(group).flatMap(([name, value]) => {
    if (name.startsWith('$') || typeof value !== 'object' || value === null) return []
    const path = [...prefix, name]
    return '$value' in value ? [path.join('.')] : paths(value, path)
  })
}

function tokenAt(path) {
  return path.split('.').reduce((group, key) => group?.[key], tokens)
}

/** Sigue los alias hasta el primitivo y devuelve su hex y su ruta. */
function resolve(path) {
  let current = path
  for (let i = 0; i < 10; i++) {
    const token = tokenAt(current)
    if (!token) return null
    const match = typeof token.$value === 'string' && /^\{(.+)\}$/.exec(token.$value)
    if (!match) return { hex: token.$value.hex, primitive: current.replace(/^primitive\./, '') }
    current = match[1]
  }
  return null
}

const colors = paths(tokens.semantic.color, ['color'])

// ---------------------------------------------------------------------------
// Patrones: * vale por un tramo del nombre y ** por cualquier número de tramos
// ---------------------------------------------------------------------------

function toRegExp(pattern) {
  const parts = pattern.split('.').map((part) =>
    part === '**' ? '[^.]+(?:\\.[^.]+)*' : part === '*' ? '[^.]+' : part.replace(/[-]/g, '\\-'),
  )
  return new RegExp(`^${parts.join('\\.')}$`)
}

const exemptPatterns = Object.entries(config.exempt?.patterns ?? {}).map(([pattern, reason]) => ({
  pattern,
  reason,
  test: toRegExp(pattern),
}))
const exemptReason = (path) => exemptPatterns.find(({ test }) => test.test(path))?.reason

// ---------------------------------------------------------------------------
// Contraste WCAG
// ---------------------------------------------------------------------------

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

// ---------------------------------------------------------------------------
// Grupos de fondos
// ---------------------------------------------------------------------------

const groups = Object.fromEntries(
  Object.entries(config.backgrounds)
    .filter(([name]) => !name.startsWith('$'))
    .map(([name, group]) => [name, group.tokens]),
)
const ungrouped = config.backgrounds.$ungrouped?.tokens ?? {}

for (const [name, list] of Object.entries(groups)) {
  for (const path of list) if (!colors.includes(path)) problems.push(`El grupo de fondos "${name}" incluye ${path}, que no existe.`)
}

// Un fondo nuevo tiene que estar en un grupo (o en $ungrouped, con su motivo).
const grouped = new Set([...Object.values(groups).flat(), ...Object.keys(ungrouped)])
const forgotten = colors.filter((path) => path.startsWith('color.background.') && !grouped.has(path))

// ---------------------------------------------------------------------------
// Parejas
// ---------------------------------------------------------------------------

const results = config.rules.map((rule) => {
  const match = toRegExp(rule.foreground.match)
  const except = rule.foreground.except ? toRegExp(rule.foreground.except) : null
  const backgrounds = groups[rule.background]
  if (!backgrounds) problems.push(`La regla "${rule.name}" usa el grupo de fondos "${rule.background}", que no existe.`)
  const foregrounds = colors.filter((path) => match.test(path) && !(except && except.test(path)))
  const pairs = []
  const exempt = []
  for (const fg of foregrounds) {
    const reason = exemptReason(fg)
    if (reason) {
      exempt.push({ fg, reason })
      continue
    }
    for (const bg of backgrounds ?? []) {
      const a = resolve(`semantic.${fg}`)
      const b = resolve(`semantic.${bg}`)
      if (!a || !b) {
        problems.push(`No se puede resolver ${!a ? fg : bg}.`)
        continue
      }
      const ratio = contrast(a.hex, b.hex)
      pairs.push({ fg, bg, a, b, ratio, pass: ratio >= rule.min })
    }
  }
  return { rule, foregrounds, pairs, exempt }
})

if (problems.length) {
  console.error('No se ha generado docs/contraste.md:\n')
  for (const problem of new Set(problems)) console.error(`  - ${problem}`)
  process.exit(1)
}

// ---------------------------------------------------------------------------
// docs/contraste.md
// ---------------------------------------------------------------------------

// Se recortan los decimales en lugar de redondear: un 2,998 que no llega a 3 no debe verse como 3,00.
const fmt = (n) => (Math.floor(n * 100) / 100).toFixed(2).replace('.', ',')
const min = (n) => `${String(n).replace('.', ',')}:1`
const KIND = { text: 'texto', ui: 'elementos de la interfaz' }
const short = (path) => path.replace(/^color\./, '')
const total = results.reduce((sum, r) => sum + r.pairs.length, 0)
const failing = results.flatMap(({ rule, pairs }) => pairs.filter((p) => !p.pass).map((p) => ({ rule, ...p })))

const lines = [
  '# Contraste de los colores',
  '',
  '> Archivo generado por `scripts/contrast.mjs` a partir de `tokens/contrast-pairs.json` y `tokens/tokens.json`. No lo edites a mano: ejecuta `npm run contrast`.',
  '',
  'Las reglas de contraste no se escriben pareja a pareja: cada una cruza un grupo de colores, elegidos por su nombre, con un grupo de fondos. Así, un token de texto nuevo entra solo en su regla, y un fondo nuevo solo hay que añadirlo a su grupo en `tokens/contrast-pairs.json`. El contraste se calcula con la fórmula de WCAG, sobre el hex de cada color.',
  '',
  `**${total} parejas comprobadas: ${total - failing.length} pasan y ${failing.length} no pasan.**`,
  '',
  '## Resumen por regla',
  '',
  '| Regla | Tipo | Mínimo | Colores | Fondos | Parejas | Pasan | No pasan |',
  '|---|---|---|---|---|---|---|---|',
  ...results.map(({ rule, pairs }) => {
    const fail = pairs.filter((p) => !p.pass).length
    const fgCount = new Set(pairs.map((p) => p.fg)).size
    return `| ${rule.name} | ${KIND[rule.kind] ?? rule.kind} | ${min(rule.min)} | ${fgCount} | ${groups[rule.background].length} (${rule.background}) | ${pairs.length} | ${pairs.length - fail} | ${fail ? `**${fail}**` : '0'} |`
  }),
  '',
  '## Parejas que no pasan',
  '',
]

if (failing.length) {
  lines.push('| Color | Fondo | Contraste | Mínimo | Regla |', '|---|---|---|---|---|')
  for (const p of failing.sort((x, y) => x.ratio - y.ratio)) {
    lines.push(
      `| \`${short(p.fg)}\` (${p.a.primitive}) | \`${short(p.bg)}\` (${p.b.primitive}) | **${fmt(p.ratio)}:1** | ${min(p.rule.min)} | ${p.rule.name} |`,
    )
  }
} else {
  lines.push('Ninguna. Todas las parejas cumplen su mínimo. ✅')
}
lines.push('')

const exemptAll = results.flatMap((r) => r.exempt)
lines.push('## Exentos', '', 'Colores que encajan en una regla pero no se comprueban:', '')
lines.push('| Color | Motivo |', '|---|---|')
for (const { fg, reason } of [...new Map(exemptAll.map((e) => [e.fg, e])).values()]) lines.push(`| \`${short(fg)}\` | ${reason} |`)
for (const [path, reason] of Object.entries(ungrouped)) lines.push(`| \`${short(path)}\` (fondo, sin grupo) | ${reason} |`)
lines.push('')

if (forgotten.length) {
  lines.push(
    '## ⚠️ Fondos sin grupo',
    '',
    'Estos fondos no están en ningún grupo de `tokens/contrast-pairs.json`, así que no se comprueba nada sobre ellos. Añádelos a `light` o `strong`, o a `$ungrouped` con el motivo:',
    '',
    ...forgotten.map((path) => `- \`${short(path)}\``),
    '',
  )
}

lines.push('## Todas las parejas', '')
for (const { rule, pairs } of results) {
  lines.push(
    `<details>`,
    `<summary><strong>${rule.name}</strong> · ${pairs.length} parejas · mínimo ${min(rule.min)}</summary>`,
    '',
    '| Color | Fondo | Contraste | |',
    '|---|---|---|---|',
    ...pairs.map(
      (p) => `| \`${short(p.fg)}\` (${p.a.primitive}) | \`${short(p.bg)}\` (${p.b.primitive}) | ${fmt(p.ratio)}:1 | ${p.pass ? '✅' : '❌'} |`,
    ),
    '',
    '</details>',
    '',
  )
}

writeFileSync(join(root, 'docs/contraste.md'), lines.join('\n'))
console.log(`Escrito docs/contraste.md: ${total} parejas, ${total - failing.length} pasan y ${failing.length} no pasan.`)
for (const p of failing) console.log(`  ✗ ${short(p.fg)} sobre ${short(p.bg)}: ${fmt(p.ratio)}:1 (mínimo ${min(p.rule.min)})`)
if (forgotten.length) console.log(`\n⚠️ Fondos sin grupo: ${forgotten.map(short).join(', ')}`)

// Si alguna pareja no llega a su mínimo, el comando falla (lo usa el check de accesibilidad de npm run checks).
if (failing.length) process.exitCode = 1
