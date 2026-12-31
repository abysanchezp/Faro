import type { ReactNode } from 'react'
import { Badge, Card } from '@/components'
import {
  type BlockName,
  type EvalResults,
  type EvalRun,
  type PromptFile,
  type Stats,
  formatCost,
  formatDuration,
  formatPercent,
  mostFailing,
  parsePrompt,
  lastPass,
  reviewedRuns,
  stats,
} from './evalStats'

// Piezas de la página Datos/Evals de Storybook. Leen evals/resultados.json y los encargos de
// evals/prompts/, sin copiar nada: si cambian, cambia la página.
// Se cargan con import.meta.glob para que la página no rompa la compilación en las ramas de
// los intentos, que no tienen la carpeta evals/ (evals/README.md): allí dice que no hay datos.

const resultsFiles = import.meta.glob<EvalResults>('../../evals/resultados.json', { eager: true, import: 'default' })
const promptFiles = import.meta.glob<string>('../../evals/prompts/*.md', { eager: true, query: '?raw', import: 'default' })

const results: EvalResults | undefined = Object.values(resultsFiles)[0]

function promptFile(prompt: string): PromptFile {
  const markdown = promptFiles[`../../evals/prompts/${prompt}.md`]
  return markdown ? parsePrompt(markdown) : { title: prompt, checklist: [] }
}

const blocks: { name: BlockName; label: string }[] = [
  { name: 'before', label: 'Antes' },
  { name: 'after', label: 'Después' },
]

/** Texto con `código` entre comillas invertidas, como en los encargos. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, index) =>
        part.startsWith('`') && part.endsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : part,
      )}
    </>
  )
}

function NoData() {
  return <p className="text-body text-text-neutral-subtle">En esta rama no está <code>evals/resultados.json</code>.</p>
}

/** Una casilla por intento: los que aciertan, los que fallan y los que faltan por pasar o revisar. */
function AttemptBar({ passed, failed, total }: { passed: number; failed: number; total: number }) {
  const cells = Array.from({ length: total }, (_, index) =>
    index < passed ? 'passed' : index < passed + failed ? 'failed' : 'pending',
  )
  const styles = {
    passed: 'bg-background-success',
    failed: 'bg-background-error-subtle border-solid border-width-default border-border-error',
    pending: 'border-dashed border-width-default border-border-neutral-strong',
  }
  return (
    <div aria-hidden="true" className="flex w-full gap-space-2xs">
      {cells.map((cell, index) => (
        <span key={index} className={`h-space-lg flex-1 rounded-radius-sm ${styles[cell]}`} />
      ))}
    </div>
  )
}

function BlockBar({ label, runs, total }: { label: string; runs: EvalRun[]; total: number }) {
  const s = stats(runs)
  return (
    <div className="flex flex-col gap-space-xs">
      <div className="flex flex-wrap items-center justify-between gap-space-sm">
        <span className="text-label text-text-neutral">{label}</span>
        {s.reviewed === 0 ? (
          <Badge color="neutral">Sin intentos revisados</Badge>
        ) : (
          <span className="text-body text-text-neutral">
            Aciertan {s.passed} de {total}
          </span>
        )}
      </div>
      <AttemptBar passed={s.passed} failed={s.reviewed - s.passed} total={total} />
      <p className="text-body text-text-neutral-subtle">
        {s.reviewed === 0
          ? `Todavía no se ha pasado ni revisado ninguno de los ${total} intentos.`
          : `${s.reviewed} de ${total} intentos pasados y revisados.`}
      </p>
    </div>
  )
}

function Cell({ children, header = false }: { children: ReactNode; header?: boolean }) {
  const className = 'border-solid border-width-default border-border-neutral px-space-sm py-space-xs text-left align-top'
  return header ? (
    <th scope="row" className={`${className} text-label`}>
      {children}
    </th>
  ) : (
    <td className={className}>{children}</td>
  )
}

function Models({ s }: { s: Stats }) {
  if (s.models.length === 0) return <>—</>
  if (s.models.length === 1) return <>Solo hay un modelo: {s.models[0].model}.</>
  const [cheapest, ...others] = s.models
  return (
    <ul className="flex flex-col gap-space-2xs">
      <li>
        Más barato: {cheapest.model}, acierta {cheapest.passed} de {cheapest.reviewed}, {formatCost(cheapest.meanCost)} de media.
      </li>
      {others.map((model) => (
        <li key={model.model}>
          {model.model}: acierta {model.passed} de {model.reviewed}, {formatCost(model.meanCost)} de media (
          {formatCost(model.meanCost - cheapest.meanCost)} más por intento).
        </li>
      ))}
    </ul>
  )
}

