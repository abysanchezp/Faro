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
export const icons: Record<string, TablerIcon | undefined> = {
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

export const iconControl = {
  options: Object.keys(icons),
  mapping: icons,
  control: { type: 'select' },
} as const
