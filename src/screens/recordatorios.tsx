import { IconBellRinging, IconPill } from '@tabler/icons-react'
import { useState } from 'react'
import { Button, Card, Switch } from '../components'

// Pantalla de recordatorios de la medicación de faro-training. La usuaria
// enciende o apaga el aviso de cada medicamento. Los datos son de ejemplo y
// los cambios no se guardan: todavía no hay ningún servidor conectado.

export const titulo = 'Recordatorios'

interface Recordatorio {
  id: string
  medicamento: string
  dosis: string
  hora: string
  frecuencia: string
  activo: boolean
}

const recordatoriosIniciales: Recordatorio[] = [
  { id: 'vitamina-d', medicamento: 'Vitamina D', dosis: '1 cápsula · 1000 UI', hora: '09:00', frecuencia: 'Todos los días, con el desayuno', activo: true },
  { id: 'hierro', medicamento: 'Hierro', dosis: '1 comprimido · 80 mg', hora: '13:30', frecuencia: 'Todos los días, con zumo de naranja', activo: true },
  { id: 'calcio', medicamento: 'Calcio', dosis: '1 comprimido · 600 mg', hora: '21:00', frecuencia: 'Todos los días, con la cena', activo: true },
  { id: 'magnesio', medicamento: 'Magnesio', dosis: '1 sobre · 300 mg', hora: '22:30', frecuencia: 'Todos los días, antes de dormir', activo: false },
  { id: 'parche', medicamento: 'Parche hormonal', dosis: '1 parche', hora: '10:00', frecuencia: 'Lunes y jueves', activo: true },
]

function Recordatorios() {
  const [recordatorios, setRecordatorios] = useState(recordatoriosIniciales)

  const activos = recordatorios.filter((recordatorio) => recordatorio.activo).length
  const todosActivos = activos === recordatorios.length

  function cambiar(id: string, activo: boolean) {
    setRecordatorios((anteriores) =>
      anteriores.map((recordatorio) => (recordatorio.id === id ? { ...recordatorio, activo } : recordatorio)),
    )
  }

  function cambiarTodos(activo: boolean) {
    setRecordatorios((anteriores) => anteriores.map((recordatorio) => ({ ...recordatorio, activo })))
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 flex-col gap-1">
          <h1 className="text-2xl font-semibold">Recordatorios de la medicación</h1>
          <p className="text-gray-600" aria-live="polite">
            {activos === 0
              ? 'No tienes ningún recordatorio activo.'
              : `${activos} de ${recordatorios.length} recordatorios activos.`}
          </p>
        </div>
        <Button variant="outline" size="sm" icon={IconBellRinging} onClick={() => cambiarTodos(!todosActivos)}>
          {todosActivos ? 'Desactivar todos' : 'Activar todos'}
        </Button>
      </header>

      <ul className="flex flex-col gap-4">
        {recordatorios.map((recordatorio) => (
          <li key={recordatorio.id}>
            <Card
              icon={IconPill}
              title={recordatorio.medicamento}
              description={recordatorio.dosis}
            >
              <Switch
                label={
                  <>
                    Avisarme<span className="sr-only"> de tomar {recordatorio.medicamento}</span> a las{' '}
                    {recordatorio.hora}
                  </>
                }
                description={recordatorio.frecuencia}
                checked={recordatorio.activo}
                onChange={(activo) => cambiar(recordatorio.id, activo)}
              />
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Recordatorios
