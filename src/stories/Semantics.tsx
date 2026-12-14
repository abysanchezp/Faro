import { IconHeartbeat } from '@tabler/icons-react'
import type { CSSProperties, ReactNode } from 'react'
import {
  type DtcgColor,
  type DtcgDimension,
  type DtcgShadow,
  type Token,
  aliasPath,
  contrast,
  cssColor,
  cssDimension,
  entries,
  flatten,
  flattenTyped,
  pxLabel,
  resolve,
  sans,
  tokens,
} from './tokenUtils'
import { Name, Row, TwClass, Value } from './TokenParts'

// Piezas visuales de la página Fundamentos/Semánticos de Storybook.
// Cada muestra lee su token de tokens/tokens.json y sigue su alias hasta el primitivo.

const semantic = tokens.semantic
const color = semantic.color

/** Texto «→ color.brand.600»: el primitivo al que apunta un token. */
function target(value: unknown) {
  return `→ ${(aliasPath(value) ?? '').replace(/^primitive\./, '')}`
}

function colorOf(path: string): DtcgColor {
  return resolve<DtcgColor>(`{semantic.color.${path}}`)
}

/** Fondo sobre el que se usa un texto o un icono de un rol y modificador dados. */
function backgroundFor(role: string, modifier: string) {
  if (modifier === 'inverted') return role === 'neutral' ? 'background.neutral.inverted' : `background.${role}.default`
  if (modifier === 'disabled') return 'background.neutral.disabled'
  return 'background.neutral.default'
}

/** Fondo suave de un rol: background.{rol}.subtle, o .subtle.default si el suave tiene estados. */
function subtleBackground(role: string) {
  const subtle = (color.background as unknown as Record<string, Record<string, object>>)[role]?.subtle
  return subtle && !('$value' in subtle) ? `background.${role}.subtle.default` : `background.${role}.subtle`
}

/** Texto que se usa sobre un fondo de un rol y modificador dados. */
function textFor(role: string, modifier: string) {
  if (role === 'neutral') return modifier === 'inverted' ? 'text.neutral.inverted' : modifier === 'disabled' ? 'text.neutral.disabled' : 'text.neutral.default'
  return modifier === 'subtle' ? `text.${role}.default` : `text.${role}.inverted`
}

function Ratio({ value, min }: { value: number; min: number }) {
  const ok = value >= min
  return (
    <span className={`text-xs font-semibold ${ok ? 'text-green-800' : 'text-red-700'}`}>
      {value.toFixed(2).replace('.', ',')} a 1 {ok ? '✓' : '✗'}
    </span>
  )
}

function Swatch({
  path,
  token,
  background,
  foreground,
  children,
  min,
}: {
  path: string
  token: Token<string>
  background: string
  foreground: string
  children: ReactNode
  min?: number
}) {
  const bg = colorOf(background)
  const fg = colorOf(foreground)
  return (
    <div className="flex flex-col gap-1">
      <div
        className="flex h-20 items-center justify-center gap-2 rounded-lg border border-black/5 px-3 text-center"
        style={{ background: cssColor(bg), color: cssColor(fg), fontFamily: sans }}
      >
        {children}
      </div>
      <Name>color.{path}</Name>
      <Value>{target(token.$value)}</Value>
      <TwClass path={`semantic.color.${path}`} />
      <span className="flex flex-wrap items-center gap-1 text-xs text-gray-600">
        sobre {background}:
        {min ? <Ratio value={contrast(bg, fg)} min={min} /> : <span>sin mínimo</span>}
      </span>
    </div>
  )
}

function Grid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{children}</div>
}

export function BackgroundColors() {
  return (
    <Grid>
      {flatten<string>(color.background).map(([path, token]) => {
        const [role, modifier] = path.split('.')
        // La capa de detrás de un diálogo no lleva texto encima: se enseña sin pareja de contraste.
        if (role === 'overlay') {
          return (
            <Swatch key={path} path={`background.${path}`} token={token} background={`background.${path}`} foreground="text.neutral.inverted">
              <span>Capa detrás de un diálogo, sin texto encima</span>
            </Swatch>
          )
        }
        const text = textFor(role, modifier)
        const disabled = modifier === 'disabled'
        return (
          <Swatch
            key={path}
            path={`background.${path}`}
            token={token}
            background={`background.${path}`}
            foreground={text}
            min={disabled ? undefined : 4.5}
          >
            <span>Texto con color.{text}</span>
          </Swatch>
        )
      })}
    </Grid>
  )
}

