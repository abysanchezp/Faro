import type { ReactNode } from 'react'
import tokens from '../../tokens/tokens.json'

// Piezas visuales de la página Fundamentos/Primitivos de Storybook.
// Todo se lee de tokens/tokens.json: aquí no hay ningún valor copiado.

interface DtcgDimension {
  value: number
  unit: 'px' | 'rem'
}

interface DtcgColor {
  colorSpace: 'oklch' | 'srgb'
  components: number[]
  alpha: number
  hex: string
}

interface Token<T> {
  $value: T
  $description?: string
}

type Group<T> = Record<string, Token<T> | string | undefined>

const primitive = tokens.primitive

// Las muestras de texto usan la familia sans de los tokens, no la letra de Storybook.
const sans = primitive['font-family'].sans.$value.join(', ')

/** Devuelve los tokens de un grupo (sin $type ni $description), en orden numérico si los nombres son números. */
function entries<T>(group: object): [string, Token<T>][] {
  const list = Object.entries(group as Group<T>).filter(
    (entry): entry is [string, Token<T>] => !entry[0].startsWith('$'),
  )
  const isNumber = (name: string) => /^\d+$/.test(name)
  return [
    ...list.filter(([name]) => isNumber(name)).sort(([a], [b]) => Number(a) - Number(b)),
    ...list.filter(([name]) => !isNumber(name)),
  ]
}

function cssDimension({ value, unit }: DtcgDimension) {
  return `${value}${unit}`
}

function pxLabel({ value, unit }: DtcgDimension) {
  return unit === 'rem' ? `${value}rem · ${value * 16}px` : `${value}px`
}

function cssColor({ colorSpace, components, alpha }: DtcgColor) {
  const [a, b, c] = components
  return colorSpace === 'oklch' ? `oklch(${a} ${b} ${c} / ${alpha})` : `rgb(${a * 255} ${b * 255} ${c * 255} / ${alpha})`
}

function colorLabel(color: DtcgColor) {
  if (color.colorSpace === 'oklch') {
    const [l, c, h] = color.components
    return `oklch(${l} ${c} ${h})`
  }
  return `${color.hex} · ${Math.round(color.alpha * 100)} %`
}

function Name({ children }: { children: ReactNode }) {
  return <code className="text-sm font-semibold text-gray-900">{children}</code>
}

function Value({ children }: { children: ReactNode }) {
  return <span className="text-xs text-gray-600">{children}</span>
}

