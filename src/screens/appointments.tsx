import { IconCalendarX } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import { Badge, Button, Card, Dialog, Heading, Text, Toast } from '@/components'

// Pantalla de citas de faro-training: las próximas citas de la usuaria y un botón
// para cancelar cada una. Cancelar no tiene vuelta atrás, así que el botón es
// variant="error" y un Dialog pide confirmarlo; después, un Toast cuenta el resultado.
// Las citas son de ejemplo: todavía no hay ningún calendario de verdad conectado.

export const title = 'Citas'

export interface Appointment {
  id: number
  name: string
  date: string
  place: string
}

const sampleAppointments: Appointment[] = [
  { id: 1, name: 'Revisión ginecológica', date: 'Martes 12 de enero · 10:30', place: 'Centro de salud Delicias' },
  { id: 2, name: 'Densitometría ósea', date: 'Jueves 21 de enero · 9:00', place: 'Hospital Miguel Servet' },
  { id: 3, name: 'Consulta de nutrición', date: 'Lunes 1 de febrero · 17:15', place: 'Videollamada' },
]

const HEADING_ID = 'appointments-heading'

export default function AppointmentsScreen({ initialAppointments = sampleAppointments }: { initialAppointments?: Appointment[] }) {
  const [appointments, setAppointments] = useState(initialAppointments)
  /** La cita que se está a punto de cancelar: abre el Dialog de confirmación. */
  const [pending, setPending] = useState<Appointment | null>(null)
  /** La última cita cancelada: muestra el Toast. */
  const [cancelled, setCancelled] = useState<Appointment | null>(null)

  // Al cancelar, el botón que abrió el diálogo desaparece con su tarjeta. Para que el foco
  // no se pierda, pasa al título de la pantalla, y el Toast se anuncia sin interrumpir.
  useEffect(() => {
    if (cancelled) document.getElementById(HEADING_ID)?.focus()
  }, [cancelled])

  const confirmCancel = () => {
    if (!pending) return
    setAppointments((current) => current.filter((appointment) => appointment.id !== pending.id))
    setCancelled(pending)
    setPending(null)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-md flex-col gap-space-lg p-space-lg">
      <div className="flex flex-col gap-space-xs">
        <Heading level={1} size="lg" id={HEADING_ID} tabIndex={-1}>
          Citas
        </Heading>
        <Text variant="secondary">Tus próximas citas médicas y de seguimiento.</Text>
      </div>

      {appointments.length === 0 ? (
        <Text variant="secondary">No tienes citas próximas.</Text>
      ) : (
        <ul className="flex flex-col gap-space-md" aria-labelledby={HEADING_ID}>
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                heading={appointment.name}
                headingLevel={2}
                description={appointment.date}
                footer={
                  <Button variant="error" iconStart={IconCalendarX} onClick={() => setPending(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <div className="flex flex-wrap items-center gap-space-sm">
                  <Text variant="secondary">{appointment.place}</Text>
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
        heading="¿Cancelar esta cita?"
        description={pending ? `${pending.name}, ${pending.date}. Si quieres volver a ir, tendrás que pedir una cita nueva.` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setPending(null)}>
              Cancelar
            </Button>
            <Button variant="error" onClick={confirmCancel}>
              Cancelar cita
            </Button>
          </>
        }
      />

      {cancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setCancelled(null)} className="self-center">
          {cancelled.name} ya no está en tus citas.
        </Toast>
      )}
    </main>
  )
}
