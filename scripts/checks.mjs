// npm run checks: las cinco reglas críticas de AGENTS.md, el estado de cada componente y el mapa de Faro.
//
//   1. Ejecuta los cinco checks de scripts/checks/:
//        raw-values     ningún valor escrito a mano (regla 1)
//        prop-map       solo nombres del mapa de props (regla 2)
//        contracts      cada componente, con su contrato (regla 3)
//        accessibility  accesible según docs/accesibilidad.md (regla 4)
//        drift          tokens y Figma, sin diferencias (regla 5)
//   2. Calcula el estado de cada componente (draft, beta, stable o deprecated) con los criterios
//      de docs/adr/004-estado-de-componentes.md.
//   3. Escribe docs/componentes.md (la tabla de estado), metrics/metrics.json (un histórico, con
//      una entrada por fecha) y docs/relaciones.json (qué usa cada componente y quién lo usa).
//   4. Falla si algún check no pasa.
//
// Uso:
//   npm run checks                  todo lo anterior.
//   npm run checks -- raw-values    solo los checks que se nombran, sin escribir nada.

import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import * as accessibility from './checks/accessibility.mjs'
import * as contracts from './checks/contracts.mjs'
import * as drift from './checks/drift.mjs'
import {
  EXAMPLE_SCREENS,
  changedSince,
  classTokens,
  codeProps,
  commitThatAdded,
  componentFiles,
  componentName,
  contractOf,
  currentCommit,
  exists,
  formatError,
  jsxElements,
  lastChange,
  parseClass,
  parseSource,
  readJson,
  readText,
  rel,
  root,
  screenFiles,
  stringLiterals,
} from './checks/lib.mjs'
import * as propMap from './checks/prop-map.mjs'
import * as rawValues from './checks/raw-values.mjs'

const CHECKS = { 'raw-values': rawValues, 'prop-map': propMap, contracts, accessibility, drift }
const only = process.argv.slice(2).filter((arg) => !arg.startsWith('-'))
for (const name of only) {
  if (!CHECKS[name]) {
    console.error(`No hay ningún check que se llame ${name}. Los checks son: ${Object.keys(CHECKS).join(', ')}.`)
    process.exit(1)
  }
}

// ---------------------------------------------------------------------------
// 1. Los checks
// ---------------------------------------------------------------------------

const results = {}
for (const [name, check] of Object.entries(CHECKS)) {
  if (only.length && !only.includes(name)) continue
  const started = Date.now()
  results[name] = await check.run()
  const result = results[name]
  const seconds = ((Date.now() - started) / 1000).toFixed(1)
  if (result.passed) console.log(`✅ ${name} · ${result.title} (${seconds} s)`)
  else {
    console.log(`❌ ${name} · ${result.title}: ${result.errors.length} fallo(s) (${seconds} s)`)
    for (const error of result.errors) console.log(`   - ${formatError(error)}`)
  }
}
const failed = Object.values(results).filter((result) => !result.passed)

if (only.length) process.exit(failed.length ? 1 : 0)

// ---------------------------------------------------------------------------
// 2. El estado de cada componente (ADR-004)
// ---------------------------------------------------------------------------

/** Ejecuta las pruebas de lógica (npm test) y devuelve, por archivo, si pasan y qué falla. */
function runUnitTests() {
  const dir = mkdtempSync(join(tmpdir(), 'faro-unit-'))
  const output = join(dir, 'results.json')
  spawnSync('npx', ['vitest', 'run', '--reporter=json', `--outputFile=${output}`], { cwd: root, encoding: 'utf8', env: { ...process.env, FORCE_COLOR: '0' } })
  const byFile = new Map()
  try {
    for (const file of JSON.parse(readFileSync(output, 'utf8')).testResults) {
      byFile.set(rel(file.name), {
        passed: file.status === 'passed',
        failing: file.assertionResults.filter((test) => test.status === 'failed').map((test) => test.fullName),
      })
    }
  } catch {
    // Sin resultados: las pruebas no han llegado a ejecutarse.
  }
  rmSync(dir, { recursive: true, force: true })
  return byFile
}

