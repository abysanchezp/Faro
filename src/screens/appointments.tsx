import { useState } from 'react'
import { IconCalendarEvent, IconClock, IconMapPin, IconTrash } from '@tabler/icons-react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas: una lista de citas y, en cada una, un botón para cancelarla.
// Cancelar no tiene vuelta atrás, así que el botón usa variant="error" (fondo rojo,
// token component.button.background.error.default) y se confirma en un Dialog.
// Sus esquinas salen de component.button.radius, como las de todos los botones.

export const title = 'Citas'

interface Appointment {
  id: string
  heading: string
  professional: string
  date: string
  time: string
  place: string
}

const initialAppointments: Appointment[] = [
  {
    id: 'nutrition',
    heading: 'Consulta de nutrición',
    professional: 'Con Laura, nutricionista',
    date: 'Martes, 12 de enero',
    time: '10:30',
    place: 'Consulta 2',
  },
  {
    id: 'physio',
    heading: 'Revisión de suelo pélvico',
    professional: 'Con Marta, fisioterapeuta',
    date: 'Jueves, 21 de enero',
    time: '17:00',
    place: 'Sala de fisioterapia',
  },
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
    <main className="mx-auto flex w-full max-w-size-container-md flex-col gap-space-lg p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Mis citas</h1>
        <p className="text-body text-text-neutral-subtle">Tus próximas citas con el equipo de faro-training.</p>
      </header>

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
          Hemos cancelado tu {cancelled.heading.toLowerCase()} del {cancelled.date.toLowerCase()}.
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
                description={appointment.professional}
                icon={IconCalendarEvent}
                footer={
                  <Button variant="error" iconStart={IconTrash} onClick={() => setToCancel(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-col gap-space-sm">
                  <Badge color="brand" variant="ghost">
                    Confirmada
                  </Badge>
                  <p className="flex items-center gap-space-xs text-body">
                    <IconClock aria-hidden="true" className="size-size-icon-sm shrink-0 text-text-neutral-subtle" />
                    {appointment.date} · {appointment.time}
                  </p>
                  <p className="flex items-center gap-space-xs text-body">
                    <IconMapPin aria-hidden="true" className="size-size-icon-sm shrink-0 text-text-neutral-subtle" />
                    {appointment.place}
                  </p>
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
        description={toCancel ? `${toCancel.heading}, ${toCancel.date.toLowerCase()} a las ${toCancel.time}. No se puede deshacer.` : undefined}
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
