import { describe, expect, it } from 'vitest'
import { type EvalRun, formatCost, formatDuration, formatPercent, lastPass, mostFailing, parsePrompt, stats } from './evalStats'

function run(overrides: Partial<EvalRun>): EvalRun {
  return {
    prompt: '03-cancelar-cita',
    run: 1,
    model: 'modelo-a',
    passed: false,
    checklistPassed: [],
    durationSeconds: 60,
    costUsd: 1,
    humanReviewed: true,
    ...overrides,
  }
}

describe('stats', () => {
  it('solo cuenta los intentos revisados', () => {
    const s = stats([run({ passed: true }), run({ humanReviewed: false, passed: true })])
    expect(s.reviewed).toBe(1)
    expect(s.passed).toBe(1)
  })

  it('sin intentos revisados, no da ninguna cuenta', () => {
    const s = stats([run({ humanReviewed: false })])
    expect(s).toMatchObject({ reviewed: 0, meanSeconds: null, meanCost: null, costPerPass: null, consistency: null, models: [] })
  })

  it('calcula las medias, el coste por acierto y la consistencia', () => {
    const s = stats([
      run({ passed: true, durationSeconds: 60, costUsd: 1 }),
      run({ passed: true, durationSeconds: 120, costUsd: 2 }),
      run({ passed: false, durationSeconds: 90, costUsd: 3 }),
    ])
    expect(s.meanSeconds).toBe(90)
    expect(s.meanCost).toBe(2)
    expect(s.costPerPass).toBe(3)
    expect(s.consistency).toBeCloseTo(2 / 3)
  })

  it('si no acierta ninguno, el coste por acierto es infinito', () => {
    expect(stats([run({}), run({})]).costPerPass).toBe(Infinity)
  })

  it('ordena los modelos del más barato al más caro', () => {
    const s = stats([run({ model: 'caro', costUsd: 2 }), run({ model: 'barato', costUsd: 0.5, passed: true })])
    expect(s.models.map((m) => m.model)).toEqual(['barato', 'caro'])
    expect(s.models[0]).toMatchObject({ reviewed: 1, passed: 1, meanCost: 0.5 })
  })
})

describe('mostFailing', () => {
  const checklist = [1, 2, 3].map((number) => ({ number, text: `Punto ${number}` }))

  it('suma los fallos de los dos bloques y devuelve los empates', () => {
    const top = mostFailing(checklist, [run({ checklistPassed: [3] })], [run({ checklistPassed: [2, 3] })])
    expect(top).toEqual([{ point: checklist[0], before: 1, after: 1 }])
    const tie = mostFailing(checklist, [run({ checklistPassed: [3] })], [])
    expect(tie.map((item) => item.point.number)).toEqual([1, 2])
  })

  it('no cuenta los intentos sin revisar', () => {
    expect(mostFailing(checklist, [run({ humanReviewed: false })], [])).toEqual([])
  })

  it('si no falla ningún punto, no devuelve ninguno', () => {
    expect(mostFailing(checklist, [run({ checklistPassed: [1, 2, 3] })], [])).toEqual([])
  })
})

describe('parsePrompt', () => {
  it('lee el título y los puntos del checklist', () => {
    const md = '# 03 · Cancelar una cita\n\n## Checklist\n\n| # | Punto | Se comprueba contra |\n|---|---|---|\n| 1 | Usa `Button`. | `contracts/button.json` |\n| 2 | Sin radio. | tokens |\n'
    expect(parsePrompt(md)).toEqual({
      title: '03 · Cancelar una cita',
      checklist: [
        { number: 1, text: 'Usa `Button`.' },
        { number: 2, text: 'Sin radio.' },
      ],
    })
  })
})

describe('formatos', () => {
  it('escribe el tiempo, el coste y el porcentaje en español', () => {
    expect(formatDuration(82.6)).toBe('1 min 23 s')
    expect(formatDuration(45)).toBe('45 s')
    expect(formatCost(0.79138)).toBe('0,79 $')
    expect(formatCost(Infinity)).toBe('∞')
    expect(formatPercent(1)).toBe('100 %')
  })
})

describe('lastPass', () => {
  it('se queda con los últimos intentos revisados de cada encargo', () => {
    const runs = [
      ...[1, 2, 3, 4].map((n) => run({ run: n })),
      run({ run: 5, humanReviewed: false }),
      run({ run: 6 }),
      run({ prompt: '02-perfil', run: 1 }),
    ]
    expect(lastPass(runs, 2).map((r) => `${r.prompt}-${r.run}`)).toEqual(['03-cancelar-cita-4', '03-cancelar-cita-6', '02-perfil-1'])
    expect(lastPass(runs, 2, '02-perfil')).toHaveLength(1)
  })
})
