import type { ReactNode } from 'react'
import { tailwindClass } from './tokenUtils'

// Piezas de maquetación compartidas por las páginas de tokens de Storybook.

export function Name({ children }: { children: ReactNode }) {
  return <code className="text-sm font-semibold text-gray-900 wrap-anywhere">{children}</code>
}

export function Value({ children }: { children: ReactNode }) {
  return <span className="text-xs text-gray-600">{children}</span>
}

/** Clase de Tailwind de un token, según docs/tokens.md. */
export function TwClass({ path }: { path: string }) {
  const name = tailwindClass(path)
  if (!name) return null
  return (
    <span className="text-xs text-gray-600">
      Tailwind: <code className="font-semibold text-blue-700 wrap-anywhere">{name}</code>
    </span>
  )
}

export function Row({ name, value, path, children }: { name: string; value: string; path?: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-b border-gray-100 py-2">
      <div className="flex w-56 shrink-0 flex-col">
        <Name>{name}</Name>
        <Value>{value}</Value>
        {path && <TwClass path={path} />}
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
