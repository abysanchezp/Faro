import { useEffect, useState, type ComponentType } from 'react'
import Tailwind from './pages/Tailwind'

// Índice de Faro: un menú arriba y, debajo, la página elegida.
// Cada página tiene su propia dirección con # (por ejemplo, #/antes).

interface Page {
  /** Parte de la dirección después de #/, por ejemplo 'antes'. */
  route: string
  /** Texto del menú. */
  title: string
  Component: ComponentType
}

interface ScreenModule {
  default: ComponentType
  /** Texto opcional para el menú. Si no existe, se usa el nombre del archivo. */
  title?: string
}

// Busca automáticamente todas las pantallas de src/screens/.
// Para añadir una pantalla nueva basta con crear el archivo: aparece sola en el menú.
// El archivo y su función van en inglés (appointments.tsx, AppointmentsScreen), y el texto
// del menú, en español, va en title: export const title = 'Citas'.
// Las historias de Storybook de las pantallas (appointments.stories.tsx) no son pantallas.
const modules = import.meta.glob<ScreenModule>(['./screens/*.tsx', '!./screens/*.stories.tsx'], { eager: true })

const screens: Page[] = Object.entries(modules)
  .map(([file, screenModule]) => {
    const route = file.replace('./screens/', '').replace('.tsx', '')
    return { route, title: screenModule.title ?? route, Component: screenModule.default }
  })
  .sort((a, b) => a.route.localeCompare(b.route))

const pages: Page[] = [{ route: 'tailwind', title: 'Tailwind', Component: Tailwind }, ...screens]

function readRoute() {
  return window.location.hash.replace(/^#\/?/, '')
}

function App() {
  const [route, setRuta] = useState(readRoute)

  useEffect(() => {
    const handleHashChange = () => setRuta(readRoute())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Sin dirección, o con una que no existe, se muestra la primera página (Tailwind).
  const current = pages.find((page) => page.route === route) ?? pages[0]
  const { Component } = current

  return (
    <div className="flex h-dvh flex-col bg-background-neutral text-text-neutral">
      <header className="shrink-0 border-b border-border-neutral">
        <nav aria-label="Páginas de Faro" className="flex items-center gap-1 overflow-x-auto px-4 py-2">
          <span className="mr-3 font-semibold">Faro</span>
          {pages.map((page) => {
            const isActive = page.route === current.route
            return (
              <a
                key={page.route}
                href={`#/${page.route}`}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
                  'focus-visible:focus-ring',
                  isActive ? 'bg-background-neutral-inverted text-text-neutral-inverted' : 'text-text-neutral-subtle hover:bg-background-neutral-hover',
                ].join(' ')}
              >
                {page.title}
              </a>
            )
          })}
        </nav>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <Component key={current.route} />
      </div>
    </div>
  )
}

export default App
