import { IconCalendarEvent, IconCalendarX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de faro-training: la lista de próximas citas, cada una con su botón
// para cancelarla. Cancelar no tiene vuelta atrás, así que el botón es variant="error"
// y antes pide confirmación en un Dialog (guidelines del contrato de Button).
// Las citas son de ejemplo: todavía no hay ninguna agenda de verdad conectada.

export const title = 'Citas'

interface Appointment {
  id: number
  heading: string
  date: string
  place: string
  cancelled: boolean
}

const initialAppointments: Appointment[] = [
  { id: 1, heading: 'Revisión con tu entrenadora', date: 'Martes 12 de enero, 10:00', place: 'Videollamada', cancelled: false },
  { id: 2, heading: 'Consulta de nutrición', date: 'Jueves 14 de enero, 17:30', place: 'Centro Faro, sala 2', cancelled: false },
  { id: 3, heading: 'Valoración de fuerza', date: 'Lunes 18 de enero, 9:15', place: 'Centro Faro, gimnasio', cancelled: false },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  // La cita que se está cancelando: abre el diálogo de confirmación.
  const [pendingId, setPendingId] = useState<number | null>(null)
  // El aviso que confirma la cancelación.
  const [notice, setNotice] = useState<string | null>(null)

  const pending = appointments.find((appointment) => appointment.id === pendingId)

  const closeDialog = () => setPendingId(null)

  const confirmCancel = () => {
    if (!pending) return
    setAppointments((current) =>
      current.map((appointment) => (appointment.id === pending.id ? { ...appointment, cancelled: true } : appointment)),
    )
    setNotice(`Has cancelado «${pending.heading}».`)
    closeDialog()
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-space-lg p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Mis citas</h1>
        <p className="text-body text-text-neutral-subtle">Tus próximas citas con el equipo de Faro.</p>
      </header>

      {notice && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setNotice(null)}>
          {notice}
        </Toast>
      )}

      <ul className="flex flex-col gap-space-md">
        {appointments.map((appointment) => (
          <li key={appointment.id}>
            <Card
              heading={appointment.heading}
              headingLevel={2}
              description={`${appointment.date} · ${appointment.place}`}
              icon={appointment.cancelled ? IconCalendarX : IconCalendarEvent}
              footer={
                appointment.cancelled ? (
                  <Badge color="neutral">Cancelada</Badge>
                ) : (
                  <Button variant="error" onClick={() => setPendingId(appointment.id)}>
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
        onClose={closeDialog}
        heading="¿Cancelar la cita?"
        description={pending ? `${pending.heading}, ${pending.date}. Si la cancelas, tendrás que pedir otra.` : undefined}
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
