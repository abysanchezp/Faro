import { useState } from 'react'
import { Card, Heading, Switch, Text } from '@/components'

// Pantalla de los recordatorios de la medicación: un interruptor por toma.
// Cada cambio se aplica al momento, sin botón de guardar (contrato de Switch).
// Los datos son de ejemplo; en la app vendrán de la cuenta de la usuaria.

export const title = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del interruptor: el medicamento y la hora de la toma. */
  label: string
  checked: boolean
}

const initialReminders: Reminder[] = [
  { id: 'vitamin-d', label: 'Vitamina D · 9:00', checked: true },
  { id: 'calcium', label: 'Calcio · 14:00', checked: true },
  { id: 'magnesium', label: 'Magnesio · 21:00', checked: false },
]

export default function MedicationRemindersScreen() {
  const [reminders, setReminders] = useState(initialReminders)

  const toggle = (id: string, checked: boolean) =>
    setReminders((current) => current.map((reminder) => (reminder.id === id ? { ...reminder, checked } : reminder)))

  return (
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-lg p-space-lg">
      <div className="flex flex-col gap-space-xs">
        <Heading level={1}>Recordatorios de la medicación</Heading>
        <Text variant="secondary">Elige de qué tomas quieres que te avisemos. El cambio se guarda al momento.</Text>
      </div>

      <Card heading="Tus tomas" headingLevel={2} description="Te avisamos a la hora de cada una.">
        <ul className="flex flex-col gap-space-md">
          {reminders.map((reminder) => (
            <li key={reminder.id}>
              <Switch
                label={reminder.label}
                name={reminder.id}
                checked={reminder.checked}
                onChange={(event) => toggle(reminder.id, event.target.checked)}
              />
            </li>
          ))}
        </ul>
      </Card>
    </main>
  )
}
