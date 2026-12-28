import { useState } from 'react'
import { IconCalendarEvent, IconTrash } from '@tabler/icons-react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas: la próxima cita con un botón para cancelarla.
// Cancelar no tiene vuelta atrás, así que usa Button variant="error" y pide confirmación en un Dialog.
// El color y el radio del botón salen de los tokens component.button; no se cambian desde aquí.

export const title = 'Citas'

interface Appointment {
  id: string
  heading: string
  date: string
  place: string
}

const initialAppointments: Appointment[] = [
  { id: 'a1', heading: 'Revisión con tu nutricionista', date: 'Martes 12 de enero, 10:30', place: 'Consulta 2, centro Faro' },
  { id: 'a2', heading: 'Valoración de fuerza', date: 'Jueves 21 de enero, 18:00', place: 'Sala de entrenamiento' },
]

export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [pending, setPending] = useState<Appointment | null>(null)
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  const confirmCancel = () => {
    if (!pending) return
    setAppointments((list) => list.filter((item) => item.id !== pending.id))
    setCancelled(pending)
    setPending(null)
  }

  return (
    <main className="mx-auto flex max-w-size-container-md flex-col gap-space-lg p-space-lg">
      <h1 className="text-heading">Tus citas</h1>

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
          Hemos cancelado «{cancelled.heading}».
        </Toast>
      )}

      {appointments.length === 0 ? (
        <p className="text-body text-text-neutral-subtle">No tienes citas pendientes.</p>
      ) : (
        <ul className="flex flex-col gap-space-md">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                heading={appointment.heading}
                headingLevel={2}
                description={appointment.date}
                icon={IconCalendarEvent}
                footer={
                  <Button variant="error" iconStart={IconTrash} onClick={() => setPending(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-wrap items-center gap-space-sm">
                  <Badge color="brand">Confirmada</Badge>
                  <span className="text-body text-text-neutral-subtle">{appointment.place}</span>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={pending !== null}
        onClose={() => setPending(null)}
        heading="¿Cancelar esta cita?"
        description={pending ? `${pending.heading}, ${pending.date}. No se puede deshacer.` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setPending(null)}>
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
