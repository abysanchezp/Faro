import type { Meta, StoryObj } from '@storybook/react-vite'

// Historia provisional para la vista previa de Heading (skill ds-component-creator, paso 4).
// Monta la anatomía del contrato (un solo encabezado) con los tokens reales de component.heading.
// Se sustituye por las historias definitivas cuando se construya el componente.

const meta = {
  title: 'Componentes/Heading',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const sizes = [
  { size: 'sm', className: 'text-heading-sm text-heading-text-neutral', note: 'title · 20 px · 600' },
  { size: 'md', className: 'text-heading-md text-heading-text-neutral', note: 'heading · 24 px · 700 (por defecto)' },
  { size: 'lg', className: 'text-heading-lg text-heading-text-neutral', note: 'display · 36 px · 700' },
] as const

export const VistaPrevia: Story = {
  name: 'Vista previa',
  render: () => (
    <div className="flex flex-col gap-space-2xl p-space-xl">
      <div className="flex flex-col gap-space-lg">
        {sizes.map(({ size, className, note }) => (
          <div key={size} className="flex flex-col gap-space-xs">
            <h2 className={className}>Tus citas de esta semana</h2>
            <p className="text-body text-text-neutral-subtle">
              size=&quot;{size}&quot; · {note}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-space-xs">
        <p className="text-body text-text-neutral-subtle">El nivel y el tamaño van por separado: una pantalla con su título y una sección.</p>
        <h1 className="text-heading-md text-heading-text-neutral">Tus citas</h1>
        <p className="text-body text-text-neutral-subtle">level=1 · size=&quot;md&quot;</p>
        <h2 className="text-heading-sm text-heading-text-neutral">Esta semana</h2>
        <p className="text-body text-text-neutral-subtle">level=2 · size=&quot;sm&quot;</p>
      </div>
    </div>
  ),
}