/** Tabla de cuentas de los dos bloques, con una columna por bloque. */
function StatsTable({ caption, before, after, total }: { caption: string; before: EvalRun[]; after: EvalRun[]; total: number }) {
  const columns = [stats(before), stats(after)]
  const rows: { label: string; value: (s: Stats) => ReactNode }[] = [
    { label: 'Aciertan', value: (s) => `${s.passed} de ${total}` },
    { label: 'Revisados', value: (s) => `${s.reviewed} de ${total}` },
    { label: 'Tiempo medio', value: (s) => (s.meanSeconds === null ? '—' : formatDuration(s.meanSeconds)) },
    { label: 'Coste medio', value: (s) => (s.meanCost === null ? '—' : formatCost(s.meanCost)) },
    { label: 'Coste por intento que acierta', value: (s) => (s.costPerPass === null ? '—' : formatCost(s.costPerPass)) },
    { label: 'Consistencia', value: (s) => (s.consistency === null ? '—' : formatPercent(s.consistency)) },
    { label: 'Modelo más barato', value: (s) => <Models s={s} /> },
  ]
  return (
    <div className="overflow-x-auto">
      <table className="w-full table-fixed border-collapse text-body text-text-neutral">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <td className="border-solid border-width-default border-border-neutral px-space-sm py-space-xs" />
            {blocks.map((block) => (
              <th key={block.name} scope="col" className="border-solid border-width-default border-border-neutral px-space-sm py-space-xs text-left text-label">
                {block.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <Cell header>{row.label}</Cell>
              {columns.map((s, index) => (
                <Cell key={index}>{row.value(s)}</Cell>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function FailingPoints({ prompt, before, after }: { prompt: string; before: EvalRun[]; after: EvalRun[] }) {
  const { checklist } = promptFile(prompt)
  const reviewed = reviewedRuns(before).length + reviewedRuns(after).length
  if (reviewed === 0) return <p className="text-body text-text-neutral-subtle">Todavía no hay intentos revisados.</p>
  const top = mostFailing(checklist, before, after)
  if (top.length === 0) return <p className="text-body text-text-neutral">Ningún punto del checklist falla.</p>
  return (
    <ul className="flex flex-col gap-space-xs">
      {top.map(({ point, before: failsBefore, after: failsAfter }) => (
        <li key={point.number} className="flex flex-col gap-space-2xs">
          <span className="text-body text-text-neutral">
            Punto {point.number}: <Inline text={point.text} />
          </span>
          <span className="text-body text-text-neutral-subtle">
            Falla en {failsBefore} de {reviewedRuns(before).length} intentos de antes y en {failsAfter} de {reviewedRuns(after).length} de después.
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Una tarjeta por encargo de resultados.json, también los que no se han pasado. */
export function EvalPrompts() {
  if (!results) return <NoData />
  const total = results.runsPerPrompt
  return (
    <div className="flex flex-col gap-space-lg">
      {results.prompts.map((prompt) => {
        const before = lastPass(results.before.runs, total, prompt)
        const after = lastPass(results.after.runs, total, prompt)
        return (
          <Card key={prompt} heading={promptFile(prompt).title} headingLevel={3} description={`evals/prompts/${prompt}.md`}>
            <div className="flex flex-col gap-space-lg">
              <div className="flex flex-col gap-space-md">
                <BlockBar label={`Antes (rama ${results.before.branch})`} runs={before} total={total} />
                <BlockBar label={`Después (rama ${results.after.branch})`} runs={after} total={total} />
              </div>
              <StatsTable caption={`Cuentas de ${prompt}`} before={before} after={after} total={total} />
              <div className="flex flex-col gap-space-xs">
                <h4 className="text-label text-text-neutral">Punto del checklist que más falla</h4>
                <FailingPoints prompt={prompt} before={before} after={after} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}

/** Las cuentas de cada bloque sumando todos los encargos. */
export function EvalTotals() {
  if (!results) return <NoData />
  const before = lastPass(results.before.runs, results.runsPerPrompt).filter((run) => results.prompts.includes(run.prompt))
  const after = lastPass(results.after.runs, results.runsPerPrompt).filter((run) => results.prompts.includes(run.prompt))
  return (
    <StatsTable caption="Total de cada bloque" before={before} after={after} total={results.runsPerPrompt * results.prompts.length} />
  )
}

/** Qué significa cada casilla de las barras. */
export function EvalLegend() {
  const items = [
    { label: 'Acierta', className: 'bg-background-success' },
    { label: 'Falla', className: 'bg-background-error-subtle border-solid border-width-default border-border-error' },
    { label: 'Sin pasar o sin revisar', className: 'border-dashed border-width-default border-border-neutral-strong' },
  ]
  return (
    <ul className="flex flex-wrap gap-space-md">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-space-xs text-body text-text-neutral">
          <span aria-hidden="true" className={`size-space-lg rounded-radius-sm ${item.className}`} />
          {item.label}
        </li>
      ))}
    </ul>
  )
}
