import {
  IconAlertTriangle,
  IconApple,
  IconBarbell,
  IconCalendarEvent,
  IconChartLine,
  IconCheck,
  IconDroplet,
  IconHeartbeat,
  IconMail,
  IconMessageChatbot,
  IconPlayerPlay,
  IconPlus,
  IconRun,
  IconScale,
  IconTrash,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'
import { Badge, Button, Card, Input } from '@/components'

// Valores que trae Tailwind por defecto. No son los de Faro.

const colors = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan',
  'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
  'slate', 'gray', 'zinc', 'neutral', 'stone', 'mauve', 'olive', 'mist', 'taupe',
]

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

// Cada paso de espaciado equivale a 0,25rem (4px). "px" es 1 píxel.
const spacings = [
  '0', 'px', '0.5', '1', '1.5', '2', '2.5', '3', '4', '5', '6', '8', '10',
  '12', '16', '20', '24', '32', '40', '48', '64', '80', '96',
]

const radii = [
  { name: 'none', value: '0' },
  { name: 'xs', value: '0.125rem' },
  { name: 'sm', value: '0.25rem' },
  { name: 'md', value: '0.375rem' },
  { name: 'lg', value: '0.5rem' },
  { name: 'xl', value: '0.75rem' },
  { name: '2xl', value: '1rem' },
  { name: '3xl', value: '1.5rem' },
  { name: '4xl', value: '2rem' },
  { name: 'full', value: 'círculo' },
]

const textSizes = [
  { name: 'xs', value: '0.75rem' },
  { name: 'sm', value: '0.875rem' },
  { name: 'base', value: '1rem' },
  { name: 'lg', value: '1.125rem' },
  { name: 'xl', value: '1.25rem' },
  { name: '2xl', value: '1.5rem' },
  { name: '3xl', value: '1.875rem' },
  { name: '4xl', value: '2.25rem' },
  { name: '5xl', value: '3rem' },
  { name: '6xl', value: '3.75rem' },
  { name: '7xl', value: '4.5rem' },
  { name: '8xl', value: '6rem' },
  { name: '9xl', value: '8rem' },
]

