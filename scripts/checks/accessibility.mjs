// Check accesibilidad · regla crítica 4 de AGENTS.md: accesible según docs/accesibilidad.md.
//
//   - Contraste: ejecuta npm run contrast, que cruza los colores con las reglas de
//     tokens/contrast-pairs.json y reescribe docs/contraste.md. Falla si alguna pareja no
//     llega a su mínimo; el fallo cuenta para los componentes que usan ese color.
//   - Teclado y complemento de accesibilidad: ejecuta todas las historias de Storybook como
//     pruebas, en un navegador (vitest.storybook.config.ts). Cada componente y cada pantalla de
//     src/screens tiene sus historias, con una historia Teclado, y todas pasan: su función play
//     y el panel de accesibilidad, sin ningún fallo.
//   - Una pantalla sin historias en Storybook hace fallar el check.
//
// src/screens/antes.tsx no se comprueba: se guarda como ejemplo de lo que no se hace (ADR-001).

import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import ts from 'typescript'
import {
  EXAMPLE_SCREENS,
  componentFiles,
  componentName,
  contractOf,
  createResult,
  exists,
  loadTokens,
  parseSource,
  rel,
  root,
  screenFiles,
} from './lib.mjs'

/** Nombre de la historia que enseña Storybook si no tiene name: SoloIcono → Solo Icono. */
const storyTitle = (exportName) => exportName.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')

/**
 * Las historias que exporta un archivo de historias (export const Teclado…): su nombre en el
 * código y el que enseña Storybook (su name, o el nombre del código separado en palabras).
 */
export function storyExports(file) {
  if (!exists(file)) return []
  const source = parseSource(file)
  return source.statements
    .filter((statement) => ts.isVariableStatement(statement) && statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword))
    .flatMap((statement) =>
      statement.declarationList.declarations.map((declaration) => {
        const exportName = declaration.name.getText(source)
        let title = storyTitle(exportName)
        const init = declaration.initializer
        if (init && ts.isObjectLiteralExpression(init)) {
          const nameProp = init.properties.find((prop) => ts.isPropertyAssignment(prop) && prop.name.getText(source) === 'name')
          if (nameProp && ts.isStringLiteral(nameProp.initializer)) title = nameProp.initializer.text
        }
        return { exportName, title }
      }),
    )
}

/** Quita los colores de la terminal de un mensaje. */
const plain = (text) => text.replace(/\u001b\[[0-9;]*m/g, '')

/** Ejecuta las historias como pruebas y devuelve los resultados por archivo. */
export function runStories() {
  const dir = mkdtempSync(join(tmpdir(), 'faro-storybook-'))
  const output = join(dir, 'results.json')
  const run = spawnSync('npx', ['vitest', 'run', '--config', 'vitest.storybook.config.ts', '--reporter=json', `--outputFile=${output}`], {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, STORYBOOK_DISABLE_TELEMETRY: '1', FORCE_COLOR: '0' },
  })
  let json = null
  try {
    json = JSON.parse(readFileSync(output, 'utf8'))
  } catch {
    // Sin resultados: no ha llegado a ejecutar ninguna historia.
  }
  rmSync(dir, { recursive: true, force: true })
  const byFile = new Map()
  for (const file of json?.testResults ?? []) {
    byFile.set(
      rel(file.name),
      file.assertionResults.map((test) => ({ title: test.title, status: test.status, message: plain((test.failureMessages ?? [])[0] ?? '').split('\n').filter(Boolean).slice(0, 3).join(' ') })),
    )
    // Un archivo que no llega a cargar no tiene pruebas, pero sí un mensaje.
    if (!file.assertionResults.length && file.message) byFile.set(rel(file.name), [{ title: '(archivo)', status: 'failed', message: plain(file.message).split('\n')[0] }])
  }
  return { ran: Boolean(json), byFile, log: plain(`${run.stdout}\n${run.stderr}`).trim().split('\n').slice(-15).join('\n') }
}

