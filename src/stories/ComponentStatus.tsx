import { useId, type ReactNode } from 'react'
import { Badge, type BadgeProps } from '@/components'

// Piezas de la página Datos/Estado de componentes de Storybook. Leen la última entrada de
// metrics/metrics.json, que escribe npm run checks, sin copiar nada: si cambia, cambia la página.
// Se carga con import.meta.glob para que la página no rompa la compilación si el archivo no existe.

type State = 'draft' | 'beta' | 'stable' | 'deprecated'

interface Criterion {
  /** true si se cumple, false si no y null si no cuenta (el criterio 5, sin evals que lo usen). */
  ok: boolean | null
  /** Qué falta para cumplirlo, en español. */
  missing: string[]
}

interface ComponentEntry {
  state: State
  criteria: Record<string, Criterion>
  figma: Criterion
  evals: string[]
}

interface MetricsEntry {
  date: string
  commit: string | null
  checks: Record<string, { passed: boolean; errors: number }>
  states: Record<State, number>
  components: Record<string, ComponentEntry>
}

interface Metrics {
  history: MetricsEntry[]
}

const metricsFiles = import.meta.glob<Metrics>('../../metrics/metrics.json', { eager: true, import: 'default' })
const latest: MetricsEntry | undefined = Object.values(metricsFiles)[0]?.history.at(-1)

const CRITERIA = [
  { id: '1', label: 'Contrato' },
  { id: '2', label: 'Historias y pruebas' },
  { id: '3', label: 'Solo tokens' },
  { id: '4', label: 'Accesibilidad' },
  { id: '5', label: 'Evals' },
]

const STATE_COLOR: Record<State, BadgeProps['color']> = { draft: 'warning', beta: 'info', stable: 'success', deprecated: 'neutral' }

const STATE_NEXT: Record<State, string> = {
  draft: 'Para llegar a beta falta:',
  beta: 'Para llegar a stable falta:',
  stable: 'Cumple todos los criterios y está al día en Figma.',
  deprecated: 'Una persona ha decidido que ya no se usa en nada nuevo.',
}

const cellClass = 'border-solid border-width-default border-border-neutral px-space-sm py-space-xs text-left align-middle'

/**
 * Un contenido con una explicación que aparece al pasar el ratón o al llegar con el teclado.
 * El disparador es un botón para que se pueda enfocar con Tab, y la explicación es su descripción
 * accesible (aria-describedby): el lector de pantalla la lee sin tener que abrirla.
 */
function WithTooltip({
  trigger,
  label,
  heading,
  items,
  align = 'start',
}: {
  trigger: ReactNode
  label: string
  heading: string
  items: string[]
  /** start: la explicación se abre hacia la derecha; end, hacia la izquierda (en las últimas columnas). */
  align?: 'start' | 'end'
}) {
  const id = useId()
  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        aria-label={label}
        aria-describedby={id}
        className="inline-flex min-h-space-xl min-w-space-xl items-center justify-center rounded-radius-sm focus-visible:focus-ring"
      >
        {trigger}
      </button>
      <span
        role="tooltip"
        id={id}
        className={`invisible absolute top-full ${align === 'end' ? 'right-0' : 'left-0'} z-10 mt-space-2xs flex w-max max-w-size-container-sm flex-col gap-space-2xs rounded-radius-md bg-background-neutral-inverted p-space-sm text-body text-text-neutral-inverted shadow-elevation-md group-focus-within:visible group-hover:visible`}
      >
        <span>{heading}</span>
        {items.length > 0 && (
          <ul className="flex list-disc flex-col gap-space-2xs pl-space-md">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </span>
    </span>
  )
}

function Mark({ criterion, name, label, align }: { criterion: Criterion; name: string; label: string; align: 'start' | 'end' }) {
  const text = criterion.ok === null ? 'No cuenta' : criterion.ok ? 'Cumple' : 'No cumple'
  const symbol = criterion.ok === null ? '—' : criterion.ok ? '✅' : '❌'
  const heading = criterion.ok === null ? 'No cuenta:' : criterion.ok ? 'Cumple.' : 'Falta:'
  return (
    <WithTooltip
      trigger={<span aria-hidden="true">{symbol}</span>}
      label={`${name}, ${label}: ${text}`}
      heading={heading}
      items={criterion.ok ? [] : criterion.missing}
      align={align}
    />
  )
}

/** Todo lo que le falta a un componente para su siguiente estado. */
function missingForNext(component: ComponentEntry) {
  if (component.state === 'draft') {
    return CRITERIA.flatMap(({ id, label }) => (component.criteria[id].ok === false ? component.criteria[id].missing.map((item) => `${label}: ${item}`) : []))
  }
  if (component.state === 'beta') return component.figma.missing.map((item) => `Figma: ${item}`)
  return []
}

/** La tabla: una fila por componente, con su estado, un ✅ o ❌ por criterio y por Figma. */
export function ComponentStatusTable() {
  if (!latest) {
    return <p className="text-body text-text-neutral-subtle">Todavía no hay <code>metrics/metrics.json</code>: ejecuta <code>npm run checks</code>.</p>
  }
  return (
    <div className="flex flex-col gap-space-md">
      <p className="text-body text-text-neutral-subtle">
        Datos del {latest.date}
        {latest.commit ? `, commit ${latest.commit}` : ''}. Pasa el ratón por encima de cada casilla, o llega a ella con Tab, para ver qué falta.
      </p>
      <div className="pb-space-lg">
        <table className="w-full border-collapse text-body text-text-neutral">
          <caption className="sr-only">Estado de cada componente y criterios del ADR-004</caption>
          <thead>
            <tr>
              <th scope="col" className={`${cellClass} text-label`}>Componente</th>
              <th scope="col" className={`${cellClass} text-label`}>Estado</th>
              {CRITERIA.map(({ id, label }) => (
                <th key={id} scope="col" className={`${cellClass} text-label`}>
                  {id}. {label}
                </th>
              ))}
              <th scope="col" className={`${cellClass} text-label`}>Figma</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(latest.components).map(([name, component]) => (
              <tr key={name}>
                <th scope="row" className={`${cellClass} text-label`}>{name}</th>
                <td className={cellClass}>
                  <WithTooltip
                    trigger={<Badge color={STATE_COLOR[component.state]}>{component.state}</Badge>}
                    label={`${name}: ${component.state}`}
                    heading={STATE_NEXT[component.state]}
                    items={missingForNext(component)}
                  />
                </td>
                {CRITERIA.map(({ id, label }, index) => (
                  <td key={id} className={cellClass}>
                    <Mark criterion={component.criteria[id]} name={name} label={label} align={index < 2 ? 'start' : 'end'} />
                  </td>
                ))}
                <td className={cellClass}>
                  <Mark criterion={component.figma} name={name} label="Figma" align="end" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** Qué checks pasan, según la última ejecución de npm run checks. */
export function ChecksSummary() {
  if (!latest) return null
  return (
    <ul className="flex flex-wrap gap-space-sm">
      {Object.entries(latest.checks).map(([name, check]) => (
        <li key={name}>
          <Badge color={check.passed ? 'success' : 'error'}>{`${name}: ${check.passed ? 'pasa' : `${check.errors} fallo(s)`}`}</Badge>
        </li>
      ))}
    </ul>
  )
}
