import { IconCalendarX, IconStethoscope, IconUser } from '@tabler/icons-react'
import { useRef, useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de faro-training: la lista de próximas citas, con un botón para
// cancelar cada una. Cancelar no tiene vuelta atrás, así que el botón usa variant="error"
// (el rojo de los tokens component.button) y un Dialog pide confirmarlo antes.
// Las citas son de ejemplo: todavía no hay ninguna agenda de verdad conectada.

export const title = 'Citas'

interface Appointment {
  id: number
  heading: string
  professional: string
  date: string
  cancelled: boolean
}

const initialAppointments: Appointment[] = [
  { id: 1, heading: 'Revisión ginecológica', professional: 'Dra. Marta Ruiz', date: 'Martes 12 de enero, 10:30', cancelled: false },
  { id: 2, heading: 'Consulta de nutrición', professional: 'Laura Gómez, dietista', date: 'Jueves 21 de enero, 17:00', cancelled: false },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [pending, setPending] = useState<Appointment | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const closeDialog = () => setPending(null)

  const confirmCancel = () => {
    if (!pending) return
    setAppointments((current) => current.map((item) => (item.id === pending.id ? { ...item, cancelled: true } : item)))
    setNotice(`Tu cita «${pending.heading}» está cancelada.`)
    setPending(null)
    // El botón que abrió el diálogo desaparece: el foco vuelve al título de la pantalla.
    requestAnimationFrame(() => headingRef.current?.focus())
  }

  return (
    <main className="mx-auto flex max-w-size-container-md flex-col gap-space-lg p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 ref={headingRef} tabIndex={-1} className="text-heading">
          Mis citas
        </h1>
        <p className="text-body text-text-neutral-subtle">Tus próximas citas con el equipo de salud.</p>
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
              description={appointment.date}
              icon={IconStethoscope}
              footer={
                appointment.cancelled ? undefined : (
                  <Button variant="error" iconStart={IconCalendarX} onClick={() => setPending(appointment)}>
                    Cancelar cita
                  </Button>
                )
              }
            >
              <div className="flex flex-col items-start gap-space-xs">
                <p className="flex items-center gap-space-xs text-body">
                  <IconUser aria-hidden="true" />
                  {appointment.professional}
                </p>
                {appointment.cancelled ? <Badge color="error">Cancelada</Badge> : <Badge color="success">Confirmada</Badge>}
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <Dialog
        open={pending !== null}
        onClose={closeDialog}
        heading="¿Cancelar esta cita?"
        description={pending ? `${pending.heading}, ${pending.date}. Si la cancelas, tendrás que pedir una nueva.` : undefined}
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