const icons = [
  { name: 'Barbell', Icon: IconBarbell },
  { name: 'Run', Icon: IconRun },
  { name: 'Apple', Icon: IconApple },
  { name: 'Heartbeat', Icon: IconHeartbeat },
  { name: 'Scale', Icon: IconScale },
  { name: 'CalendarEvent', Icon: IconCalendarEvent },
  { name: 'MessageChatbot', Icon: IconMessageChatbot },
  { name: 'ChartLine', Icon: IconChartLine },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function Tailwind() {
  return (
    <main className="mx-auto max-w-6xl p-6 text-gray-900 md:p-10">
      <h1 className="text-4xl font-bold">Tailwind</h1>
      <p className="mt-2 text-gray-600">
        Valores que trae Tailwind CSS por defecto. Todavía no son los del design system Faro.
      </p>

      <Section title="Paleta de color">
        <div className="overflow-x-auto">
          <div className="min-w-[44rem] space-y-2">
            <div className="grid grid-cols-[6rem_repeat(11,minmax(0,1fr))] gap-1 text-xs text-gray-500">
              <span />
              {shades.map((shade) => (
                <span key={shade} className="text-center">{shade}</span>
              ))}
            </div>
            {colors.map((color) => (
              <div key={color} className="grid grid-cols-[6rem_repeat(11,minmax(0,1fr))] items-center gap-1">
                <span className="text-sm font-medium">{color}</span>
                {shades.map((shade) => (
                  <div
                    key={shade}
                    className={`h-10 rounded-md bg-${color}-${shade}`}
                    title={`${color}-${shade}`}
                    role="img"
                    aria-label={`${color}-${shade}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Espaciado">
        <p className="mb-4 text-sm text-gray-600">Cada paso equivale a 0,25rem (4px).</p>
        <div className="space-y-2">
          {spacings.map((step) => (
            <div key={step} className="flex items-center gap-4">
              <span className="w-12 shrink-0 text-sm font-medium">{step}</span>
              <span className="w-20 shrink-0 text-xs text-gray-500">
                {step === 'px' ? '1px' : `${Number(step) * 0.25}rem`}
              </span>
              <div className={`h-4 bg-teal-500 w-${step}`} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Radios">
        <div className="flex flex-wrap gap-6">
          {radii.map(({ name, value }) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <div className={`size-20 border-2 border-teal-600 bg-teal-100 rounded-${name}`} />
              <span className="text-sm font-medium">{name}</span>
              <span className="text-xs text-gray-500">{value}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tamaños de texto">
        <div className="space-y-3">
          {textSizes.map(({ name, value }) => (
            <div key={name} className="flex items-baseline gap-4">
              <span className="w-12 shrink-0 text-sm font-medium">{name}</span>
              <span className="w-20 shrink-0 text-xs text-gray-500">{value}</span>
              <span className={`truncate text-${name}`}>Faro</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Iconos (Tabler Icons)">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {icons.map(({ name, Icon }) => (
            <div key={name} className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 p-4">
              <Icon size={32} stroke={1.5} aria-hidden="true" />
              <span className="text-xs">{name}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Componentes (borrador)">
        <p className="mb-6 text-sm text-gray-600">
          Primeros componentes de Faro. Sus colores y tamaños son provisionales y salen de la paleta de Tailwind.
        </p>

        <h3 className="mb-3 text-lg font-semibold">Button</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Button iconStart={IconPlus}>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="error" iconStart={IconTrash}>Error</Button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button size="sm">Pequeño</Button>
          <Button size="md">Mediano</Button>
          <Button size="lg" iconEnd={IconPlayerPlay}>Grande</Button>
          <Button isLoading>Guardando</Button>
          <Button disabled>Desactivado</Button>
        </div>

        <h3 className="mt-10 mb-3 text-lg font-semibold">Input</h3>
        <div className="grid max-w-3xl gap-6 md:grid-cols-2">
          <Input label="Nombre" placeholder="Escribe tu nombre" />
          <Input label="Correo" type="email" iconStart={IconMail} placeholder="nombre@correo.com" hint="No lo compartiremos con nadie." />
          <Input label="Peso (kg)" type="number" iconStart={IconScale} defaultValue="0" invalid errorMessage="Escribe un peso mayor que 0." />
          <Input label="Desactivado" disabled defaultValue="No se puede editar" />
        </div>

        <h3 className="mt-10 mb-3 text-lg font-semibold">Card</h3>
        <div className="grid gap-6 md:grid-cols-3">
          <Card
            headingLevel={4}
            icon={IconBarbell}
            heading="Fuerza: tren inferior"
            description="45 minutos · 6 ejercicios"
            footer={<Button size="sm" iconStart={IconPlayerPlay}>Empezar</Button>}
          >
            <p className="text-sm">Sentadillas, zancadas y puente de glúteo para cuidar la densidad ósea.</p>
          </Card>
          <Card
            headingLevel={4}
            variant="primary"
            icon={IconApple}
            heading="Comida"
            description="Rica en hierro"
            footer={<Badge color="brand" iconStart={IconDroplet}>Hierro</Badge>}
          >
            <p className="text-sm">Lentejas con espinacas y un cítrico de postre.</p>
          </Card>
          <Card headingLevel={4} variant="ghost" heading="Revisión mensual" description="Peso, volumen y análisis">
            <p className="text-sm">Próxima revisión dentro de 12 días.</p>
          </Card>
        </div>

        <h3 className="mt-10 mb-3 text-lg font-semibold">Badge</h3>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Neutral</Badge>
          <Badge color="brand">Marca</Badge>
          <Badge color="success" iconStart={IconCheck}>Completado</Badge>
          <Badge color="warning" iconStart={IconAlertTriangle}>Pendiente</Badge>
          <Badge color="error">Error</Badge>
          <Badge color="info">Información</Badge>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge color="brand" variant="primary">Primary</Badge>
          <Badge color="brand" variant="secondary">Secondary</Badge>
          <Badge color="brand" size="sm">Pequeño</Badge>
        </div>
      </Section>
    </main>
  )
}

export default Tailwind
