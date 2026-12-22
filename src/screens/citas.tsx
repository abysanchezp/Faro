import { IconCalendarEvent, IconCalendarX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla «Mis citas» de faro-training, hecha solo con componentes de Faro.
// Las citas son de ejemplo: todavía no hay ningún calendario conectado.
// Cancelar una cita no tiene vuelta atrás, así que el botón usa la variante
// error (rojo de los tokens) y pide confirmarlo en un Dialog.

export const titulo = 'Citas'

interface Appointment {
  id: number
  heading: string
  when: string
  professional: string
}

const initialAppointments: Appointment[] = [
  {
    id: 1,
    heading: 'Revisión con tu ginecóloga',
    when: 'Lunes 11 de enero, 10:30',
    professional: 'Consulta presencial · Centro de salud Delicias',
  },
  {
    id: 2,
    heading: 'Sesión con tu nutricionista',
    when: 'Miércoles 13 de enero, 18:00',
    professional: 'Videollamada · 30 minutos',
  },
  {
    id: 3,
    heading: 'Valoración de fuerza',
    when: 'Viernes 15 de enero, 9:00',
    professional: 'Gimnasio · Con tu entrenadora',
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
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-lg p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Mis citas</h1>
        <p className="text-body text-text-neutral-subtle">Tus próximas citas de salud y entrenamiento.</p>
      </header>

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
                headingLevel={2}
                icon={IconCalendarEvent}
                heading={appointment.heading}
                description={appointment.when}
                footer={
                  <Button variant="error" iconStart={IconCalendarX} onClick={() => setPending(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-wrap items-center gap-space-sm">
                  <Badge color="brand">Confirmada</Badge>
                  <span className="text-body text-text-neutral-subtle">{appointment.professional}</span>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={pending !== null}
        onClose={closeDialog}
        heading="¿Cancelar esta cita?"
        description={pending ? `${pending.heading}, ${pending.when}. Si la cancelas, tendrás que pedirla de nuevo.` : undefined}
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
