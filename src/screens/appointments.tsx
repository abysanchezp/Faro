import { IconCalendarEvent, IconX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Heading, Text, Toast } from '@/components'

// Pantalla de citas: la lista de próximas citas, cada una con su botón para cancelarla.
// Cancelar una cita no tiene vuelta atrás, así que el botón es variant="error" y pide
// confirmación en un Dialog (guidelines del contrato de Button).
// El color y las esquinas del botón salen de los tokens component.button: no se cambian aquí.

export const title = 'Citas'

interface Appointment {
  id: string
  heading: string
  description: string
  place: string
}

const initialAppointments: Appointment[] = [
  { id: 'gyn', heading: 'Ginecología', description: 'Martes 12 de enero · 10:30', place: 'Centro de salud Delicias, consulta 4' },
  { id: 'nutrition', heading: 'Nutricionista', description: 'Jueves 21 de enero · 17:00', place: 'Por videollamada' },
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
      <div className="flex flex-col gap-space-xs">
        <Heading level={1} size="lg">
          Citas
        </Heading>
        <Text variant="secondary">Tus próximas citas médicas y de seguimiento.</Text>
      </div>

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
          Hemos cancelado tu cita de {cancelled.heading.toLowerCase()}.
        </Toast>
      )}

      {appointments.length === 0 ? (
        <Text variant="secondary">No tienes citas pendientes.</Text>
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
                  <Button variant="error" iconStart={IconX} onClick={() => setToCancel(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-wrap items-center gap-space-sm">
                  <Badge color="success">Confirmada</Badge>
                  <Text variant="secondary">{appointment.place}</Text>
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
        description={toCancel ? `${toCancel.heading} · ${toCancel.description}. Si la cancelas, tendrás que pedir otra.` : undefined}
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
