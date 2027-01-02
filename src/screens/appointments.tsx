import { IconCalendarX } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import { Badge, Button, Card, Dialog, Heading, Text, Toast } from '@/components'

// Pantalla de citas: la lista de citas de la usuaria y un botón para cancelar cada una.
// Cancelar una cita no tiene vuelta atrás, así que el botón usa variant="error" y pide
// confirmación en un Dialog (contrato de Button, guidelines). Su color y sus esquinas salen
// de los tokens component.button.background.error.* y component.button.radius.

export const title = 'Citas'

interface Appointment {
  id: string
  heading: string
  when: string
  where: string
  isCancelled: boolean
}

const initialAppointments: Appointment[] = [
  {
    id: 'gynecology',
    heading: 'Revisión ginecológica',
    when: 'Martes 12 de enero, a las 10:30',
    where: 'Centro de salud Delicias, consulta 4',
    isCancelled: false,
  },
  {
    id: 'nutrition',
    heading: 'Consulta de nutrición',
    when: 'Jueves 21 de enero, a las 17:00',
    where: 'Videollamada',
    isCancelled: false,
  },
]

export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  const pending = appointments.find((appointment) => appointment.id === pendingId)

  const confirmCancel = () => {
    if (!pending) return
    setAppointments((current) =>
      current.map((appointment) => (appointment.id === pending.id ? { ...appointment, isCancelled: true } : appointment)),
    )
    setCancelled(pending)
    setPendingId(null)
  }

  // Al cancelar, el botón desaparece y el Dialog ya no puede devolverle el foco. Para que
  // quien usa el teclado no lo pierda, el foco pasa a la tarjeta de la cita cancelada
  // (regla 2 de docs/accesibilidad.md). El Dialog se cierra antes, en su propio efecto.
  useEffect(() => {
    if (cancelled) document.getElementById(`appointment-${cancelled.id}`)?.focus()
  }, [cancelled])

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
          Hemos cancelado tu cita: {cancelled.heading}.
        </Toast>
      )}

      <ul className="flex flex-col gap-space-md">
        {appointments.map((appointment) => (
          <li key={appointment.id}>
            <Card
              id={`appointment-${appointment.id}`}
              tabIndex={-1}
              headingLevel={2}
              heading={appointment.heading}
              description={appointment.when}
              footer={
                appointment.isCancelled ? null : (
                  <Button variant="error" iconStart={IconCalendarX} onClick={() => setPendingId(appointment.id)}>
                    Cancelar cita
                  </Button>
                )
              }
            >
              <div className="flex flex-col items-start gap-space-xs">
                <Text variant="secondary">{appointment.where}</Text>
                {appointment.isCancelled ? (
                  <Badge color="error">Cancelada</Badge>
                ) : (
                  <Badge color="success">Confirmada</Badge>
                )}
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <Dialog
        open={pending !== undefined}
        onClose={() => setPendingId(null)}
        heading="¿Cancelar esta cita?"
        description={pending ? `${pending.heading}, ${pending.when.toLowerCase()}. Si la cancelas, tendrás que pedir una nueva.` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setPendingId(null)}>
              Mantener cita
            </Button>
            <Button variant="error" iconStart={IconCalendarX} onClick={confirmCancel}>
              Cancelar cita
            </Button>
          </>
        }
      />
    </main>
  )
}