function Row({ name, value, children }: { name: string; value: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-b border-gray-100 py-2">
      <div className="flex w-40 shrink-0 flex-col">
        <Name>{name}</Name>
        <Value>{value}</Value>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

export function ColorPalettes() {
  return (
    <div className="flex flex-col gap-8">
      {entries<never>(primitive.color).map(([paletteName]) => {
        const palette = (primitive.color as unknown as Record<string, object>)[paletteName]
        return (
          <section key={paletteName}>
            <h3 className="mb-2 text-base font-semibold">
              <code>color.{paletteName}</code>
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11">
              {entries<DtcgColor>(palette).map(([step, token]) => (
                <div key={step} className="flex flex-col gap-1">
                  <div
                    className="h-14 rounded-md border border-black/5"
                    style={{ background: cssColor(token.$value) }}
                    title={colorLabel(token.$value)}
                  />
                  <Name>{step}</Name>
                  <Value>{token.$value.hex}</Value>
                  <Value>{colorLabel(token.$value)}</Value>
                </div>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export function SpacingScale() {
  return (
    <div>
      {entries<DtcgDimension>(primitive.spacing).map(([name, token]) => (
        <Row key={name} name={`spacing.${name}`} value={pxLabel(token.$value)}>
          <div className="h-4 rounded-sm bg-blue-500" style={{ width: cssDimension(token.$value) }} />
        </Row>
      ))}
    </div>
  )
}

export function RadiusScale() {
  return (
    <div className="flex flex-wrap gap-6">
      {entries<DtcgDimension>(primitive.radius).map(([name, token]) => (
        <div key={name} className="flex w-24 flex-col items-center gap-1 text-center">
          <div
            className="size-20 border-2 border-blue-600 bg-blue-100"
            style={{ borderRadius: cssDimension(token.$value) }}
          />
          <Name>radius.{name}</Name>
          <Value>{pxLabel(token.$value)}</Value>
        </div>
      ))}
    </div>
  )
}

export function BorderWidthScale() {
  return (
    <div className="flex flex-wrap gap-6">
      {entries<DtcgDimension>(primitive['border-width']).map(([name, token]) => (
        <div key={name} className="flex w-24 flex-col items-center gap-1 text-center">
          <div
            className="size-20 rounded-md border-solid border-gray-900 bg-gray-100"
            style={{ borderWidth: cssDimension(token.$value) }}
          />
          <Name>border-width.{name}</Name>
          <Value>{pxLabel(token.$value)}</Value>
        </div>
      ))}
    </div>
  )
}

export function FontFamilies() {
  return (
    <div>
      {entries<string[]>(primitive['font-family']).map(([name, token]) => (
        <Row key={name} name={`font-family.${name}`} value={token.$value[0]}>
          <p style={{ fontFamily: token.$value.join(', '), fontSize: '1.5rem' }}>
            Entrena hoy 35 minutos · 0123456789
          </p>
          <Value>{token.$value.join(', ')}</Value>
        </Row>
      ))}
    </div>
  )
}

export function FontSizeScale() {
  return (
    <div>
      {entries<DtcgDimension>(primitive['font-size']).map(([name, token]) => (
        <Row key={name} name={`font-size.${name}`} value={pxLabel(token.$value)}>
          <p className="truncate" style={{ fontFamily: sans, fontSize: cssDimension(token.$value), lineHeight: 1.2 }}>
            Faro
          </p>
        </Row>
      ))}
    </div>
  )
}

export function FontWeightScale() {
  return (
    <div>
      {entries<number>(primitive['font-weight']).map(([name, token]) => (
        <Row key={name} name={`font-weight.${name}`} value={String(token.$value)}>
          <p style={{ fontFamily: sans, fontWeight: token.$value, fontSize: '1.5rem' }}>
            Entrena hoy 35 minutos
          </p>
        </Row>
      ))}
    </div>
  )
}

export function LineHeightScale() {
  return (
    <div>
      {entries<DtcgDimension>(primitive['line-height']).map(([name, token]) => (
        <Row key={name} name={`line-height.${name}`} value={pxLabel(token.$value)}>
          <p
            className="max-w-md bg-blue-50"
            style={{
              fontFamily: sans,
              fontSize: '1rem',
              lineHeight: cssDimension(token.$value),
              backgroundImage: `linear-gradient(to bottom, transparent calc(100% - 1px), var(--color-blue-200) 1px)`,
              backgroundSize: `100% ${cssDimension(token.$value)}`,
            }}
          >
            Sentadillas, zancadas y puente de glúteo para cuidar la densidad de los huesos.
          </p>
        </Row>
      ))}
    </div>
  )
}

const shadow = primitive.shadow
const sampleOffset = shadow.offset['200'].$value as DtcgDimension
const sampleBlur = shadow.blur['800'].$value as DtcgDimension
const sampleColor = shadow.color['25'].$value as DtcgColor

function ShadowSample({ offset, blur, color }: { offset?: DtcgDimension; blur?: DtcgDimension; color?: DtcgColor }) {
  const boxShadow = `0 ${cssDimension(offset ?? sampleOffset)} ${cssDimension(blur ?? sampleBlur)} ${cssColor(color ?? sampleColor)}`
  return <div className="size-20 rounded-lg bg-white" style={{ boxShadow }} />
}

export function ShadowPieces() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-gray-600">
        Cada muestra combina una pieza con estas dos por defecto: offset.200, blur.800 y color.25.
      </p>
      {(['offset', 'blur', 'color'] as const).map((piece) => (
        <section key={piece}>
          <h3 className="mb-3 text-base font-semibold">
            <code>shadow.{piece}</code>
          </h3>
          <div className="flex flex-wrap gap-8">
            {piece === 'color'
              ? entries<DtcgColor>(shadow.color).map(([name, token]) => (
                  <div key={name} className="flex w-24 flex-col items-center gap-2 text-center">
                    <ShadowSample color={token.$value} />
                    <Name>{name}</Name>
                    <Value>{colorLabel(token.$value)}</Value>
                  </div>
                ))
              : entries<DtcgDimension>(shadow[piece]).map(([name, token]) => (
                  <div key={name} className="flex w-24 flex-col items-center gap-2 text-center">
                    <ShadowSample {...{ [piece]: token.$value }} />
                    <Name>{name}</Name>
                    <Value>{pxLabel(token.$value)}</Value>
                  </div>
                ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export function Breakpoints() {
  const list = entries<DtcgDimension>(primitive.breakpoint)
  const widest = Math.max(...list.map(([, token]) => token.$value.value))
  return (
    <div>
      {list.map(([name, token]) => (
        <Row key={name} name={`breakpoint.${name}`} value={pxLabel(token.$value)}>
          <div
            className="flex h-6 items-center justify-end rounded-sm bg-gray-200 pr-2 text-xs text-gray-700"
            style={{ width: `${(token.$value.value / widest) * 100}%` }}
          >
            desde {token.$value.value}px
          </div>
        </Row>
      ))}
    </div>
  )
}
