import { IconCalendarEvent, IconX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de faro-training: las próximas citas de la usuaria, cada una
// con un botón para cancelarla. Antes de cancelar, un Dialog pide confirmarlo,
// y después un Toast cuenta el resultado. Las citas son de ejemplo.

export const titulo = 'Citas'

interface Appointment {
  id: number
  heading: string
  description: string
  place: string
}

const initialAppointments: Appointment[] = [
  {
    id: 1,
    heading: 'Revisión con la nutricionista',
    description: 'Martes 12 de enero · 10:30',
    place: 'Consulta 3 · Centro Faro',
  },
  {
    id: 2,
    heading: 'Valoración de fuerza',
    description: 'Jueves 14 de enero · 18:00',
    place: 'Sala de entrenamiento',
  },
  {
    id: 3,
    heading: 'Consulta de ginecología',
    description: 'Lunes 18 de enero · 9:15',
    place: 'Videollamada',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [pending, setPending] = useState<Appointment | null>(null)
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  const closeDialog = () => setPending(null)

  const confirmCancel = () => {
    if (!pending) return
    setAppointments((current) => current.filter((appointment) => appointment.id !== pending.id))
    setCancelled(pending)
    setPending(null)
  }

  return (
    <main className="mx-auto flex max-w-size-container-md flex-col gap-space-lg px-space-md py-space-xl">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Tus citas</h1>
        <p className="text-body text-text-neutral-subtle">Las próximas citas que tienes reservadas.</p>
      </header>

      {appointments.length === 0 ? (
        <p className="text-body text-text-neutral">No tienes citas pendientes.</p>
      ) : (
        <ul aria-label="Próximas citas" className="flex flex-col gap-space-md">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                heading={appointment.heading}
                headingLevel={2}
                description={appointment.description}
                icon={IconCalendarEvent}
                footer={
                  <Button variant="error" iconStart={IconX} onClick={() => setPending(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-wrap items-center gap-space-sm">
                  <Badge color="success">Confirmada</Badge>
                  <span className="text-body text-text-neutral">{appointment.place}</span>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={pending !== null}
        onClose={closeDialog}
        heading="¿Cancelar esta cita?"
        description={
          pending
            ? `${pending.heading}, ${pending.description}. Dejarás libre tu hueco y tendrás que pedir una cita nueva.`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={closeDialog}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={confirmCancel}>
              Cancelar cita
            </Button>
          </>
        }
      />

      {cancelled && (
        <div className="fixed inset-x-space-lg bottom-space-lg flex justify-center">
          <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
            {`Hemos cancelado tu cita «${cancelled.heading}».`}
          </Toast>
        </div>
      )}
    </main>
  )
}
