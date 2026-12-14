import { IconAlertCircle, IconAlertTriangle, IconBell, IconCircleCheck, IconInfoCircle, IconX, type TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'
import { Button } from '@/components'

// Los colores, medidas, radios, textos y la sombra salen de los tokens de componente de
// tokens/tokens.json (component.toast). La tabla de clases está en docs/tokens.md.
//
// El aviso no desaparece solo: se queda hasta que la persona lo cierra o la pantalla lo quita.
// Así nadie se lo pierde por leer despacio (docs/accesibilidad.md, «Tiempo suficiente»).
// Dónde aparece (por ejemplo, abajo en la pantalla) lo decide la pantalla con className.

// Nombres de props según docs/prop-map.md.
type Color = 'neutral' | 'success' | 'warning' | 'error' | 'info'

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'color' | 'role'> {
  /**
   * Rol de color del aviso. Por defecto, 'neutral'. Cambia el color y el dibujo del icono.
   * error y warning se anuncian en cuanto aparecen (role="alert"); los demás, sin interrumpir (role="status").
   */
  color?: Color
  /** Título corto del aviso, en negrita sobre el mensaje. */
  heading?: ReactNode
  /**
   * No se usa: el título del aviso va en heading. (Declarado para que TypeScript lo rechace:
   * en HTML, title es el texto que aparece al dejar el ratón encima.)
   */
  title?: never
  /** No se usa: el rol lo pone el aviso según su color. (Declarado para que TypeScript lo rechace.) */
  role?: never
  /** Mensaje del aviso. Obligatorio. */
  children: ReactNode
  /** Si se pasa, el aviso muestra un botón de cerrar que la llama. La pantalla tiene que quitar el aviso. */
  onClose?: () => void
}

// Cada color tiene su icono, para que el aviso no dependa solo del color (regla 1 de docs/accesibilidad.md).
const colors: Record<Color, { icon: TablerIcon; className: string }> = {
  neutral: { icon: IconBell, className: 'text-toast-icon-neutral' },
  success: { icon: IconCircleCheck, className: 'text-toast-icon-success' },
  warning: { icon: IconAlertTriangle, className: 'text-toast-icon-warning' },
  error: { icon: IconAlertCircle, className: 'text-toast-icon-error' },
  info: { icon: IconInfoCircle, className: 'text-toast-icon-info' },
}

export function Toast({ color = 'neutral', heading, onClose, className = '', children, ...rest }: ToastProps) {
  const { icon: Icon, className: iconColor } = colors[color]
  const urgent = color === 'error' || color === 'warning'

  return (
    <div
      role={urgent ? 'alert' : 'status'}
      className={[
        'flex w-full max-w-toast-max-width items-start gap-toast-gap-content rounded-toast-radius border-solid border-width-toast-border-width border-toast-border-neutral bg-toast-background-neutral p-toast-padding shadow-toast-elevation',
        className,
      ].join(' ')}
      {...rest}
    >
      {/* El icono ocupa la altura de la primera línea (h-lh), para quedar centrado con ella. */}
      <span className="flex h-lh shrink-0 items-center text-toast-title">
        <Icon aria-hidden="true" className={`size-toast-icon-size stroke-width-toast-icon-stroke ${iconColor}`} />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-toast-gap-title">
        {heading && <p className="text-toast-title text-toast-text-neutral">{heading}</p>}
        <div className={`text-toast-message ${heading ? 'text-toast-text-neutral-subtle' : 'text-toast-text-neutral'}`}>{children}</div>
      </div>

      {onClose && <Button variant="ghost" size="sm" iconOnly icon={IconX} aria-label="Cerrar aviso" onClick={onClose} />}
    </div>
  )
}
