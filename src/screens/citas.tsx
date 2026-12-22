import { IconCalendarEvent, IconCalendarX, IconCheck } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card } from '../components'

// Pantalla de citas de faro-training, hecha solo con los componentes actuales
// de Faro. Las citas son de ejemplo: todavía no hay datos reales conectados.
//
// El botón para cancelar usa la variante `danger` de Button, que ya es el rojo
// de Faro para las acciones peligrosas (token `danger`). No se escribe ningún
// color ni radio a mano en la pantalla.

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
    fecha: 'Lunes, 11 de enero',
    hora: '10:00',
    lugar: 'Videollamada con tu entrenadora',
  },
  {
    id: 2,
    tipo: 'Análisis de sangre',
    fecha: 'Miércoles, 20 de enero',
    hora: '08:30',
    lugar: 'Laboratorio Centro',
  },
  {
    id: 3,
    tipo: 'Densitometría ósea',
    fecha: 'Martes, 2 de febrero',
    hora: '12:15',
    lugar: 'Hospital Norte',
  },
]

function Citas() {
  const [canceladas, setCanceladas] = useState<number[]>([])
  const [confirmando, setConfirmando] = useState<number | null>(null)
  const [aviso, setAviso] = useState('')

  function cancelar(cita: Cita) {
    setCanceladas((anteriores) => [...anteriores, cita.id])
    setConfirmando(null)
    setAviso(`Has cancelado la cita «${cita.tipo}» del ${cita.fecha.toLowerCase()}.`)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 p-4">
      <h1 className="text-lg font-semibold">Mis citas</h1>

      <p role="status" aria-live="polite" className="sr-only">
        {aviso}
      </p>

      <ul className="flex flex-col gap-4">
        {citasIniciales.map((cita) => {
          const cancelada = canceladas.includes(cita.id)
          const pidiendoConfirmacion = confirmando === cita.id

          return (
            <li key={cita.id}>
              <Card
                icon={cancelada ? IconCalendarX : IconCalendarEvent}
                title={cita.tipo}
                description={`${cita.fecha} · ${cita.hora} · ${cita.lugar}`}
                footer={
                  cancelada ? (
                    <Badge color="gray">Cancelada</Badge>
                  ) : pidiendoConfirmacion ? (
                    <>
                      <Button variant="danger" icon={IconCalendarX} onClick={() => cancelar(cita)}>
                        Sí, cancelar la cita
                      </Button>
                      <Button variant="ghost" icon={IconCheck} onClick={() => setConfirmando(null)}>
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
                {pidiendoConfirmacion && (
                  <p>¿Seguro que quieres cancelar esta cita? Tendrás que pedir una nueva si cambias de idea.</p>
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
