import { useId, type ButtonHTMLAttributes, type ReactNode } from 'react'

// El color del interruptor encendido es el token primary de Faro (src/index.css).
// El resto de colores siguen siendo provisionales de la paleta de Tailwind.

type Tamano = 'sm' | 'md'

export interface SwitchProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> {
  /** Texto que explica qué activa el interruptor. Siempre visible. */
  label: ReactNode
  /** Texto de ayuda bajo la etiqueta. */
  description?: ReactNode
  /** Si es true, el interruptor está encendido. */
  checked: boolean
  /** Se llama con el nuevo valor cuando la usuaria lo enciende o lo apaga. */
  onChange?: (checked: boolean) => void
  /** Tamaño del interruptor. Por defecto, 'md'. */
  size?: Tamano
}

const tamanos: Record<Tamano, { pista: string; bola: string; desplazamiento: string; texto: string }> = {
  sm: { pista: 'h-5 w-9', bola: 'size-4', desplazamiento: 'translate-x-4', texto: 'text-sm' },
  md: { pista: 'h-7 w-12', bola: 'size-6', desplazamiento: 'translate-x-5', texto: 'text-base' },
}

export function Switch({
  label,
  description,
  checked,
  onChange,
  size = 'md',
  disabled,
  id,
  className = '',
  onClick,
  ...resto
}: SwitchProps) {
  const idAutomatico = useId()
  const idBoton = id ?? idAutomatico
  const idEtiqueta = `${idBoton}-etiqueta`
  const idDescripcion = `${idBoton}-descripcion`
  const { pista, bola, desplazamiento, texto } = tamanos[size]

  return (
    <div className={`flex items-start justify-between gap-4 ${className}`}>
      <div className="flex flex-col gap-0.5">
        <label id={idEtiqueta} htmlFor={idBoton} className={`font-medium text-gray-900 ${texto}`}>
          {label}
        </label>
        {description && (
          <p id={idDescripcion} className="text-sm text-gray-600">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        id={idBoton}
        aria-checked={checked}
        aria-labelledby={idEtiqueta}
        aria-describedby={description ? idDescripcion : undefined}
        disabled={disabled}
        onClick={(evento) => {
          onClick?.(evento)
          if (!evento.defaultPrevented) onChange?.(!checked)
        }}
        className={[
          'relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600',
          'disabled:cursor-not-allowed disabled:opacity-50',
          checked ? 'bg-primary' : 'bg-gray-500',
          pista,
        ].join(' ')}
        {...resto}
      >
        <span
          aria-hidden="true"
          className={[
            'rounded-full bg-white shadow-sm transition-transform',
            bola,
            checked ? desplazamiento : 'translate-x-0',
          ].join(' ')}
        />
      </button>
    </div>
  )
}
