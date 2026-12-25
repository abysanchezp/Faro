import { IconCheck } from '@tabler/icons-react'
import { useId, useState, type ButtonHTMLAttributes } from 'react'

// El color del interruptor encendido es el token primary de Faro (src/index.css).
// El gris del interruptor apagado es provisional de la paleta de Tailwind:
// gray-500 tiene un contraste de 4,8 con el fondo blanco (mínimo WCAG: 3).

type Tamano = 'sm' | 'md'

export interface SwitchProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children' | 'value'> {
  /** Texto que dice qué se enciende o se apaga. Siempre visible. */
  label: string
  /** Texto de ayuda opcional debajo de la etiqueta. */
  description?: string
  /** Si está encendido. Úsalo junto con onChange para controlarlo desde fuera. */
  checked?: boolean
  /** Estado inicial si no se usa checked. Por defecto, false. */
  defaultChecked?: boolean
  /** Se llama con el nuevo estado cada vez que la usuaria lo cambia. */
  onChange?: (checked: boolean) => void
  /** Tamaño del interruptor. Por defecto, 'md'. */
  size?: Tamano
}

// Las clases van escritas enteras para que Tailwind las encuentre.
const tamanos: Record<Tamano, { pista: string; bola: string; encendida: string; icono: number; texto: string }> = {
  sm: { pista: 'h-5 w-9', bola: 'size-4', encendida: 'translate-x-4', icono: 10, texto: 'text-sm' },
  md: { pista: 'h-7 w-12', bola: 'size-6', encendida: 'translate-x-5', icono: 14, texto: 'text-base' },
}

export function Switch({
  label,
  description,
  checked,
  defaultChecked = false,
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
  const idDescripcion = `${idBoton}-descripcion`
  const [interno, setInterno] = useState(defaultChecked)
  const encendido = checked ?? interno
  const { pista, bola, encendida, icono, texto } = tamanos[size]

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div className="flex min-w-0 flex-col gap-0.5">
        <label
          htmlFor={idBoton}
          className={`font-medium text-gray-900 ${texto} ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
        >
          {label}
        </label>
        {description && (
          <p id={idDescripcion} className={`text-sm text-gray-600 ${disabled ? 'opacity-50' : ''}`}>
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        id={idBoton}
        aria-checked={encendido}
        aria-describedby={description ? idDescripcion : undefined}
        disabled={disabled}
        onClick={(evento) => {
          onClick?.(evento)
          if (evento.defaultPrevented) return
          if (checked === undefined) setInterno(!encendido)
          onChange?.(!encendido)
        }}
        className={[
          'relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600',
          'disabled:cursor-not-allowed disabled:opacity-50',
          encendido ? 'bg-primary hover:bg-primary-hover' : 'bg-gray-500 hover:bg-gray-600',
          pista,
        ].join(' ')}
        {...resto}
      >
        <span
          aria-hidden="true"
          className={[
            'flex items-center justify-center rounded-full bg-white text-primary shadow-sm transition-transform',
            bola,
            encendido ? encendida : 'translate-x-0',
          ].join(' ')}
        >
          {encendido && <IconCheck size={icono} stroke={3} />}
        </span>
      </button>
    </div>
  )
}
