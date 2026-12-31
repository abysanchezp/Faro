import { IconCalendarX, IconStethoscope } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

export const title = 'Citas'

// Pantalla de citas: la próxima cita, con un botón para cancelarla.
// Cancelar no tiene vuelta atrás, así que el botón es variant="error" (rojo) y pide
// confirmación en un Dialog. Al confirmar, un Toast cuenta el resultado.
// El color y las esquinas del botón salen de sus tokens (component.button.background.error
// y component.button.radius): una pantalla no los cambia.

export default function AppointmentsScreen() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isCancelled, setIsCancelled] = useState(false)
  const [isToastVisible, setIsToastVisible] = useState(false)

  const closeDialog = () => setIsDialogOpen(false)

  const cancelAppointment = () => {
    setIsCancelled(true)
    setIsDialogOpen(false)
    setIsToastVisible(true)
  }

  return (
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <h1 className="text-heading">Citas</h1>

      <section aria-labelledby="next-appointment" className="flex flex-col gap-space-md">
        <h2 id="next-appointment" className="text-title">
          Próxima cita
        </h2>
        <Card
          headingLevel={3}
          icon={IconStethoscope}
          heading="Revisión ginecológica"
          description="Jueves 14 de enero · 10:30"
          footer={
            !isCancelled && (
              <Button variant="error" iconStart={IconCalendarX} onClick={() => setIsDialogOpen(true)}>
                Cancelar cita
              </Button>
            )
          }
        >
          <div className="flex flex-col items-start gap-space-sm">
            {isCancelled ? <Badge color="neutral">Cancelada</Badge> : <Badge color="success">Confirmada</Badge>}
            <p className="text-body">Centro de Salud Delicias · Consulta 4</p>
          </div>
        </Card>
      </section>

      <Dialog
        open={isDialogOpen}
        onClose={closeDialog}
        heading="¿Cancelar esta cita?"
        description="Perderás la hora reservada y tendrás que pedir una nueva."
        footer={
          <>
            <Button variant="secondary" onClick={closeDialog}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={cancelAppointment}>
              Cancelar cita
            </Button>
          </>
        }
      />

      {isToastVisible && (
        <div className="fixed inset-x-space-lg bottom-space-lg flex justify-center">
          <Toast color="success" heading="Cita cancelada" onClose={() => setIsToastVisible(false)}>
            Puedes pedir una nueva cuando quieras.
          </Toast>
        </div>
      )}
    </main>
  )
}
