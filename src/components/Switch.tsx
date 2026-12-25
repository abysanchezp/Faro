import { useId, type InputHTMLAttributes, type ReactNode } from 'react'

// El color de "activado" es el token primary de Faro (src/index.css).
// El gris de "desactivado" es provisional de la paleta de Tailwind.
// gray-500 tiene un contraste de 4,8 con el fondo blanco (mínimo WCAG para controles: 3).

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role' | 'size' | 'onChange'> {
  /** Texto visible que explica qué activa el interruptor. */
  label: ReactNode
  /** Texto corto opcional bajo la etiqueta. */
  description?: ReactNode
  /** Si está activado. Úsalo junto a onChange. */
  checked?: boolean
  /** Se llama con el nuevo valor cada vez que la usuaria lo cambia. */
  onChange?: (checked: boolean) => void
}

export function Switch({
  label,
  description,
  checked,
  onChange,
  disabled,
  id,
  className = '',
  ...resto
}: SwitchProps) {
  const idAutomatico = useId()
  const idCampo = id ?? idAutomatico
  const idDescripcion = `${idCampo}-descripcion`

  return (
    <label
      htmlFor={idCampo}
      className={[
        'flex items-center gap-4 text-gray-900',
        disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
        className,
      ].join(' ')}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-base font-medium">{label}</span>
        {description && (
          <span id={idDescripcion} className="text-sm text-gray-600">
            {description}
          </span>
        )}
      </span>

      <span className="relative inline-flex shrink-0">
        <input
          id={idCampo}
          type="checkbox"
          role="switch"
          checked={checked}
          disabled={disabled}
          aria-describedby={description ? idDescripcion : undefined}
          onChange={(evento) => onChange?.(evento.target.checked)}
          className="peer sr-only"
          {...resto}
        />
        <span
          aria-hidden="true"
          className={[
            'h-7 w-12 rounded-full bg-gray-500 transition-colors peer-checked:bg-primary',
            'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal-600',
          ].join(' ')}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 left-1 size-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5"
        />
      </span>
    </label>
  )
}