function ForegroundColors({ element, sample }: { element: 'text' | 'icon'; sample: (style: CSSProperties) => ReactNode }) {
  const group = element === 'text' ? color.text : color.icon
  return (
    <Grid>
      {flatten<string>(group).flatMap(([path, token]) => {
        const [role, modifier] = path.split('.')
        const disabled = modifier === 'disabled'
        const min = disabled ? undefined : element === 'text' ? 4.5 : 3
        const backgrounds = [backgroundFor(role, modifier)]
        if (modifier === 'default' && role !== 'neutral') backgrounds.push(subtleBackground(role))
        return backgrounds.map((background) => (
          <Swatch
            key={`${path}-${background}`}
            path={`${element}.${path}`}
            token={token}
            background={background}
            foreground={`${element}.${path}`}
            min={min}
          >
            {sample({ color: cssColor(colorOf(`${element}.${path}`)) })}
          </Swatch>
        ))
      })}
    </Grid>
  )
}

export function TextColors() {
  return <ForegroundColors element="text" sample={(style) => <span style={style}>Entrena hoy 35 minutos</span>} />
}

export function IconColors() {
  return <ForegroundColors element="icon" sample={(style) => <IconHeartbeat size={32} stroke={1.75} style={style} />} />
}

export function BorderColors() {
  const width = cssDimension(resolve<DtcgDimension>(semantic['border-width'].strong.$value))
  const focusWidth = cssDimension(resolve<DtcgDimension>(semantic['border-width'].focus.$value))
  // El anillo doble, igual que la clase focus-ring: un hueco blanco, el anillo de color
  // (focus.default) y el anillo blanco (focus.inverted) por fuera.
  const focusRing = {
    outline: `${focusWidth} solid ${cssColor(colorOf('border.focus.default'))}`,
    outlineOffset: focusWidth,
    boxShadow: `0 0 0 calc(${focusWidth} * 3) ${cssColor(colorOf('border.focus.inverted'))}`,
  }
  return (
    <Grid>
      {flatten<string>(color.border).map(([path, token]) => {
        const isFocus = path.startsWith('focus')
        const value = cssColor(colorOf(`border.${path}`))
        const minimum = path === 'neutral.default' ? undefined : 3
        // El anillo blanco se comprueba sobre un fondo oscuro, que es donde hace falta.
        const background = path === 'focus.inverted' ? 'background.neutral.inverted' : 'background.neutral.default'
        const bg = colorOf(background)
        return (
          <div key={path} className="flex flex-col gap-1">
            <div className="flex h-20 items-center justify-center rounded-lg" style={{ background: cssColor(bg) }}>
              <div
                className="h-10 w-32 rounded-md"
                style={
                  isFocus
                    ? { ...focusRing, background: cssColor(colorOf('background.brand.default')) }
                    : { border: `${width} solid ${value}`, background: cssColor(bg) }
                }
              />
            </div>
            <Name>color.border.{path}</Name>
            <Value>{target(token.$value)}</Value>
            <TwClass path={`semantic.color.border.${path}`} />
            <span className="flex flex-wrap items-center gap-1 text-xs text-gray-600">
              sobre {background}:
              {minimum ? <Ratio value={contrast(bg, colorOf(`border.${path}`))} min={minimum} /> : <span>decorativo, sin mínimo</span>}
            </span>
          </div>
        )
      })}
    </Grid>
  )
}

export function TypeStyles() {
  const sizes = semantic['font-size']
  return (
    <div>
      {entries<string>(sizes).map(([style]) => {
        const size = (sizes as unknown as Record<string, Token<string>>)[style]
        const line = (semantic['line-height'] as unknown as Record<string, Token<string>>)[style]
        const weight = (semantic['font-weight'] as unknown as Record<string, Token<string>>)[style]
        const fontSize = resolve<DtcgDimension>(size.$value)
        const lineHeight = resolve<DtcgDimension>(line.$value)
        const fontWeight = resolve<number>(weight.$value)
        return (
          <div key={style} className="flex flex-col gap-3 border-b border-gray-100 py-4 md:flex-row md:items-start md:gap-6">
            <div className="flex w-72 shrink-0 flex-col gap-0.5">
              <Name>{style}</Name>
              <TwClass path={`semantic.font-size.${style}`} />
              <Value>
                font-size.{style} {target(size.$value)} · {fontSize.value * 16}px
              </Value>
              <Value>
                line-height.{style} {target(line.$value)} · {lineHeight.value * 16}px
              </Value>
              <Value>
                font-weight.{style} {target(weight.$value)} · {fontWeight}
              </Value>
            </div>
            <p
              className="min-w-0 flex-1 bg-blue-50"
              style={{
                fontFamily: sans,
                fontSize: cssDimension(fontSize),
                lineHeight: cssDimension(lineHeight),
                fontWeight,
                margin: 0,
              }}
            >
              Hoy te tocan 35 minutos de fuerza: sentadillas, zancadas y puente de glúteo
            </p>
          </div>
        )
      })}
    </div>
  )
}