/** Si un texto aparece en el código como valor: 'md', "md" o ={2}. */
const mentions = (code, value) => new RegExp(`['"\`]${value}['"\`]|=\\{${value}\\}|:\\s*${value}\\b`).test(code)

/** Criterio 2: historias de todas sus variantes y estados, y pruebas de lógica que pasan. */
function storiesAndTests(name, contract, unitTests) {
  const missing = []
  const storiesFile = `src/components/${name}.stories.tsx`
  const testFile = `src/components/${name}.test.tsx`
  const stories = exists(storiesFile) ? readText(storiesFile) : null
  const tests = exists(testFile) ? readText(testFile) : null
  if (!stories) missing.push(`Falta ${storiesFile}.`)
  if (!tests) missing.push(`Falta ${testFile}.`)
  if (stories) {
    if (!accessibility.storyExports(storiesFile).some((story) => story.exportName === 'Teclado')) missing.push('Falta la historia Teclado.')
    // Solo los props propios: los heredados de HTML (type="submit"…) no son variantes de Faro.
    for (const prop of (contract?.props ?? []).filter((item) => !item.inherited)) {
      const values = [...prop.type.matchAll(/'([^']+)'/g)].map((match) => match[1])
      const numbers = /^\d+( \| \d+)+$/.test(prop.type) ? prop.type.split(' | ') : []
      for (const value of [...values, ...numbers]) {
        if (!mentions(stories, value)) missing.push(`Ninguna historia enseña ${prop.name}=${value}.`)
      }
    }
    for (const state of contract?.states?.authored ?? []) {
      if (state.prop && !stories.includes(state.prop)) missing.push(`Ninguna historia enseña el estado ${state.name} (${state.prop}).`)
    }
  }
  if (tests) {
    for (const prop of contract?.props ?? []) {
      if (!prop.inherited && !tests.includes(prop.name)) missing.push(`La prueba de lógica no comprueba el prop ${prop.name}.`)
    }
    for (const state of contract?.states?.authored ?? []) {
      if (state.prop && !tests.includes(state.prop)) missing.push(`La prueba de lógica no comprueba el estado ${state.name} (${state.prop}).`)
    }
    const unit = unitTests.get(testFile)
    if (!unit) missing.push(`Las pruebas de ${testFile} no se han ejecutado.`)
    else if (!unit.passed) missing.push(`Fallan pruebas de lógica: ${unit.failing.join('; ') || testFile}.`)
  }
  return missing
}

/** Los evals de evals/prompts/ que usan cada componente: los que citan su contrato en el checklist. */
function evalUsage() {
  const usage = new Map()
  if (!exists('evals/prompts')) return usage
  const prompts = spawnSync('ls', ['evals/prompts'], { cwd: root, encoding: 'utf8' }).stdout.split('\n').filter((file) => file.endsWith('.md'))
  for (const file of prompts) {
    const prompt = file.replace(/\.md$/, '')
    for (const [, contractFile] of readText(`evals/prompts/${file}`).matchAll(/contracts\/([a-z0-9-]+)\.json/g)) {
      const name = readJson(`contracts/${contractFile}.json`).name
      if (!usage.has(name)) usage.set(name, new Set())
      usage.get(name).add(prompt)
    }
  }
  return usage
}

/**
 * Si un eval acierta: en su última pasada del bloque after revisada por una persona, aciertan
 * todos los intentos. La última pasada son los últimos runsPerPrompt intentos revisados.
 */
function evalVerdict(prompt) {
  if (!exists('evals/resultados.json')) return { ok: false, why: `no hay evals/resultados.json para saber si el eval ${prompt} acierta.` }
  const data = readJson('evals/resultados.json')
  const runs = (data.after?.runs ?? []).filter((run) => run.prompt === prompt && run.humanReviewed)
  if (!runs.length) return { ok: false, why: `el eval ${prompt} todavía no se ha pasado (o no lo ha revisado una persona).` }
  const last = runs.slice(-(data.runsPerPrompt ?? runs.length))
  const passed = last.filter((run) => run.passed).length
  return passed === last.length ? { ok: true, why: null } : { ok: false, why: `el eval ${prompt} acierta ${passed} de ${last.length} intentos (bloque after).` }
}

