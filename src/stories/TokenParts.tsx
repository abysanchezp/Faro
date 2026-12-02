import type { ReactNode } from 'react'

// Piezas de maquetación compartidas por las páginas de tokens de Storybook.

export function Name({ children }: { children: ReactNode }) {
  return <code className="text-sm font-semibold text-gray-900 wrap-anywhere">{children}</code>
}

export function Value({ children }: { children: ReactNode }) {
  return <span className="text-xs text-gray-600">{children}</span>
}

export function Row({ name, value, children }: { name: string; value: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-b border-gray-100 py-2">
      <div className="flex w-56 shrink-0 flex-col">
        <Name>{name}</Name>
        <Value>{value}</Value>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
