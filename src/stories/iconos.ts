import {
  IconAlertTriangle,
  IconApple,
  IconBarbell,
  IconCheck,
  IconDroplet,
  IconMail,
  IconPlayerPlay,
  IconPlus,
  IconScale,
  IconTrash,
  type TablerIcon,
} from '@tabler/icons-react'

// Iconos que se pueden elegir desde los controles de Storybook.
export const iconos: Record<string, TablerIcon | undefined> = {
  Ninguno: undefined,
  IconPlus,
  IconTrash,
  IconPlayerPlay,
  IconCheck,
  IconAlertTriangle,
  IconMail,
  IconScale,
  IconBarbell,
  IconApple,
  IconDroplet,
}

export const controlIcono = {
  options: Object.keys(iconos),
  mapping: iconos,
  control: { type: 'select' },
} as const
