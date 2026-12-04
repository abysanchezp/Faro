import {
  type DtcgColor,
  type DtcgDimension,
  colorLabel,
  cssColor,
  cssDimension,
  entries,
  primitive,
  pxLabel,
  sans,
  subgroups,
} from './tokenUtils'
import { Name, Row, Value } from './TokenParts'

// Piezas visuales de la página Fundamentos/Primitivos de Storybook.
// Todo se lee de tokens/tokens.json: aquí no hay ningún valor copiado.

export function ColorPalettes() {
  return (
    <div className="flex flex-col gap-8">
      {entries<DtcgColor>(primitive.color).map(([name, token]) => (
        <section key={name}>
          <h3 className="mb-2 text-base font-semibold">
            <code>color.{name}</code>
          </h3>
          <div className="flex w-32 flex-col gap-1">
            <div
              className="h-14 rounded-md border border-black/10"
              style={{ background: cssColor(token.$value) }}
              title={colorLabel(token.$value)}
            />
            <Value>{token.$value.hex}</Value>
            <Value>{colorLabel(token.$value)}</Value>
          </div>
        </section>
      ))}
      {subgroups(primitive.color).map(([paletteName, palette]) => {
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