/**
 * Figma: el componente está en Figma, coincide con docs/figma-map.md y está al día con el código.
 * Al día quiere decir que ningún commit ha cambiado su código ni su contrato después del commit
 * que guardó su syncedAt en figma/components.json. Si ese commit aún no existe (el paso a Figma
 * está sin guardar), se comparan las fechas.
 */
function figmaStatus(name) {
  const missing = results.drift.errorsOf(name).map((error) => error.message.replace(`${name}: `, ''))
  const entry = exists('figma/components.json') ? (readJson('figma/components.json').components ?? []).find((item) => item.name === name) : null
  if (entry?.syncedAt) {
    const syncCommit = commitThatAdded('figma/components.json', `"syncedAt": "${entry.syncedAt}"`)
    for (const file of [`src/components/${name}.tsx`, contractOf(name)?.file].filter(Boolean)) {
      const changed = syncCommit ? changedSince(syncCommit, file) : lastChange(file) > new Date(entry.syncedAt)
      if (changed) {
        const date = lastChange(file)?.toISOString().slice(0, 10) ?? '¿?'
        missing.push(`${file} ha cambiado (${date}) después de pasarlo a Figma (${entry.syncedAt.slice(0, 10)}): vuelve a pasarlo con la skill components-to-figma.`)
      }
    }
  }
  return missing
}

const unitTests = runUnitTests()
const evals = evalUsage()
const CRITERIA = [
  { id: 1, title: 'Contrato completo, y el código coincide con él' },
  { id: 2, title: 'Historias de todas sus variantes y estados, y pruebas de lógica' },
  { id: 3, title: 'Solo tokens, sin valores escritos a mano' },
  { id: 4, title: 'Accesible según docs/accesibilidad.md' },
  { id: 5, title: 'Los evals que lo usan aciertan' },
]

const messages = (check, name) => results[check].errorsOf(name).map(formatError)
const components = {}
for (const file of componentFiles()) {
  const name = componentName(file)
  const contract = contractOf(name)?.contract ?? null
  const prompts = [...(evals.get(name) ?? [])].sort()
  const evalMissing = prompts.map(evalVerdict).filter((verdict) => !verdict.ok).map((verdict) => verdict.why)
  const criteria = {
    1: [...messages('contracts', name), ...messages('prop-map', name)],
    2: storiesAndTests(name, contract, unitTests),
    3: messages('raw-values', name),
    4: messages('accessibility', name),
    5: prompts.length ? evalMissing : null,
  }
  const figma = figmaStatus(name)
  const beta = Object.values(criteria).every((missing) => missing === null || missing.length === 0)
  const state = contract?.deprecated ? 'deprecated' : beta ? (figma.length === 0 ? 'stable' : 'beta') : 'draft'
  components[name] = {
    state,
    criteria: Object.fromEntries(
      CRITERIA.map(({ id }) => [id, criteria[id] === null ? { ok: null, missing: ['Ningún eval lo usa: este criterio no cuenta.'] } : { ok: criteria[id].length === 0, missing: criteria[id] }]),
    ),
    figma: { ok: figma.length === 0, missing: figma },
    evals: prompts,
    deprecated: contract?.deprecated ?? null,
  }
}

// ---------------------------------------------------------------------------
// 3a. docs/componentes.md
// ---------------------------------------------------------------------------

const STATE_LABEL = { draft: '`draft`', beta: '`beta`', stable: '`stable`', deprecated: '`deprecated`' }
const mark = (criterion) => (criterion.ok === null ? '—' : criterion.ok ? '✅' : '❌')
const cell = (text) => String(text).replaceAll('|', '\\|').replaceAll('\n', ' ')

