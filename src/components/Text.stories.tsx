import type { Meta, StoryObj } from '@storybook/react-vite'

// Historia provisional para la vista previa de Text (skill ds-component-creator, paso 4).
// Monta la anatomía del contrato (un solo párrafo) con los tokens reales de component.text.
// Se sustituye por las historias definitivas cuando se construya el componente.

const meta = {
  title: 'Componentes/Text',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const combos = [
  { variant: 'primary', size: 'md', className: 'text-text-md text-text-text-neutral', note: 'body · 16 px / 24 px · 400 · text.neutral.default (por defecto)' },
  { variant: 'secondary', size: 'md', className: 'text-text-md text-text-text-neutral-subtle', note: 'body · 16 px / 24 px · 400 · text.neutral.subtle' },
  { variant: 'primary', size: 'sm', className: 'text-text-sm text-text-text-neutral', note: 'caption · 16 px / 20 px · 400 · text.neutral.default' },
  { variant: 'secondary', size: 'sm', className: 'text-text-sm text-text-text-neutral-subtle', note: 'caption · 16 px / 20 px · 400 · text.neutral.subtle' },
] as const

export const VistaPrevia: Story = {
  name: 'Vista previa',
  render: () => (
    <div className="flex flex-col gap-space-2xl p-space-xl">
      <div className="flex flex-col gap-space-lg">
        {combos.map(({ variant, size, className, note }) => (
          <div key={variant + size} className="flex flex-col gap-space-xs border-b border-border-neutral pb-space-md">
            <p className={className}>
              Puedes cambiar la cita hasta 24 horas antes. Si no puedes venir, avísanos y buscamos otro día que te venga bien.
            </p>
            <p className="text-caption text-text-neutral-subtle">
              variant=&quot;{variant}&quot; · size=&quot;{size}&quot; · {note}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-space-xs">
        <p className="text-caption text-text-neutral-subtle">En una pantalla, debajo de un título:</p>
        <h1 className="text-heading-md text-heading-text-neutral">Tus citas</h1>
        <p className="text-text-md text-text-text-neutral-subtle">Aquí ves las citas de este mes y puedes pedir una nueva.</p>
        <p className="text-text-md text-text-text-neutral">Tu próxima cita es el martes a las 10:00, con la fisioterapeuta.</p>
        <p className="text-text-sm text-text-text-neutral-subtle">Puedes cambiarla hasta 24 horas antes.</p>
      </div>
    </div>
  ),
}