function DimensionRows({ group, prefix, render }: { group: object; prefix: string; render: (value: string) => ReactNode }) {
  return (
    <div>
      {entries<string>(group).map(([name, token]) => {
        const value = resolve<DtcgDimension>(token.$value)
        return (
          <Row
            key={name}
            name={`${prefix}.${name}`}
            value={`${target(token.$value)} · ${pxLabel(value)}`}
            path={`semantic.${prefix}.${name}`}
          >
            {render(cssDimension(value))}
          </Row>
        )
      })}
    </div>
  )
}

export function SpaceScale() {
  return (
    <DimensionRows
      group={semantic.space}
      prefix="space"
      render={(value) => <div className="h-4 rounded-sm bg-blue-500" style={{ width: value }} />}
    />
  )
}

export function ControlSizes() {
  return (
    <DimensionRows
      group={semantic.size.control}
      prefix="size.control"
      render={(value) => (
        <div
          className="flex w-40 items-center justify-center rounded-md border-2 border-blue-600 bg-blue-100 text-sm"
          style={{ height: value, fontFamily: sans }}
        >
          {value}
        </div>
      )}
    />
  )
}

export function IconSizes() {
  const container = semantic.size['icon-container']
  const containerValue = resolve<DtcgDimension>(container.$value)
  return (
    <div>
      <DimensionRows
        group={semantic.size.icon}
        prefix="size.icon"
        render={(value) => <IconHeartbeat stroke={1.75} style={{ width: value, height: value }} aria-hidden="true" />}
      />
      <Row
        name="size.icon-container"
        value={`${target(container.$value)} · ${pxLabel(containerValue)}`}
        path="semantic.size.icon-container"
      >
        <div
          className="flex items-center justify-center rounded-lg bg-blue-100"
          style={{ width: cssDimension(containerValue), height: cssDimension(containerValue) }}
        >
          <IconHeartbeat stroke={1.75} style={{ width: '1.5rem', height: '1.5rem' }} aria-hidden="true" />
        </div>
      </Row>
    </div>
  )
}

export function RadiusScale() {
  return (
    <div className="flex flex-wrap gap-6">
      {entries<string>(semantic.radius).map(([name, token]) => {
        const value = resolve<DtcgDimension>(token.$value)
        return (
          <div key={name} className="flex w-28 flex-col items-center gap-1 text-center">
            <div className="size-20 border-2 border-blue-600 bg-blue-100" style={{ borderRadius: cssDimension(value) }} />
            <Name>radius.{name}</Name>
            <Value>{target(token.$value)}</Value>
            <TwClass path={`semantic.radius.${name}`} />
            <Value>{pxLabel(value)}</Value>
          </div>
        )
      })}
    </div>
  )
}

export function BorderWidths() {
  return (
    <div className="flex flex-wrap gap-6">
      {entries<string>(semantic['border-width']).map(([name, token]) => {
        const value = resolve<DtcgDimension>(token.$value)
        return (
          <div key={name} className="flex w-32 flex-col items-center gap-1 text-center">
            <div
              className="size-20 rounded-md border-solid border-gray-900 bg-gray-100"
              style={{ borderWidth: cssDimension(value) }}
            />
            <Name>border-width.{name}</Name>
            <Value>{target(token.$value)}</Value>
            <TwClass path={`semantic.border-width.${name}`} />
            <Value>{pxLabel(value)}</Value>
          </div>
        )
      })}
    </div>
  )
}