function componentsMd() {
  const lines = [
    '# Estado de los componentes',
    '',
    '> Archivo generado por `scripts/checks.mjs`. No lo edites a mano: ejecuta `npm run checks`. El estado se calcula con los criterios de [docs/adr/004-estado-de-componentes.md](adr/004-estado-de-componentes.md).',
    '',
    'Storybook lo enseña en la página **Status**, y con más detalle en **Datos/Estado de componentes**.',
    '',
    '| Componente | Estado | 1. Contrato | 2. Historias y pruebas | 3. Solo tokens | 4. Accesibilidad | 5. Evals | Figma |',
    '|---|---|---|---|---|---|---|---|',
  ]
  for (const [name, component] of Object.entries(components)) {
    const marks = CRITERIA.map(({ id }) => mark(component.criteria[id]))
    lines.push(`| ${name} | ${STATE_LABEL[component.state]} | ${marks.join(' | ')} | ${component.figma.ok ? '✅' : '❌'} |`)
  }
  lines.push(
    '',
    '## Qué significa cada estado',
    '',
    '- **`draft`:** existe, pero falla algún criterio.',
    '- **`beta`:** cumple los cinco criterios.',
    '- **`stable`:** está en `beta` y, además, en Figma y al día con el código. Si el código o el contrato cambian y Figma no, vuelve a `beta`.',
    '- **`deprecated`:** una persona ha decidido que ya no se usa en nada nuevo. Es el único estado que se pone a mano, en el contrato.',
    '',
    '## Qué significa cada columna',
    '',
    '1. **Contrato:** tiene `contracts/<nombre>.json`, que cumple `contracts/contract.schema.json`; sus props, sus valores por defecto y sus tokens coinciden con el código, y sus nombres salen de `docs/prop-map.md` (checks `contracts` y `prop-map`).',
    '2. **Historias y pruebas:** sus historias enseñan cada valor de cada variante, tamaño o color y cada estado del contrato, e incluyen la historia `Teclado`; su prueba de lógica comprueba cada prop y cada estado, y pasa.',
    '3. **Solo tokens:** ninguna clase ni valor escrito a mano; todo sale de sus tokens de componente (check `raw-values`).',
    '4. **Accesibilidad:** sus colores pasan `npm run contrast`, y todas sus historias pasan en Storybook, con la historia `Teclado` y sin fallos del complemento de accesibilidad (check `accessibility`).',
    '5. **Evals:** los evals de `evals/prompts/` que citan su contrato aciertan en su última pasada revisada. Un guion (—) quiere decir que ningún eval lo usa, así que no cuenta.',
    '',
    '**Figma:** está en `figma/components.json`, sus propiedades coinciden con `docs/figma-map.md` y se pasó a Figma después del último cambio de su código y de su contrato (check `drift`).',
    '',
    '## Qué falta',
    '',
  )
  let anything = false
  for (const [name, component] of Object.entries(components)) {
    const items = [
      ...CRITERIA.flatMap(({ id, title }) => (component.criteria[id].ok === false ? component.criteria[id].missing.map((item) => `${id}. ${title}: ${item}`) : [])),
      ...component.figma.missing.map((item) => `Figma: ${item}`),
    ]
    if (!items.length) continue
    anything = true
    lines.push(`### ${name}`, '', ...items.map((item) => `- ${cell(item)}`), '')
  }
  if (!anything) lines.push('Nada: todos los componentes están en `stable`. ✅', '')
  return lines.join('\n')
}

// ---------------------------------------------------------------------------
// 3b. docs/relaciones.json
// ---------------------------------------------------------------------------

