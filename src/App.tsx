import { useEffect, useState, type ComponentType } from 'react'
import Tailwind from './pages/Tailwind'

// Índice de Faro: un menú arriba y, debajo, la página elegida.
// Cada página tiene su propia dirección con # (por ejemplo, #/antes).

interface Pagina {
  /** Parte de la dirección después de #/, por ejemplo 'antes'. */
  ruta: string
  /** Texto del menú. */
  titulo: string
  Componente: ComponentType
}

interface ModuloPantalla {
  default: ComponentType
  /** Texto opcional para el menú. Si no existe, se usa el nombre del archivo. */
  titulo?: string
}

// Busca automáticamente todas las pantallas de src/screens/.
// Para añadir una pantalla nueva basta con crear el archivo: aparece sola en el menú.
// Las historias de Storybook (citas.stories.tsx) y las pruebas (citas.test.tsx) de las pantallas no son pantallas.
const modulos = import.meta.glob<ModuloPantalla>(['./screens/*.tsx', '!./screens/*.stories.tsx', '!./screens/*.test.tsx'], { eager: true })

const pantallas: Pagina[] = Object.entries(modulos)
  .map(([archivo, modulo]) => {
    const ruta = archivo.replace('./screens/', '').replace('.tsx', '')
    return { ruta, titulo: modulo.titulo ?? ruta, Componente: modulo.default }
  })
  .sort((a, b) => a.ruta.localeCompare(b.ruta))

const paginas: Pagina[] = [{ ruta: 'tailwind', titulo: 'Tailwind', Componente: Tailwind }, ...pantallas]

function leerRuta() {
  return window.location.hash.replace(/^#\/?/, '')
}

function App() {
  const [ruta, setRuta] = useState(leerRuta)

  useEffect(() => {
    const alCambiar = () => setRuta(leerRuta())
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  // Sin dirección, o con una que no existe, se muestra la primera página (Tailwind).
  const actual = paginas.find((pagina) => pagina.ruta === ruta) ?? paginas[0]
  const { Componente } = actual

  return (
    <div className="flex h-dvh flex-col bg-background-neutral text-text-neutral">
      <header className="shrink-0 border-b border-border-neutral">
        <nav aria-label="Páginas de Faro" className="flex items-center gap-1 overflow-x-auto px-4 py-2">
          <span className="mr-3 font-semibold">Faro</span>
          {paginas.map((pagina) => {
            const activa = pagina.ruta === actual.ruta
            return (
              <a
                key={pagina.ruta}
                href={`#/${pagina.ruta}`}
                aria-current={activa ? 'page' : undefined}
                className={[
                  'rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
                  'focus-visible:focus-ring',
                  activa ? 'bg-background-neutral-inverted text-text-neutral-inverted' : 'text-text-neutral-subtle hover:bg-background-neutral-hover',
                ].join(' ')}
              >
                {pagina.titulo}
              </a>
            )
          })}
        </nav>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <Componente key={actual.ruta} />
      </div>
    </div>
  )
}

export default App
