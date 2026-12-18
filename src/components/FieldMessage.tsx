import { IconAlertCircle } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'

// Los colores, medidas y textos salen de los tokens de componente de
// tokens/tokens.json (component.field-message). La tabla de clases está en docs/tokens.md.

type Color = 'neutral' | 'error'

// Nombres de props según docs/prop-map.md.
// El rol lo pone el propio componente (alert con color="error"), así que no se acepta role.
export interface FieldMessageProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'role' | 'color'> {
  /**
   * Rol de color del mensaje. Por defecto, 'neutral'.
   * neutral: la ayuda, en gris. error: el error, en rojo, con un icono de alerta y anunciado al lector de pantalla.
   */
  color?: Color
  /** Texto del mensaje. Obligatorio. */
  children: ReactNode
}

const colors: Record<Color, string> = {
  neutral: 'text-field-message-text-neutral',
  error: 'text-field-message-text-error',
}

export function FieldMessage({ color = 'neutral', className = '', children, ...rest }: FieldMessageProps) {
  const isError = color === 'error'

  return (
    <p
      // Un error se anuncia al lector de pantalla en cuanto aparece (role="alert").
      role={isError ? 'alert' : undefined}
      className={`flex items-center gap-field-message-gap text-field-message ${colors[color]} ${className}`}
      {...rest}
    >
      {isError && (
        <IconAlertCircle
          aria-hidden="true"
          className="size-field-message-icon-size shrink-0 stroke-width-field-message-icon-stroke text-field-message-icon-error"
        />
      )}
      {children}
    </p>
  )
}
