import { useState } from 'react'
import { Card, Heading, Switch, Text } from '@/components'

// Recordatorios de la medicación: la usuaria activa o desactiva el aviso de cada toma.
// El cambio se aplica al momento, sin botón de guardar (contrato de Switch).

export const title = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del interruptor: la medicación y la hora de la toma. */
  label: string
}

const reminders: Reminder[] = [
  { id: 'calcium', label: 'Calcio y vitamina D, 9:00' },
  { id: 'omega', label: 'Omega 3, 14:00' },
  { id: 'magnesium', label: 'Magnesio, 21:00' },
  { id: 'hormones', label: 'Terapia hormonal, 22:00' },
]

export default function MedicationRemindersScreen() {
  // Si más adelante se guarda en el servidor y falla, el interruptor vuelve a su valor y avisa con un Toast error.
  const [active, setActive] = useState<Record<string, boolean>>({
    calcium: true,
    omega: false,
    magnesium: true,
    hormones: true,
  })

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <div className="flex flex-col gap-space-sm">
        <Heading level={1}>Recordatorios</Heading>
        <Text variant="secondary">
          Elige qué tomas quieres que te recordemos. Te avisaremos a la hora de cada una. Los cambios se guardan al momento.
        </Text>
      </div>

      <Card heading="Medicación de cada día" headingLevel={2}>
        <ul className="flex flex-col gap-space-md">
          {reminders.map((reminder) => (
            <li key={reminder.id}>
              <Switch
                label={reminder.label}
                checked={active[reminder.id]}
                onChange={(event) => setActive((current) => ({ ...current, [reminder.id]: event.target.checked }))}
              />
            </li>
          ))}
        </ul>
      </Card>
    </main>
  )
}