export function Elevations() {
  return (
    <div className="flex flex-wrap gap-10 bg-gray-50 p-8">
      {entries<DtcgShadow>(semantic.elevation).map(([name, token]) => {
        const piece = token.$value
        const boxShadow = [piece.offsetX, piece.offsetY, piece.blur, piece.spread]
          .map((part) => cssDimension(resolve<DtcgDimension>(part)))
          .concat(cssColor(resolve<DtcgColor>(piece.color)))
          .join(' ')
        return (
          <div key={name} className="flex w-56 flex-col gap-3">
            <div className="h-28 rounded-xl bg-white" style={{ boxShadow }} />
            <Name>elevation.{name}</Name>
            <TwClass path={`semantic.elevation.${name}`} />
            <Value>offsetY {target(piece.offsetY)}</Value>
            <Value>blur {target(piece.blur)}</Value>
            <Value>color {target(piece.color)}</Value>
            <Value>offsetX y spread {target(piece.offsetX)}</Value>
          </div>
        )
      })}
    </div>
  )
}

/** Muestra visual de un token de componente, según su tipo y la propiedad que define. */
function ComponentSample({ path, type, value }: { path: string; type?: string; value: unknown }) {
  if (type === 'color') {
    return <div className="size-10 rounded-md border border-black/10" style={{ background: cssColor(resolve<DtcgColor>(value)) }} />
  }
  if (type === 'shadow') {
    const piece = resolve<DtcgShadow>(value)
    const boxShadow = [piece.offsetX, piece.offsetY, piece.blur, piece.spread]
      .map((part) => cssDimension(resolve<DtcgDimension>(part)))
      .concat(cssColor(resolve<DtcgColor>(piece.color)))
      .join(' ')
    return <div className="h-10 w-16 rounded-md bg-white" style={{ boxShadow }} />
  }
  if (type === 'fontWeight') {
    return <span style={{ fontFamily: sans, fontWeight: resolve<number>(value), fontSize: '1.25rem' }}>Aa</span>
  }
  if (type === 'number') {
    return <IconHeartbeat className="size-8 text-gray-900" stroke={resolve<number>(value)} aria-hidden />
  }
  if (type === 'duration' || type === 'cubicBezier') {
    return null
  }
  const dimension = cssDimension(resolve<DtcgDimension>(value))
  if (path.includes('radius')) {
    return <div className="size-10 border-2 border-blue-600 bg-blue-100" style={{ borderRadius: dimension }} />
  }
  if (path.includes('border-width')) {
    return <div className="size-10 rounded-md border-solid border-gray-900 bg-gray-100" style={{ borderWidth: dimension }} />
  }
  if (path.startsWith('height')) {
    return <div className="w-6 rounded-sm bg-blue-500" style={{ height: dimension }} />
  }
  if (path.includes('font-size')) {
    return <span style={{ fontFamily: sans, fontSize: dimension, lineHeight: 1 }}>Aa</span>
  }
  return <div className="h-4 rounded-sm bg-blue-500" style={{ width: dimension }} />
}

function valueLabel(type: string | undefined, value: unknown) {
  if (type === 'color') return resolve<DtcgColor>(value).hex
  if (type === 'fontWeight') return String(resolve<number>(value))
  if (type === 'dimension') return pxLabel(resolve<DtcgDimension>(value))
  if (type === 'number') return String(resolve<number>(value))
  if (type === 'duration') return cssDimension(resolve<DtcgDimension>(value))
  if (type === 'cubicBezier') return `cubic-bezier(${resolve<number[]>(value).join(', ')})`
  return ''
}

export function ComponentTokens() {
  return (
    <div className="flex flex-col gap-10">
      {Object.entries(tokens.component)
        .filter(([name]) => !name.startsWith('$'))
        .map(([componentName, group]) => {
          const list = flattenTyped(group as object)
          return (
            <section key={componentName}>
              <h3 className="mb-1 text-lg font-semibold">
                <code>{componentName}</code> · {list.length} tokens
              </h3>
              <p className="mb-3 text-sm text-gray-600">{(group as { $description?: string }).$description}</p>
              <div className="grid grid-cols-1 gap-x-8 lg:grid-cols-2">
                {list.map(([path, token, type]) => (
                  <div key={path} className="flex items-center gap-4 border-b border-gray-100 py-2">
                    <div className="flex w-16 shrink-0 justify-center">
                      <ComponentSample path={path} type={type} value={token.$value} />
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <Name>
                        {componentName}.{path}
                      </Name>
                      <Value>
                        {String(token.$value).replace(/^\{semantic\./, '→ ').replace(/\}$/, '')} · {valueLabel(type, token.$value)}
                      </Value>
                      <TwClass path={`component.${componentName}.${path}`} />
                      <Value>{token.$description}</Value>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )
        })}
    </div>
  )
}
