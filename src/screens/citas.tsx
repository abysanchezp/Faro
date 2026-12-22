import {
  IconCalendarEvent,
  IconCalendarX,
  IconStethoscope,
  IconTestPipe,
  type TablerIcon,
} from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card } from '../components'

// Pantalla de citas de faro-training, hecha solo con los componentes de Faro.
// Las citas son de ejemplo: todavía no hay ningún calendario de verdad conectado.
//
// El botón «Cancelar cita» usa la variante `danger` de Button, que ya tiene el
// rojo de acciones peligrosas de Faro (token `danger`) y el mismo radio que el
// resto de botones. No se escriben colores ni radios a mano en la pantalla.

export const titulo = 'Citas'

interface Cita {
  id: number
  title: string
  description: string
  date: string
  icon: TablerIcon
  cancelled: boolean
}

const citasIniciales: Cita[] = [
  {
    id: 1,
    title: 'Revisión mensual',
    description: 'Repaso de tus objetivos de peso, volumen y entrenamiento con tu entrenadora.',
    date: 'Martes, 12 de enero · 10:30',
    icon: IconCalendarEvent,
    cancelled: false,
  },
  {
    id: 2,
    title: 'Análisis de sangre',
    description: 'Control de hierro y vitamina D. Ven en ayunas.',
    date: 'Jueves, 21 de enero · 08:15',
    icon: IconTestPipe,
    cancelled: false,
  },
  {
    id: 3,
    title: 'Densitometría ósea',
    description: 'Prueba para medir la densidad de tus huesos.',
    date: 'Lunes, 1 de febrero · 17:00',
    icon: IconStethoscope,
    cancelled: false,
  },
]

function Citas() {
  const [citas, setCitas] = useState(citasIniciales)
  // Cita que está pidiendo confirmación antes de cancelarse.
  const [confirmando, setConfirmando] = useState<number | null>(null)

  function cancelar(id: number) {
    setCitas((anteriores) => anteriores.map((cita) => (cita.id === id ? { ...cita, cancelled: true } : cita)))
    setConfirmando(null)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Mis citas</h1>
        <p className="text-gray-600">Tus próximas revisiones, análisis y pruebas médicas.</p>
      </header>

      <ul className="flex flex-col gap-4" aria-label="Próximas citas">
        {citas.map((cita) => {
          const pidiendoConfirmacion = confirmando === cita.id

          return (
            <li key={cita.id}>
              <Card
                icon={cita.icon}
                title={cita.title}
                description={cita.description}
                footer={
                  cita.cancelled ? null : pidiendoConfirmacion ? (
                    <>
                      <Button variant="danger" icon={IconCalendarX} onClick={() => cancelar(cita.id)}>
                        Sí, cancelar la cita
                      </Button>
                      <Button variant="ghost" onClick={() => setConfirmando(null)}>
                        No, mantenerla
                      </Button>
                    </>
                  ) : (
                    <Button variant="danger" icon={IconCalendarX} onClick={() => setConfirmando(cita.id)}>
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{cita.date}</span>
                  {cita.cancelled ? <Badge color="red">Cancelada</Badge> : <Badge color="green">Confirmada</Badge>}
                </div>
                {pidiendoConfirmacion && (
                  <p role="alert" className="mt-3 text-gray-700">
                    ¿Seguro que quieres cancelar esta cita? No se puede deshacer.
                  </p>
                )}
              </Card>
            </li>
          )
        })}
      </ul>
    </main>
  )
}

export default Citas
