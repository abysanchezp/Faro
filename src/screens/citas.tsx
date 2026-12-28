import { IconCalendarEvent, IconStethoscope, IconTrash } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de faro-training: la lista de las próximas citas, cada una con un
// botón para cancelarla. Antes de cancelar se pide confirmación en un Dialog, porque
// la cita no se puede recuperar. Las citas son de ejemplo.

export const title = 'Citas'

interface Appointment {
  id: number
  heading: string
  description: string
  professional: string
}

const initialAppointments: Appointment[] = [
  {
    id: 1,
    heading: 'Revisión ginecológica',
    description: 'Martes 12 de enero, 10:30',
    professional: 'Centro de salud Delicias, consulta 4',
  },
  {
    id: 2,
    heading: 'Consulta de nutrición',
    description: 'Jueves 21 de enero, 17:00',
    professional: 'Videollamada con tu nutricionista',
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
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-xl p-space-xl">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-title">Tus citas</h1>
        <p className="text-body text-text-neutral-subtle">Las próximas citas que tienes reservadas.</p>
      </header>

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
          Hemos cancelado tu {cancelled.heading.toLowerCase()}.
        </Toast>
      )}

      {appointments.length > 0 ? (
        <ul className="flex flex-col gap-space-md">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                heading={appointment.heading}
                headingLevel={2}
                description={appointment.description}
                icon={IconStethoscope}
                footer={
                  <Button variant="error" iconStart={IconTrash} onClick={() => setPending(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-col items-start gap-space-xs">
                  <Badge color="success">Confirmada</Badge>
                  <p className="text-body">{appointment.professional}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <section className="flex flex-col items-center gap-space-xs p-space-xl text-center">
          <IconCalendarEvent aria-hidden="true" className="text-icon-neutral-subtle" />
          <h2 className="text-heading">No tienes citas</h2>
          <p className="text-body text-text-neutral-subtle">Cuando reserves una, aparecerá aquí.</p>
        </section>
      )}

      <Dialog
        open={pending !== null}
        onClose={closeDialog}
        heading="¿Cancelar la cita?"
        description={pending ? `${pending.heading}, ${pending.description}. Si la cancelas, tendrás que pedir una nueva.` : undefined}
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