function relations() {
  const names = new Set(componentFiles().map(componentName))
  const map = Object.fromEntries([...names].map((name) => [name, { file: `src/components/${name}.tsx`, uses: [], usedBy: [], appearances: 0, tokens: [] }]))
  const sources = [
    ...componentFiles().map((file) => ({ file, kind: 'component', owner: componentName(file) })),
    ...screenFiles().map((file) => ({ file, kind: 'screen', owner: null, example: EXAMPLE_SCREENS.has(file) })),
  ]
  for (const { file, kind, owner, example } of sources) {
    const source = parseSource(file)
    const counts = new Map()
    for (const element of jsxElements(source)) {
      if (names.has(element.tag) && element.tag !== owner) counts.set(element.tag, (counts.get(element.tag) ?? 0) + 1)
    }
    for (const [used, count] of counts) {
      map[used].usedBy.push({ file, kind: example ? 'example-screen' : kind, count })
      map[used].appearances += count
      if (owner) map[owner].uses.push(used)
    }
    if (owner) {
      const tokens = new Set()
      for (const { text } of stringLiterals(source)) {
        for (const token of classTokens(text)) {
          const parsed = parseClass(token)
          if (parsed?.token && !parsed.token.startsWith('@utility') && !parsed.token.startsWith('--')) tokens.add(parsed.token)
        }
      }
      map[owner].tokens = [...tokens].sort()
      map[owner].props = [...(codeProps(owner)?.values() ?? [])].filter((prop) => prop.own && !prop.never).map((prop) => prop.name)
    }
  }
  for (const entry of Object.values(map)) entry.uses.sort()
  return {
    $description: 'Mapa de Faro: qué componentes usa cada componente, quién lo usa (otros componentes y pantallas de src/screens), cuántas veces aparece y qué tokens usa. Lo genera npm run checks (scripts/checks.mjs) a partir del código; no se edita a mano. Las historias y las pruebas no cuentan. example-screen es src/screens/antes.tsx, que se guarda como ejemplo de lo que no se hace.',
    generatedAt: today,
    components: map,
  }
}

// ---------------------------------------------------------------------------
// 3c. metrics/metrics.json
// ---------------------------------------------------------------------------

const today = new Date().toISOString().slice(0, 10)

function metrics() {
  const file = 'metrics/metrics.json'
  const previous = exists(file) ? readJson(file) : null
  const count = (state) => Object.values(components).filter((component) => component.state === state).length
  const entry = {
    date: today,
    commit: currentCommit(),
    checks: Object.fromEntries(Object.entries(results).map(([name, result]) => [name, { passed: result.passed, errors: result.errors.length }])),
    states: { draft: count('draft'), beta: count('beta'), stable: count('stable'), deprecated: count('deprecated') },
    components,
  }
  // Una entrada por fecha: si ya hay una de hoy, se sustituye.
  const history = (previous?.history ?? []).filter((item) => item.date !== today)
  history.push(entry)
  history.sort((a, b) => a.date.localeCompare(b.date))
  return {
    $description: 'Histórico de Faro, con una entrada por fecha: qué checks pasan, cuántos componentes hay en cada estado y, de cada componente, su estado, cada criterio del ADR-004 (con lo que falta) y Figma. Lo escribe npm run checks (scripts/checks.mjs); no se edita a mano. Si se ejecuta varias veces el mismo día, la entrada de ese día se sustituye.',
    history,
  }
}

const outputs = {
  'docs/componentes.md': componentsMd(),
  'docs/relaciones.json': `${JSON.stringify(relations(), null, 2)}\n`,
  'metrics/metrics.json': `${JSON.stringify(metrics(), null, 2)}\n`,
}
for (const [file, content] of Object.entries(outputs)) {
  mkdirSync(dirname(join(root, file)), { recursive: true })
  writeFileSync(join(root, file), content)
}

// ---------------------------------------------------------------------------
// 4. Resumen
// ---------------------------------------------------------------------------

console.log('\nEstado de los componentes:')
for (const [name, component] of Object.entries(components)) console.log(`   ${name}: ${component.state}`)
console.log(`\nEscritos ${Object.keys(outputs).join(', ')}.`)
if (failed.length) {
  console.log(`\n${failed.length} de ${Object.keys(results).length} checks no pasan: ${failed.map((result) => result.id).join(', ')}.`)
  process.exit(1)
}
console.log(`\nLos ${Object.keys(results).length} checks pasan.`)
