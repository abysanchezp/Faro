import { useState } from 'react'
import { IconPill } from '@tabler/icons-react'
import { Card, Switch } from '@/components'

// Pantalla de los recordatorios de la medicación: un interruptor por toma.
// El cambio se aplica al momento, sin botón de guardar (contracts/switch.json).
// Los interruptores van en una sola Card, uno debajo de otro y con el mismo hueco.

export const titulo = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del interruptor: la medicación y su hora (máximo 40 letras, contracts/switch.json). */
  label: string
  checked: boolean
}

const initialReminders: Reminder[] = [
  { id: 'vitamin-d', label: 'Vitamina D a las 9:00', checked: true },
  { id: 'calcium', label: 'Calcio a las 14:00', checked: true },
  { id: 'magnesium', label: 'Magnesio a las 22:00', checked: false },
  { id: 'omega-3', label: 'Omega 3 a las 21:00', checked: false },
]

export default function RemindersScreen() {
  const [reminders, setReminders] = useState(initialReminders)

  const toggle = (id: string, checked: boolean) =>
    setReminders((current) => current.map((reminder) => (reminder.id === id ? { ...reminder, checked } : reminder)))

  const activeCount = reminders.filter((reminder) => reminder.checked).length

  return (
    <main className="mx-auto flex w-full max-w-size-container-md flex-col gap-space-xl px-space-md py-space-xl">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Recordatorios</h1>
        <p className="text-body text-text-neutral-subtle">
          Activa los avisos que quieres recibir a la hora de cada toma.
        </p>
      </header>

      <Card
        heading="Medicación"
        headingLevel={2}
        icon={IconPill}
        description={`${activeCount} de ${reminders.length} activos`}
      >
        <ul className="flex flex-col items-start gap-space-md">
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