/** Ejecuta npm run contrast y devuelve las parejas que no pasan (colores de la capa semantic). */
function runContrast() {
  const run = spawnSync(process.execPath, ['scripts/contrast.mjs'], { cwd: root, encoding: 'utf8' })
  const failing = [...run.stdout.matchAll(/✗ (\S+) sobre (\S+): (\S+) \(mínimo ([^)]+)\)/g)].map(([, fg, bg, ratio, min]) => ({ fg, bg, ratio, min }))
  return { ok: run.status === 0, failing, output: `${run.stdout}${run.stderr}`.trim() }
}

/** Los componentes cuyos tokens apuntan a un color semántico (semantic.color.<ruta>). */
function componentsUsing(semanticColor) {
  const { all } = loadTokens()
  const target = `{semantic.color.${semanticColor}}`
  const tokens = new Set(all.filter((token) => token.path[0] === 'component' && token.value === target).map((token) => token.id))
  return componentFiles()
    .map(componentName)
    .filter((name) => (contractOf(name)?.contract?.tokens ?? []).some((token) => tokens.has(token)))
}

/** Comprueba las historias de un archivo: que existan, que tengan Teclado y que todas pasen. */
function checkStories(result, owner, storiesFile, stories, label) {
  const exports = storyExports(storiesFile)
  if (!exports.length) {
    const what = owner ? 'con una historia por variante y estado y la historia Teclado' : 'con una historia de la pantalla y la historia Teclado'
    result.fail(owner, storiesFile, null, `${label} no tiene historias en Storybook: falta ${storiesFile}, ${what}.`)
    return
  }
  if (!exports.some((story) => story.exportName === 'Teclado')) result.fail(owner, storiesFile, null, `${label} no tiene la historia Teclado, que prueba el teclado, el anillo de foco y la zona táctil.`)
  const tests = stories.byFile.get(storiesFile)
  if (!stories.ran) {
    result.fail(owner, storiesFile, null, `no se han podido ejecutar las historias de Storybook. Últimas líneas:\n${stories.log}`)
    return
  }
  if (!tests) {
    result.fail(owner, storiesFile, null, `las historias de ${label} no se han ejecutado como pruebas.`)
    return
  }
  for (const test of tests) {
    if (test.status === 'passed') continue
    const kind = /toHaveNoViolations|violations/.test(test.message) ? 'el complemento de accesibilidad encuentra fallos' : 'no pasa'
    result.fail(owner, storiesFile, null, `la historia ${test.title} ${kind}: ${test.message}`)
  }
  for (const story of exports) {
    if (!tests.some((test) => test.title === story.title)) {
      result.fail(owner, storiesFile, null, `la historia ${story.exportName} no se ha ejecutado como prueba.`)
    }
  }
}

export function run({ stories = runStories() } = {}) {
  const result = createResult('accessibility', 'Accesible según docs/accesibilidad.md')

  // Contraste.
  const contrast = runContrast()
  for (const pair of contrast.failing) {
    const affected = componentsUsing(pair.fg)
    const message = `el color ${pair.fg} sobre ${pair.bg} tiene un contraste de ${pair.ratio}, y el mínimo es ${pair.min} (docs/contraste.md).`
    if (affected.length) for (const name of affected) result.fail(name, 'tokens/tokens.json', null, message)
    else result.fail(null, 'tokens/tokens.json', null, message)
  }
  if (!contrast.ok && !contrast.failing.length) result.fail(null, 'scripts/contrast.mjs', null, `npm run contrast no ha terminado bien:\n${contrast.output}`)

  // Historias de los componentes.
  for (const file of componentFiles()) {
    const name = componentName(file)
    checkStories(result, name, `src/components/${name}.stories.tsx`, stories, name)
  }

  // Historias de las pantallas.
  for (const file of screenFiles()) {
    if (EXAMPLE_SCREENS.has(file)) continue
    checkStories(result, null, file.replace(/\.tsx$/, '.stories.tsx'), stories, `La pantalla ${file}`)
  }
  return result
}
