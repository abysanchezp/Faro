import {
  IconApple,
  IconBarbell,
  IconCalendarEvent,
  IconChartLine,
  IconHeartbeat,
  IconMessageChatbot,
  IconRun,
  IconScale,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'

// Valores que trae Tailwind por defecto. No son los de Faro.

const colores = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan',
  'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
  'slate', 'gray', 'zinc', 'neutral', 'stone', 'mauve', 'olive', 'mist', 'taupe',
]

const tonos = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

// Cada paso de espaciado equivale a 0,25rem (4px). "px" es 1 píxel.
const espaciados = [
  '0', 'px', '0.5', '1', '1.5', '2', '2.5', '3', '4', '5', '6', '8', '10',
  '12', '16', '20', '24', '32', '40', '48', '64', '80', '96',
]

const radios = [
  { nombre: 'none', valor: '0' },
  { nombre: 'xs', valor: '0.125rem' },
  { nombre: 'sm', valor: '0.25rem' },
  { nombre: 'md', valor: '0.375rem' },
  { nombre: 'lg', valor: '0.5rem' },
  { nombre: 'xl', valor: '0.75rem' },
  { nombre: '2xl', valor: '1rem' },
  { nombre: '3xl', valor: '1.5rem' },
  { nombre: '4xl', valor: '2rem' },
  { nombre: 'full', valor: 'círculo' },
]

const textos = [
  { nombre: 'xs', valor: '0.75rem' },
  { nombre: 'sm', valor: '0.875rem' },
  { nombre: 'base', valor: '1rem' },
  { nombre: 'lg', valor: '1.125rem' },
  { nombre: 'xl', valor: '1.25rem' },
  { nombre: '2xl', valor: '1.5rem' },
  { nombre: '3xl', valor: '1.875rem' },
  { nombre: '4xl', valor: '2.25rem' },
  { nombre: '5xl', valor: '3rem' },
  { nombre: '6xl', valor: '3.75rem' },
  { nombre: '7xl', valor: '4.5rem' },
  { nombre: '8xl', valor: '6rem' },
  { nombre: '9xl', valor: '8rem' },
]

const iconos = [
  { nombre: 'Barbell', Icono: IconBarbell },
  { nombre: 'Run', Icono: IconRun },
  { nombre: 'Apple', Icono: IconApple },
  { nombre: 'Heartbeat', Icono: IconHeartbeat },
  { nombre: 'Scale', Icono: IconScale },
  { nombre: 'CalendarEvent', Icono: IconCalendarEvent },
  { nombre: 'MessageChatbot', Icono: IconMessageChatbot },
  { nombre: 'ChartLine', Icono: IconChartLine },
]

function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-semibold">{titulo}</h2>
      {children}
    </section>
  )
}

function App() {
  return (
    <main className="mx-auto max-w-6xl p-6 text-gray-900 md:p-10">
      <h1 className="text-4xl font-bold">Tailwind</h1>
      <p className="mt-2 text-gray-600">
        Valores que trae Tailwind CSS por defecto. Todavía no son los del design system Faro.
      </p>

      <Seccion titulo="Paleta de color">
        <div className="overflow-x-auto">
          <div className="min-w-[44rem] space-y-2">
            <div className="grid grid-cols-[6rem_repeat(11,minmax(0,1fr))] gap-1 text-xs text-gray-500">
              <span />
              {tonos.map((tono) => (
                <span key={tono} className="text-center">{tono}</span>
              ))}
            </div>
            {colores.map((color) => (
              <div key={color} className="grid grid-cols-[6rem_repeat(11,minmax(0,1fr))] items-center gap-1">
                <span className="text-sm font-medium">{color}</span>
                {tonos.map((tono) => (
                  <div
                    key={tono}
                    className={`h-10 rounded-md bg-${color}-${tono}`}
                    title={`${color}-${tono}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Seccion>

      <Seccion titulo="Espaciado">
        <p className="mb-4 text-sm text-gray-600">Cada paso equivale a 0,25rem (4px).</p>
        <div className="space-y-2">
          {espaciados.map((paso) => (
            <div key={paso} className="flex items-center gap-4">
              <span className="w-12 shrink-0 text-sm font-medium">{paso}</span>
              <span className="w-20 shrink-0 text-xs text-gray-500">
                {paso === 'px' ? '1px' : `${Number(paso) * 0.25}rem`}
              </span>
              <div className={`h-4 bg-teal-500 w-${paso}`} />
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Radios">
        <div className="flex flex-wrap gap-6">
          {radios.map(({ nombre, valor }) => (
            <div key={nombre} className="flex flex-col items-center gap-2">
              <div className={`size-20 border-2 border-teal-600 bg-teal-100 rounded-${nombre}`} />
              <span className="text-sm font-medium">{nombre}</span>
              <span className="text-xs text-gray-500">{valor}</span>
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Tamaños de texto">
        <div className="space-y-3">
          {textos.map(({ nombre, valor }) => (
            <div key={nombre} className="flex items-baseline gap-4">
              <span className="w-12 shrink-0 text-sm font-medium">{nombre}</span>
              <span className="w-20 shrink-0 text-xs text-gray-500">{valor}</span>
              <span className={`truncate text-${nombre}`}>Faro</span>
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Iconos (Tabler Icons)">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {iconos.map(({ nombre, Icono }) => (
            <div key={nombre} className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 p-4">
              <Icono size={32} stroke={1.5} />
              <span className="text-xs">{nombre}</span>
            </div>
          ))}
        </div>
      </Seccion>
    </main>
  )
}

export default App
