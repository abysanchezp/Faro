import { IconCalendarEvent, IconCalendarX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de faro-training: la persona ve sus próximas citas y puede cancelar una.
// Cancelar una cita no tiene vuelta atrás, así que el botón es variant="error" y se confirma
// en un Dialog antes de cancelarla (guías del contrato de Button).
// Las citas son de ejemplo: todavía no hay ningún calendario de verdad conectado.

export const title = 'Citas'

interface Appointment {
  id: number
  heading: string
  professional: string
  date: string
}

const initialAppointments: Appointment[] = [
  { id: 1, heading: 'Revisión ginecológica', professional: 'Dra. Marta Ruiz', date: 'Martes 12 de enero, 10:30' },
  { id: 2, heading: 'Consulta de nutrición', professional: 'Laura Gómez, dietista', date: 'Jueves 21 de enero, 17:00' },
]

export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [pending, setPending] = useState<Appointment | null>(null)
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  const confirmCancel = () => {
    if (!pending) return
    setAppointments((current) => current.filter((item) => item.id !== pending.id))
    setCancelled(pending)
    setPending(null)
  }

  return (
    <main className="flex flex-col gap-space-lg p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Mis citas</h1>
        <p className="text-body text-text-neutral-subtle">Tus próximas citas con el equipo de salud.</p>
      </header>

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
          Hemos cancelado tu cita «{cancelled.heading}».
        </Toast>
      )}

      {appointments.length === 0 ? (
        <p className="text-body text-text-neutral-subtle">No tienes citas próximas.</p>
      ) : (
        <ul className="flex flex-col gap-space-md">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                heading={appointment.heading}
                headingLevel={2}
                description={appointment.professional}
                icon={IconCalendarEvent}
                footer={
                  <Button variant="error" iconStart={IconCalendarX} onClick={() => setPending(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-wrap items-center gap-space-sm">
                  <span className="text-body">{appointment.date}</span>
                  <Badge color="success">Confirmada</Badge>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={pending !== null}
        onClose={() => setPending(null)}
        heading="¿Cancelar la cita?"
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
