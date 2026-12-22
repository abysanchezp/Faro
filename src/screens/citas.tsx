import { useState } from 'react'
import { IconCalendarEvent, IconX } from '@tabler/icons-react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de ejemplo: las próximas citas de la persona, con un botón para cancelar cada una.
// El botón de cancelar es Button variant="error": el único rojo de Faro para las acciones
// que no tienen vuelta atrás (tokens/README.md, «Un solo rojo»), con el radio de todos los botones.

export const titulo = 'Citas'

interface Appointment {
  id: string
  heading: string
  description: string
  cancelled: boolean
}

const initialAppointments: Appointment[] = [
  {
    id: 'nutrition',
    heading: 'Consulta de nutrición',
    description: 'Martes 12 de enero, a las 10:00, con Marta Gil (videollamada).',
    cancelled: false,
  },
  {
    id: 'physio',
    heading: 'Revisión con fisioterapia',
    description: 'Jueves 21 de enero, a las 17:30, en el centro de la calle Mayor.',
    cancelled: false,
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [cancelledHeading, setCancelledHeading] = useState<string | null>(null)

  const pending = appointments.find((appointment) => appointment.id === pendingId)

  const confirmCancel = () => {
    if (!pending) return
    setAppointments((list) => list.map((item) => (item.id === pending.id ? { ...item, cancelled: true } : item)))
    setCancelledHeading(pending.heading)
    setPendingId(null)
  }

  return (
    <main className="mx-auto flex max-w-size-container-md flex-col gap-space-xl p-space-lg text-text-neutral">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Tus citas</h1>
        <p className="text-body text-text-neutral-subtle">Las próximas citas con tu equipo de Faro.</p>
      </header>

      {cancelledHeading && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelledHeading(null)}>
          Hemos cancelado tu {cancelledHeading.toLowerCase()}. Te avisaremos por correo.
        </Toast>
      )}

      <ul className="flex flex-col gap-space-md">
        {appointments.map((appointment) => (
          <li key={appointment.id}>
            <Card
              heading={appointment.heading}
              headingLevel={2}
              description={appointment.description}
              icon={IconCalendarEvent}
              footer={
                appointment.cancelled ? (
                  <Badge color="neutral">Cancelada</Badge>
                ) : (
                  <Button variant="error" iconStart={IconX} onClick={() => setPendingId(appointment.id)}>
                    Cancelar cita
                  </Button>
                )
              }
            />
          </li>
        ))}
      </ul>

      <Dialog
        open={pending !== undefined}
        onClose={() => setPendingId(null)}
        heading="¿Cancelar esta cita?"
        description={pending ? `${pending.heading}: ${pending.description} No se puede deshacer.` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setPendingId(null)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={confirmCancel}>
              Sí, cancelar cita
            </Button>
          </>
        }
      />
    </main>
  )
}
