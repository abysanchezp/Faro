import { IconBell, IconBellOff, IconPill } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Switch } from '../components'

// Pantalla de recordatorios de la medicación de faro-training.
// La usuaria activa o desactiva cada recordatorio con su interruptor.
// Los medicamentos son de ejemplo: todavía no hay datos reales conectados.

export const titulo = 'Recordatorios'

interface Recordatorio {
  id: string
  medicamento: string
  dosis: string
  hora: string
  activo: boolean
}

const recordatoriosIniciales: Recordatorio[] = [
  { id: 'vitamina-d', medicamento: 'Vitamina D', dosis: '1 cápsula', hora: '09:00', activo: true },
  { id: 'calcio', medicamento: 'Calcio', dosis: '1 comprimido', hora: '14:00', activo: true },
  { id: 'hierro', medicamento: 'Hierro', dosis: '1 comprimido, en ayunas', hora: '08:00', activo: false },
  { id: 'magnesio', medicamento: 'Magnesio', dosis: '1 sobre', hora: '22:00', activo: true },
  { id: 'parche', medicamento: 'Parche hormonal', dosis: 'Cambiar el parche', hora: '10:00', activo: false },
]

function Recordatorios() {
  const [recordatorios, setRecordatorios] = useState(recordatoriosIniciales)

  const ordenados = [...recordatorios].sort((a, b) => a.hora.localeCompare(b.hora))
  const activos = recordatorios.filter((recordatorio) => recordatorio.activo).length
  const todosActivos = activos === recordatorios.length

  function cambiar(id: string, activo: boolean) {
    setRecordatorios((anteriores) =>
      anteriores.map((recordatorio) => (recordatorio.id === id ? { ...recordatorio, activo } : recordatorio)),
    )
  }

  function cambiarTodos() {
    setRecordatorios((anteriores) => anteriores.map((recordatorio) => ({ ...recordatorio, activo: !todosActivos })))
  }

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-8">
      <Card
        icon={IconPill}
        title="Recordatorios de medicación"
        description="Elige de qué medicamentos quieres recibir un aviso cada día."
        footer={
          <>
            <Badge color={activos > 0 ? 'green' : 'gray'} icon={activos > 0 ? IconBell : IconBellOff} aria-live="polite">
              {activos} de {recordatorios.length} activos
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              icon={todosActivos ? IconBellOff : IconBell}
              onClick={cambiarTodos}
              className="ml-auto"
            >
              {todosActivos ? 'Desactivar todos' : 'Activar todos'}
            </Button>
          </>
        }
      >
        <ul className="flex flex-col divide-y divide-gray-200">
          {ordenados.map((recordatorio) => (
            <li key={recordatorio.id} className="py-4 first:pt-0 last:pb-0">
              <Switch
                label={recordatorio.medicamento}
                hint={`${recordatorio.hora} · ${recordatorio.dosis}`}
                checked={recordatorio.activo}
                onChange={(evento) => cambiar(recordatorio.id, evento.target.checked)}
              />
            </li>
          ))}
        </ul>
      </Card>
    </main>
  )
}

export default Recordatorios
