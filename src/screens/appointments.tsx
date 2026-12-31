import { IconCalendarEvent, IconStethoscope, IconUser } from '@tabler/icons-react'
import { useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de faro-training: las próximas citas con sus profesionales y un botón
// para cancelar cada una. Cancelar no tiene vuelta atrás, así que se confirma en un Dialog,
// y el botón que la cancela de verdad es variant="error" (el contrato de Button lo pide así).
// Las citas son de ejemplo: todavía no hay ningún calendario de verdad conectado.

export const title = 'Citas'

interface Appointment {
  id: number
  heading: string
  description: string
  icon: typeof IconCalendarEvent
}

const initialAppointments: Appointment[] = [
  { id: 1, heading: 'Revisión ginecológica', description: 'Martes 12 de enero, 10:30 · Dra. Ruiz', icon: IconStethoscope },
  { id: 2, heading: 'Sesión con la nutricionista', description: 'Jueves 14 de enero, 17:00 · Marta López', icon: IconUser },
  { id: 3, heading: 'Densitometría ósea', description: 'Lunes 18 de enero, 9:15 · Hospital Central', icon: IconCalendarEvent },
]

export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  const confirmCancel = () => {
    if (!toCancel) return
    setAppointments((current) => current.filter((appointment) => appointment.id !== toCancel.id))
    setCancelled(toCancel)
    setToCancel(null)
  }

  return (
    <main className="mx-auto flex max-w-size-container-md flex-col gap-space-lg p-space-lg">
      <h1 className="text-heading">Citas</h1>

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
          Hemos cancelado «{cancelled.heading}». Te hemos enviado un correo con los detalles.
        </Toast>
      )}

      {appointments.length === 0 ? (
        <p className="text-body text-text-neutral-subtle">No tienes citas próximas.</p>
      ) : (
        <ul className="flex flex-col gap-space-md" aria-label="Próximas citas">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                headingLevel={2}
                heading={appointment.heading}
                description={appointment.description}
                icon={appointment.icon}
                footer={
                  <Button variant="secondary" onClick={() => setToCancel(appointment)}>
                    Cancelar cita
                  </Button>
                }
              />
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={toCancel !== null}
        onClose={() => setToCancel(null)}
        heading="¿Cancelar la cita?"
        description={toCancel ? `${toCancel.heading}, ${toCancel.description}. No se puede deshacer.` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setToCancel(null)}>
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
