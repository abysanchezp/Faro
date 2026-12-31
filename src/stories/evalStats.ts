// Cuentas de la página Datos/Evals de Storybook, sobre evals/resultados.json.
// Las mismas que explica «Cómo se calcula cada columna» de evals/resultados.md.
// Solo cuentan los intentos revisados por una persona (humanReviewed: true).

export interface EvalRun {
  prompt: string
  run: number
  model: string
  passed: boolean
  checklistPassed: number[]
  durationSeconds: number
  costUsd: number
  humanReviewed: boolean
}

export interface EvalBlock {
  branch: string
  runs: EvalRun[]
}

export interface EvalResults {
  runsPerPrompt: number
  prompts: string[]
  before: EvalBlock
  after: EvalBlock
}

export type BlockName = 'before' | 'after'

export interface ChecklistPoint {
  number: number
  text: string
}

export interface PromptFile {
  title: string
  checklist: ChecklistPoint[]
}

export interface ModelStats {
  model: string
  reviewed: number
  passed: number
  meanCost: number
}

export interface Stats {
  /** Intentos revisados. */
  reviewed: number
  /** Intentos revisados que aciertan. */
  passed: number
  /** Media de durationSeconds; null si no hay revisados. */
  meanSeconds: number | null
  /** Media de costUsd; null si no hay revisados. */
  meanCost: number | null
  /** Coste total entre aciertos; Infinity si no acierta ninguno; null si no hay revisados. */
  costPerPass: number | null
  /** Intentos que dan el resultado de la mayoría, entre revisados (de 0 a 1); null si no hay revisados. */
  consistency: number | null
  /** Un elemento por modelo, del más barato al más caro (coste medio). */
  models: ModelStats[]
}

export function reviewedRuns(runs: EvalRun[], prompt?: string): EvalRun[] {
  return runs.filter((run) => run.humanReviewed && (prompt === undefined || run.prompt === prompt))
}

/**
 * La última pasada de cada encargo: sus últimos runsPerPrompt intentos revisados, por número de intento.
 * Si un encargo se vuelve a pasar (intentos 6 a 10), solo cuenta la pasada nueva, como en npm run checks.
 */
export function lastPass(runs: EvalRun[], runsPerPrompt: number, prompt?: string): EvalRun[] {
  const byPrompt = new Map<string, EvalRun[]>()
  for (const run of reviewedRuns(runs, prompt)) byPrompt.set(run.prompt, [...(byPrompt.get(run.prompt) ?? []), run])
  return [...byPrompt.values()].flatMap((list) => [...list].sort((a, b) => a.run - b.run).slice(-runsPerPrompt))
}

function mean(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length
}

/** Las cuentas de un grupo de intentos. Solo usa los revisados. */
export function stats(runs: EvalRun[]): Stats {
  const reviewed = runs.filter((run) => run.humanReviewed)
  const passed = reviewed.filter((run) => run.passed).length
  if (reviewed.length === 0) {
    return { reviewed: 0, passed: 0, meanSeconds: null, meanCost: null, costPerPass: null, consistency: null, models: [] }
  }
  const totalCost = reviewed.reduce((sum, run) => sum + run.costUsd, 0)
  const majority = Math.max(passed, reviewed.length - passed)

  const byModel = new Map<string, EvalRun[]>()
  for (const run of reviewed) byModel.set(run.model, [...(byModel.get(run.model) ?? []), run])
  const models = [...byModel].map(([model, modelRuns]) => ({
    model,
    reviewed: modelRuns.length,
    passed: modelRuns.filter((run) => run.passed).length,
    meanCost: mean(modelRuns.map((run) => run.costUsd)),
  }))
  models.sort((a, b) => a.meanCost - b.meanCost)

  return {
    reviewed: reviewed.length,
    passed,
    meanSeconds: mean(reviewed.map((run) => run.durationSeconds)),
    meanCost: totalCost / reviewed.length,
    costPerPass: passed === 0 ? Infinity : totalCost / passed,
    consistency: majority / reviewed.length,
    models,
  }
}

export interface FailingPoint {
  point: ChecklistPoint
  before: number
  after: number
}

/**
 * Los puntos del checklist que más fallan en un encargo, sumando los dos bloques.
 * Devuelve varios si empatan, y ninguno si no hay revisados o no falla ninguno.
 */
export function mostFailing(checklist: ChecklistPoint[], before: EvalRun[], after: EvalRun[]): FailingPoint[] {
  const fails = (runs: EvalRun[], point: number) =>
    runs.filter((run) => run.humanReviewed && !run.checklistPassed.includes(point)).length
  const counted = checklist.map((point) => ({ point, before: fails(before, point.number), after: fails(after, point.number) }))
  const top = Math.max(0, ...counted.map((item) => item.before + item.after))
  return top === 0 ? [] : counted.filter((item) => item.before + item.after === top)
}

/** Título y checklist de un encargo, leídos de su archivo evals/prompts/<encargo>.md. */
export function parsePrompt(markdown: string): PromptFile {
  const title = markdown.match(/^# (.+)$/m)?.[1].trim() ?? ''
  const section = markdown.split(/^## Checklist\s*$/m)[1] ?? ''
  const checklist = [...section.matchAll(/^\| (\d+) \| (.+?) \| .+ \|$/gm)].map((row) => ({
    number: Number(row[1]),
    text: row[2].trim(),
  }))
  return { title, checklist }
}

export function formatDuration(seconds: number) {
  const rounded = Math.round(seconds)
  const minutes = Math.floor(rounded / 60)
  const rest = rounded % 60
  return minutes === 0 ? `${rest} s` : `${minutes} min ${rest} s`
}

export function formatCost(usd: number) {
  if (!Number.isFinite(usd)) return '∞'
  return `${usd.toFixed(2).replace('.', ',')} $`
}

export function formatPercent(ratio: number) {
  return `${Math.round(ratio * 100)} %`
}
