import type { Meta, StoryObj } from '@storybook/react-vite'

// Historia provisional del paso 4 de ds-component-creator: vista previa de Switch montada
// con la anatomía de contracts/switch.json y sus tokens reales, antes de construir el componente.
// Se sustituye por las historias definitivas en el paso 6.

const meta = {
  title: 'Componentes/Switch',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

interface PreviewProps {
  name: string
  checked?: boolean
  hover?: boolean
  focus?: boolean
  disabled?: boolean
}

// Cada estado se pinta con las clases que tendrá el componente. El ratón encima y el foco
// se simulan con las mismas clases, sin hover: ni focus-visible:, para verlos a la vez.
function Preview({ name, checked = false, hover = false, focus = false, disabled = false }: PreviewProps) {
  const track = disabled
    ? 'bg-switch-background-neutral-disabled border-switch-border-neutral-disabled'
    : checked
      ? `border-switch-border-brand ${hover ? 'bg-switch-background-brand-hover' : 'bg-switch-background-brand'}`
      : `bg-switch-background-neutral ${hover ? 'border-switch-border-neutral-hover' : 'border-switch-border-neutral'}`
  const thumb = disabled
    ? 'text-switch-icon-neutral-disabled'
    : checked
      ? 'text-switch-icon-brand-inverted'
      : 'text-switch-icon-neutral'
  return (
    <div className="flex flex-col items-start gap-space-sm">
      <label className={`inline-flex items-center gap-switch-gap ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
        <span
          className={[
            'relative inline-flex h-switch-height w-switch-width shrink-0 items-center rounded-switch-radius border-solid border-width-switch-border-width p-switch-padding transition-colors duration-switch-transition ease-switch-transition',
            checked ? 'justify-end' : 'justify-start',
            focus ? 'focus-ring-switch' : '',
            track,
          ].join(' ')}
        >
          <input
            type="checkbox"
            role="switch"
            checked={checked}
            disabled={disabled}
            readOnly
            className="absolute inset-0 m-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
          />
          <span aria-hidden="true" className={`size-switch-icon-size rounded-switch-radius bg-current ${thumb}`} />
        </span>
        <span className={`text-switch-label ${disabled ? 'text-switch-text-neutral-disabled' : 'text-switch-text-neutral'}`}>
          Recordatorios de la medicación
        </span>
      </label>
      <span className="text-caption text-text-neutral-subtle">{name}</span>
    </div>
  )
}

/** Vista previa provisional con todos los estados del contrato, uno al lado de otro. */
export const VistaPrevia: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-space-xl p-space-md">
      <Preview name="Por defecto (desactivado)" />
      <Preview name="Activado (checked)" checked />
      <Preview name="Ratón encima" hover />
      <Preview name="Ratón encima, activado" checked hover />
      <Preview name="Foco con teclado" focus />
      <Preview name="Foco con teclado, activado" checked focus />
      <Preview name="Desactivado (disabled)" disabled />
      <Preview name="Desactivado y activado" checked disabled />
    </div>
  ),
}
