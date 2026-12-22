import { IconCalendarEvent, IconCalendarX, IconClock, IconMapPin, IconX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card } from '../components'

// Pantalla de citas de faro-training, hecha solo con los componentes actuales
// de Faro. Las citas son de ejemplo: todavía no hay datos de verdad.
//
// El botón «Cancelar cita» usa Button con variant="danger", que ya tiene el
// rojo y el radio del design system. No lleva colores ni radios escritos a mano.

export const titulo = 'Citas'

interface Cita {
  id: number
  tipo: string
  fecha: string
  hora: string
  lugar: string
}

const citasIniciales: Cita[] = [
  {
    id: 1,
    tipo: 'Revisión mensual de objetivos',
    fecha: 'Lunes, 12 de enero',
    hora: '10:00',
    lugar: 'Videollamada',
  },
  {
    id: 2,
    tipo: 'Análisis de sangre (hierro y vitamina D)',
    fecha: 'Jueves, 15 de enero',
    hora: '08:30',
    lugar: 'Centro de salud',
  },
  {
    id: 3,
    tipo: 'Densitometría ósea',
    fecha: 'Martes, 27 de enero',
    hora: '17:15',
    lugar: 'Hospital',
  },
]

function Citas() {
  const [citas] = useState(citasIniciales)
  const [canceladas, setCanceladas] = useState<number[]>([])
  // Cita que está pidiendo confirmación antes de cancelarse.
  const [confirmando, setConfirmando] = useState<number | null>(null)

  function cancelar(id: number) {
    setCanceladas((anteriores) => [...anteriores, id])
    setConfirmando(null)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Tus citas</h1>
        <p className="text-gray-600">Revisiones, análisis y pruebas médicas de las próximas semanas.</p>
      </header>

      <ul className="flex flex-col gap-4">
        {citas.map((cita) => {
          const cancelada = canceladas.includes(cita.id)
          const pidiendoConfirmacion = confirmando === cita.id

          return (
            <li key={cita.id}>
              <Card
                icon={cancelada ? IconCalendarX : IconCalendarEvent}
                title={cita.tipo}
                description={
                  <span className="flex flex-wrap gap-x-4 gap-y-1">
                    <span className="inline-flex items-center gap-1">
                      <IconCalendarEvent size={16} aria-hidden="true" />
                      {cita.fecha}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <IconClock size={16} aria-hidden="true" />
                      {cita.hora}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <IconMapPin size={16} aria-hidden="true" />
                      {cita.lugar}
                    </span>
                  </span>
                }
                footer={
                  cancelada ? (
                    <Badge color="red">Cita cancelada</Badge>
                  ) : pidiendoConfirmacion ? (
                    <div role="alert" className="flex flex-wrap items-center gap-2">
                      <p className="w-full text-sm font-medium">¿Seguro que quieres cancelar esta cita?</p>
                      <Button variant="danger" size="sm" onClick={() => cancelar(cita.id)}>
                        Sí, cancelar
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setConfirmando(null)}>
                        No, mantenerla
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Badge color="green" size="sm">Confirmada</Badge>
                      <Button
                        variant="danger"
                        size="sm"
                        icon={IconX}
                        onClick={() => setConfirmando(cita.id)}
                        className="ml-auto"
                      >
                        Cancelar cita
                      </Button>
                    </>
                  )
                }
                className={cancelada ? 'opacity-70' : ''}
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Citas
