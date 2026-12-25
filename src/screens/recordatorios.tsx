import { IconBellOff, IconPill } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Card, Switch } from '../components'

// Pantalla de recordatorios de la medicación de faro-training.
// La usuaria activa o desactiva el aviso de cada medicamento.
// Los datos son de ejemplo: todavía no se guardan en ningún sitio.

export const titulo = 'Recordatorios'

interface Recordatorio {
  id: string
  label: string
  description: string
  checked: boolean
}

const recordatoriosDeEjemplo: Recordatorio[] = [
  { id: 'vitamina-d', label: 'Vitamina D', description: '1 cápsula · 9:00', checked: true },
  { id: 'hierro', label: 'Hierro', description: '1 comprimido · 14:00, con la comida', checked: true },
  { id: 'calcio', label: 'Calcio', description: '1 comprimido · 21:00, con la cena', checked: false },
  { id: 'magnesio', label: 'Magnesio', description: '1 sobre · 22:30', checked: true },
  { id: 'omega-3', label: 'Omega 3', description: '2 cápsulas · 9:00', checked: false },
]

function Recordatorios() {
  const [recordatorios, setRecordatorios] = useState(recordatoriosDeEjemplo)

  function cambiar(id: string, checked: boolean) {
    setRecordatorios((anteriores) =>
      anteriores.map((recordatorio) => (recordatorio.id === id ? { ...recordatorio, checked } : recordatorio)),
    )
  }

  const activos = recordatorios.filter((recordatorio) => recordatorio.checked).length
  const ninguno = activos === 0

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Recordatorios de la medicación</h1>
        <p className="text-base text-gray-600">
          Elige de qué medicamentos quieres recibir un aviso. Puedes cambiarlo cuando quieras.
        </p>
      </header>

      <Card
        icon={ninguno ? IconBellOff : IconPill}
        title="Tus medicamentos"
        description={
          <Badge color={ninguno ? 'gray' : 'teal'} size="sm" aria-live="polite">
            {activos} de {recordatorios.length} activados
          </Badge>
        }
      >
        <ul className="flex flex-col divide-y divide-gray-200">
          {recordatorios.map((recordatorio) => (
            <li key={recordatorio.id} className="py-4 first:pt-0 last:pb-0">
              <Switch
                label={recordatorio.label}
                description={recordatorio.description}
                checked={recordatorio.checked}
                onChange={(checked) => cambiar(recordatorio.id, checked)}
              />
            </li>
          ))}
        </ul>
      </Card>

      {ninguno && (
        <p className="text-sm text-gray-600">
          No tienes ningún recordatorio activado. No recibirás avisos de tu medicación.
        </p>
      )}
    </main>
  )
}

export default Recordatorios
