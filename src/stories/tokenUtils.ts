import tokensTable from '../../docs/tokens.md?raw'
import tokens from '../../tokens/tokens.json'

// Funciones compartidas por las páginas de tokens de Storybook
// (Fundamentos/Primitivos y Fundamentos/Semánticos).
// Todo se lee de tokens/tokens.json: aquí no hay ningún valor copiado.

export interface DtcgDimension {
  value: number
  unit: 'px' | 'rem'
}

export interface DtcgColor {
  colorSpace: 'oklch' | 'srgb'
  components: number[]
  alpha: number
  hex: string
}

export interface DtcgShadow {
  color: string
  offsetX: string
  offsetY: string
  blur: string
  spread: string
}

export interface Token<T> {
  $value: T
  $description?: string
}

type Group<T> = Record<string, Token<T> | string | undefined>

export { tokens }
export const primitive = tokens.primitive

/** Pila de la familia sans de los tokens, para que las muestras no usen la letra de Storybook. */
export const sans = primitive['font-family'].sans.$value.join(', ')

/** Devuelve los tokens de un grupo (sin $type ni $description), en orden numérico si los nombres son números. */
export function entries<T>(group: object): [string, Token<T>][] {
  const list = Object.entries(group as Group<T>).filter(
    (entry): entry is [string, Token<T>] =>
      !entry[0].startsWith('$') && typeof entry[1] === 'object' && entry[1] !== null && '$value' in entry[1],
  )
  const isNumber = (name: string) => /^\d+$/.test(name)
  return [
    ...list.filter(([name]) => isNumber(name)).sort(([a], [b]) => Number(a) - Number(b)),
    ...list.filter(([name]) => !isNumber(name)),
  ]
}

/** Devuelve los subgrupos de un grupo (los que no son tokens). */
export function subgroups(group: object): [string, object][] {
  return Object.entries(group).filter(
    (entry): entry is [string, object] =>
      !entry[0].startsWith('$') && typeof entry[1] === 'object' && entry[1] !== null && !('$value' in entry[1]),
  )
}

/** Recorre un grupo y devuelve todos sus tokens con su ruta, por ejemplo 'brand.default'. */
export function flatten<T>(group: object, prefix = ''): [string, Token<T>][] {
  return Object.entries(group).flatMap(([name, value]) => {
    if (name.startsWith('$') || typeof value !== 'object' || value === null) return []
    const path = prefix ? `${prefix}.${name}` : name
    return '$value' in value ? [[path, value as Token<T>]] : flatten<T>(value, path)
  })
}

/** Si el valor es un alias como {primitive.color.brand.600}, devuelve la ruta sin llaves. */
export function aliasPath(value: unknown) {
  return typeof value === 'string' && /^\{.+\}$/.test(value) ? value.slice(1, -1) : undefined
}

/** Sigue un alias hasta el token final y devuelve su valor real. */
export function resolve<T>(value: unknown): T {
  const path = aliasPath(value)
  if (!path) return value as T
  const target = path.split('.').reduce<unknown>((group, key) => (group as Record<string, unknown>)?.[key], tokens) as
    | Token<unknown>
    | undefined
  if (!target || !('$value' in target)) throw new Error(`Alias sin destino: ${String(value)}`)
  return resolve<T>(target.$value)
}

export function cssDimension({ value, unit }: DtcgDimension) {
  return `${value}${unit}`
}

export function pxLabel({ value, unit }: DtcgDimension) {
  return unit === 'rem' ? `${value}rem · ${value * 16}px` : `${value}px`
}

export function cssColor({ colorSpace, components, alpha }: DtcgColor) {
  const [a, b, c] = components
  return colorSpace === 'oklch' ? `oklch(${a} ${b} ${c} / ${alpha})` : `rgb(${a * 255} ${b * 255} ${c * 255} / ${alpha})`
}

export function colorLabel(color: DtcgColor) {
  if (color.colorSpace === 'oklch') {
    const [l, c, h] = color.components
    return `oklch(${l} ${c} ${h})`
  }
  return `${color.hex} · ${Math.round(color.alpha * 100)} %`
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Contraste WCAG entre dos colores, calculado con su hex de respaldo. */
export function contrast(a: DtcgColor, b: DtcgColor) {
  const [light, dark] = [luminance(a.hex), luminance(b.hex)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

/** Como flatten, pero también devuelve el $type de cada token, heredado del grupo más cercano. */
export function flattenTyped(group: object, prefix = '', inherited?: string): [string, Token<unknown>, string | undefined][] {
  const own = (group as { $type?: string }).$type ?? inherited
  return Object.entries(group).flatMap(([name, value]) => {
    if (name.startsWith('$') || typeof value !== 'object' || value === null) return []
    const path = prefix ? `${prefix}.${name}` : name
    const type = (value as { $type?: string }).$type ?? own
    return '$value' in value
      ? [[path, value as Token<unknown>, type] as [string, Token<unknown>, string | undefined]]
      : flattenTyped(value, path, own)
  })
}

// Clase de Tailwind de cada token, leída de docs/tokens.md (lo genera npm run tokens).
// Así la página usa exactamente los mismos nombres que el generador, sin repetir sus reglas.

const classes = new Map(
  [...tokensTable.matchAll(/^\| `((?:semantic|component)\.[^`]+)` \| `([^`]+)` \|/gm)].map((match) => [match[1], match[2]] as const),
)

/** Clase de Tailwind de un token, por ejemplo 'semantic.color.background.brand.default' → 'bg-background-brand'. */
export function tailwindClass(path: string) {
  return classes.get(path)
}
