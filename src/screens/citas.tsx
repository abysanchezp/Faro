import { IconCalendarEvent, IconMapPin, IconVideo, IconX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de faro-training: la lista de próximas citas, cada una con su botón
// para cancelarla. Antes de cancelar se pide confirmación en un Dialog, y después un Toast
// cuenta el resultado. Las citas son de ejemplo: todavía no hay datos de verdad.
//
// El botón de cancelar usa la variante error de Button (rojo de los tokens del rol error),
// sin colores ni radios escritos a mano: así lo piden las reglas 1 y 5 de AGENTS.md.

export const titulo = 'Citas'

interface Appointment {
  id: number
  heading: string
  date: string
  mode: 'in-person' | 'video'
}

const initialAppointments: Appointment[] = [
  { id: 1, heading: 'Revisión con tu nutricionista', date: 'Jueves 8 de enero, 10:30', mode: 'video' },
  { id: 2, heading: 'Valoración con tu entrenadora', date: 'Lunes 12 de enero, 18:00', mode: 'in-person' },
  { id: 3, heading: 'Consulta de ginecología', date: 'Miércoles 21 de enero, 9:15', mode: 'in-person' },
]

const modes = {
  'in-person': { label: 'Presencial', icon: IconMapPin },
  video: { label: 'Videollamada', icon: IconVideo },
} as const

function Appointments() {
  const [appointments, setAppointments] = useState(initialAppointments)
  // La cita que se está a punto de cancelar (el Dialog está abierto mientras no sea null).
  const [pending, setPending] = useState<Appointment | null>(null)
  // La última cita cancelada, para el aviso.
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  function confirmCancel() {
    if (!pending) return
    setAppointments((current) => current.filter((appointment) => appointment.id !== pending.id))
    setCancelled(pending)
    setPending(null)
  }

  return (
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-lg p-space-lg text-text-neutral">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Mis citas</h1>
        <p className="text-body text-text-neutral-subtle">Tus próximas citas con el equipo de Faro.</p>
      </header>

      {appointments.length > 0 ? (
        <ul className="flex flex-col gap-space-md">
          {appointments.map((appointment) => {
            const mode = modes[appointment.mode]
            return (
              <li key={appointment.id}>
                <Card
                  heading={appointment.heading}
                  headingLevel={2}
                  description={appointment.date}
                  icon={IconCalendarEvent}
                  footer={
                    <Button variant="error" iconStart={IconX} onClick={() => setPending(appointment)}>
                      Cancelar cita
                    </Button>
                  }
                >
                  <Badge color="info" iconStart={mode.icon}>
                    {mode.label}
                  </Badge>
                </Card>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-body text-text-neutral-subtle">No tienes citas pendientes.</p>
      )}

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)}>
          {cancelled.heading}, el {cancelled.date.toLowerCase()}.
        </Toast>
      )}

      <Dialog
        open={pending !== null}
        onClose={() => setPending(null)}
        heading="¿Cancelar esta cita?"
        description={
          pending
            ? `${pending.heading}, el ${pending.date.toLowerCase()}. Si la cancelas, tendrás que pedir una nueva.`
            : undefined
        }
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

export default Appointments
