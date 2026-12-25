import { IconPill } from '@tabler/icons-react'
import { useState } from 'react'
import { Card, Switch } from '@/components'

// Pantalla de los recordatorios de la medicación de faro-training.
// Cada toma tiene su interruptor: el cambio se aplica al momento, sin botón de guardar
// (contracts/switch.json). Los datos son de ejemplo: todavía no hay ningún servidor conectado.

export const titulo = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del interruptor: qué se toma y a qué hora. */
  label: string
  checked: boolean
}

const initialReminders: Reminder[] = [
  { id: 'calcium', label: 'Calcio y vitamina D · 9:00', checked: true },
  { id: 'hormone-therapy', label: 'Terapia hormonal · 9:00', checked: true },
  { id: 'magnesium', label: 'Magnesio · 14:00', checked: false },
  { id: 'omega-3', label: 'Omega 3 · 21:00', checked: false },
]

export default function RemindersScreen() {
  const [reminders, setReminders] = useState(initialReminders)

  const toggle = (id: string, checked: boolean) => {
    setReminders((current) => current.map((reminder) => (reminder.id === id ? { ...reminder, checked } : reminder)))
  }

  const active = reminders.filter((reminder) => reminder.checked).length

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Recordatorios</h1>
        <p className="text-body text-text-neutral-subtle">
          Elige de qué tomas quieres recibir un aviso. Los cambios se guardan al momento.
        </p>
      </header>

      <Card
        heading="Medicación"
        headingLevel={2}
        icon={IconPill}
        description={`${active} de ${reminders.length} recordatorios activados`}
      >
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
