import { IconCalendarEvent, IconTrash } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas: la lista de las próximas citas de la persona,
// con un botón para cancelar cada una. Cancelar no tiene vuelta atrás,
// así que el botón es variant="error" y pide confirmación en un Dialog.

export const title = 'Citas'

interface Appointment {
  id: string
  heading: string
  description: string
  details: string
}

const initialAppointments: Appointment[] = [
  {
    id: 'gynecology',
    heading: 'Revisión ginecológica',
    description: 'Martes 12 de enero · 10:30',
    details: 'Centro de salud Delicias, consulta 4.',
  },
  {
    id: 'nutrition',
    heading: 'Consulta de nutrición',
    description: 'Jueves 21 de enero · 17:00',
    details: 'Videollamada con tu nutricionista.',
  },
  {
    id: 'densitometry',
    heading: 'Densitometría ósea',
    description: 'Lunes 1 de febrero · 9:15',
    details: 'Hospital Miguel Servet, planta 2.',
  },
]

function AppointmentsScreen() {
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
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-lg p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Citas</h1>
        <p className="text-body text-text-neutral-subtle">Tus próximas citas médicas y de seguimiento.</p>
      </header>

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
          {cancelled.heading} ya no está en tu lista.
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
                description={appointment.description}
                icon={IconCalendarEvent}
                footer={
                  <Button variant="error" iconStart={IconTrash} onClick={() => setToCancel(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-col gap-space-sm">
                  <Badge color="info">Confirmada</Badge>
                  <p className="text-body">{appointment.details}</p>
                </div>
              </Card>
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

export default AppointmentsScreen
