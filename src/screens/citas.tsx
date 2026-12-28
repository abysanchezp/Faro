import { IconCalendarEvent, IconCalendarX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de faro-training: las próximas citas de la usuaria, cada una con un
// botón para cancelarla. Cancelar no tiene vuelta atrás, así que se pide confirmarlo en un
// Dialog y, después, un Toast cuenta el resultado. Las citas son de ejemplo.

export const title = 'Citas'

interface Appointment {
  id: number
  heading: string
  description: string
  place: string
}

const initialAppointments: Appointment[] = [
  { id: 1, heading: 'Revisión ginecológica', description: 'Martes 12 de enero · 10:30', place: 'Centro de salud Delicias' },
  { id: 2, heading: 'Nutricionista', description: 'Jueves 21 de enero · 17:00', place: 'Consulta online' },
  { id: 3, heading: 'Densitometría ósea', description: 'Lunes 1 de febrero · 9:15', place: 'Hospital Miguel Servet' },
]

export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  const closeDialog = () => setToCancel(null)

  const confirmCancel = () => {
    if (!toCancel) return
    setAppointments((current) => current.filter((appointment) => appointment.id !== toCancel.id))
    setCancelled(toCancel)
    setToCancel(null)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-md flex-col gap-space-xl p-space-xl">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Mis citas</h1>
        <p className="text-body text-text-neutral-subtle">Tus próximas citas médicas y de seguimiento.</p>
      </header>

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
          Hemos cancelado tu cita de {cancelled.heading.toLowerCase()}.
        </Toast>
      )}

      {appointments.length > 0 ? (
        <ul className="flex flex-col gap-space-lg">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                heading={appointment.heading}
                headingLevel={2}
                description={appointment.description}
                icon={IconCalendarEvent}
                footer={
                  <Button variant="error" iconStart={IconCalendarX} onClick={() => setToCancel(appointment)}>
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
      ) : (
        <p className="text-body text-text-neutral">No tienes citas pendientes.</p>
      )}

      <Dialog
        open={toCancel !== null}
        onClose={closeDialog}
        heading="¿Cancelar esta cita?"
        description={
          toCancel ? `Se cancelará tu cita de ${toCancel.heading.toLowerCase()} (${toCancel.description}). Tendrás que pedir otra si la necesitas.` : undefined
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
    </main>
  )
}
