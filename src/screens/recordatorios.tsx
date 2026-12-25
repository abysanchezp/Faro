import { IconPill } from '@tabler/icons-react'
import { useState, type ChangeEvent } from 'react'
import { Card, Switch } from '@/components'

// Pantalla de los recordatorios de la medicación: la usuaria activa o desactiva
// el aviso de cada toma con un Switch. El cambio se aplica al momento, sin botón de guardar
// (contracts/switch.json). Los medicamentos son de ejemplo: todavía no hay datos de verdad.
// Cuando el cambio se guarde en el servidor y falle, el interruptor tiene que volver a su
// valor y avisar con un Toast error (guidelines de contracts/switch.json).

export const titulo = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del interruptor: qué se toma y a qué hora. */
  label: string
  checked: boolean
}

const initialReminders: Reminder[] = [
  { id: 'vitamin-d', label: 'Vitamina D a las 9:00', checked: true },
  { id: 'calcium', label: 'Calcio a las 14:00', checked: true },
  { id: 'omega-3', label: 'Omega 3 a las 14:00', checked: false },
  { id: 'magnesium', label: 'Magnesio a las 22:00', checked: true },
]

export default function Reminders() {
  const [reminders, setReminders] = useState(initialReminders)

  const toggle = (id: string) => (event: ChangeEvent<HTMLInputElement>) => {
    const { checked } = event.target
    setReminders((current) => current.map((reminder) => (reminder.id === id ? { ...reminder, checked } : reminder)))
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-md flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Recordatorios de la medicación</h1>
        <p className="text-body text-text-neutral-subtle">
          Elige de qué tomas quieres que te avisemos. El cambio se guarda al momento.
        </p>
      </header>

      <Card heading="Tus tomas de cada día" headingLevel={2} icon={IconPill} description="Te avisaremos a la hora de cada toma.">
        <ul className="flex flex-col gap-space-md">
          {reminders.map((reminder) => (
            <li key={reminder.id}>
              <Switch label={reminder.label} checked={reminder.checked} onChange={toggle(reminder.id)} />
            </li>
          ))}
        </ul>
      </Card>
    </main>
  )
}
