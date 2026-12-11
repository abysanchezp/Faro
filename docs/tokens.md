# Tokens y clases de Tailwind

> Archivo generado por scripts/build-tokens.mjs a partir de tokens/tokens.json. No lo edites a mano: cambia tokens/tokens.json y ejecuta npm run tokens.

Cada token semántico y de componente tiene una **clase de Tailwind** con su nombre. Esta tabla dice cuál usar.

- **La clase de la tabla es la principal**, pero la misma variable sirve con otras utilidades del mismo tipo. Por ejemplo, un color de fondo también funciona con `text-` o `border-`, y un espaciado con `p-`, `m-`, `gap-`, `w-` o `h-`.
- **El valor en reposo (`default`) no se repite en la clase:** `semantic.color.background.brand.default` es `bg-background-brand`.
- **Los tres tokens de un estilo de texto (tamaño, interlineado y peso) comparten una clase:** `text-heading` aplica los tres a la vez.
- **Los dos tokens de una rueda de carga (duración y curva) comparten una clase:** `animate-button-spinner` la hace girar con los dos.
- **Los tokens primitivos no tienen clase:** solo existen como variables CSS en `src/styles/tokens.css`, para que los usen los otros niveles.

## Anillo de foco

El foco del teclado se marca con un **anillo doble**: uno de color, separado del elemento por un hueco blanco, y otro blanco por fuera, para que se vea sobre cualquier fondo (ver `docs/accesibilidad.md`). Cada clase pinta los dos anillos a la vez con sus tokens. Se usa con `focus-visible:` (botones y enlaces) o con `focus:` (campos de texto).

| Clase | Anillo de color | Anillo blanco | Grosor de cada anillo |
|---|---|---|---|
| `focus-ring` | `semantic.color.border.focus.default` | `semantic.color.border.focus.inverted` | `semantic.border-width.focus` |
| `focus-ring-button` | `component.button.border.focus.default` | `component.button.border.focus.inverted` | `component.button.border-width.focus` |
| `focus-ring-input` | `component.input.border.focus.default` | `component.input.border.focus.inverted` | `component.input.border-width.focus` |

## Semánticos (115)

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `semantic.color.background.neutral.default` | `bg-background-neutral` | `--semantic-color-background-neutral-default` |
| `semantic.color.background.neutral.subtle` | `bg-background-neutral-subtle` | `--semantic-color-background-neutral-subtle` |
| `semantic.color.background.neutral.strong` | `bg-background-neutral-strong` | `--semantic-color-background-neutral-strong` |
| `semantic.color.background.neutral.inverted` | `bg-background-neutral-inverted` | `--semantic-color-background-neutral-inverted` |
| `semantic.color.background.neutral.hover` | `bg-background-neutral-hover` | `--semantic-color-background-neutral-hover` |
| `semantic.color.background.neutral.pressed` | `bg-background-neutral-pressed` | `--semantic-color-background-neutral-pressed` |
| `semantic.color.background.neutral.disabled` | `bg-background-neutral-disabled` | `--semantic-color-background-neutral-disabled` |
| `semantic.color.background.brand.default` | `bg-background-brand` | `--semantic-color-background-brand-default` |
| `semantic.color.background.brand.subtle.default` | `bg-background-brand-subtle` | `--semantic-color-background-brand-subtle-default` |
| `semantic.color.background.brand.subtle.hover` | `bg-background-brand-subtle-hover` | `--semantic-color-background-brand-subtle-hover` |
| `semantic.color.background.brand.subtle.pressed` | `bg-background-brand-subtle-pressed` | `--semantic-color-background-brand-subtle-pressed` |
| `semantic.color.background.brand.hover` | `bg-background-brand-hover` | `--semantic-color-background-brand-hover` |
| `semantic.color.background.brand.pressed` | `bg-background-brand-pressed` | `--semantic-color-background-brand-pressed` |
| `semantic.color.background.info.default` | `bg-background-info` | `--semantic-color-background-info-default` |
| `semantic.color.background.info.subtle` | `bg-background-info-subtle` | `--semantic-color-background-info-subtle` |
| `semantic.color.background.success.default` | `bg-background-success` | `--semantic-color-background-success-default` |
| `semantic.color.background.success.subtle` | `bg-background-success-subtle` | `--semantic-color-background-success-subtle` |
| `semantic.color.background.warning.default` | `bg-background-warning` | `--semantic-color-background-warning-default` |
| `semantic.color.background.warning.subtle` | `bg-background-warning-subtle` | `--semantic-color-background-warning-subtle` |
| `semantic.color.background.error.default` | `bg-background-error` | `--semantic-color-background-error-default` |
| `semantic.color.background.error.subtle` | `bg-background-error-subtle` | `--semantic-color-background-error-subtle` |
| `semantic.color.background.error.hover` | `bg-background-error-hover` | `--semantic-color-background-error-hover` |
| `semantic.color.background.error.pressed` | `bg-background-error-pressed` | `--semantic-color-background-error-pressed` |
| `semantic.color.text.neutral.default` | `text-text-neutral` | `--semantic-color-text-neutral-default` |
| `semantic.color.text.neutral.subtle` | `text-text-neutral-subtle` | `--semantic-color-text-neutral-subtle` |
| `semantic.color.text.neutral.inverted` | `text-text-neutral-inverted` | `--semantic-color-text-neutral-inverted` |
| `semantic.color.text.neutral.disabled` | `text-text-neutral-disabled` | `--semantic-color-text-neutral-disabled` |
| `semantic.color.text.brand.default` | `text-text-brand` | `--semantic-color-text-brand-default` |
| `semantic.color.text.brand.inverted` | `text-text-brand-inverted` | `--semantic-color-text-brand-inverted` |
| `semantic.color.text.info.default` | `text-text-info` | `--semantic-color-text-info-default` |
| `semantic.color.text.info.inverted` | `text-text-info-inverted` | `--semantic-color-text-info-inverted` |
| `semantic.color.text.success.default` | `text-text-success` | `--semantic-color-text-success-default` |
| `semantic.color.text.success.inverted` | `text-text-success-inverted` | `--semantic-color-text-success-inverted` |
| `semantic.color.text.warning.default` | `text-text-warning` | `--semantic-color-text-warning-default` |
| `semantic.color.text.warning.inverted` | `text-text-warning-inverted` | `--semantic-color-text-warning-inverted` |
| `semantic.color.text.error.default` | `text-text-error` | `--semantic-color-text-error-default` |
| `semantic.color.text.error.inverted` | `text-text-error-inverted` | `--semantic-color-text-error-inverted` |
| `semantic.color.icon.neutral.default` | `text-icon-neutral` | `--semantic-color-icon-neutral-default` |
| `semantic.color.icon.neutral.subtle` | `text-icon-neutral-subtle` | `--semantic-color-icon-neutral-subtle` |
| `semantic.color.icon.neutral.inverted` | `text-icon-neutral-inverted` | `--semantic-color-icon-neutral-inverted` |
| `semantic.color.icon.neutral.disabled` | `text-icon-neutral-disabled` | `--semantic-color-icon-neutral-disabled` |
| `semantic.color.icon.brand.default` | `text-icon-brand` | `--semantic-color-icon-brand-default` |
| `semantic.color.icon.brand.inverted` | `text-icon-brand-inverted` | `--semantic-color-icon-brand-inverted` |
| `semantic.color.icon.info.default` | `text-icon-info` | `--semantic-color-icon-info-default` |
| `semantic.color.icon.info.inverted` | `text-icon-info-inverted` | `--semantic-color-icon-info-inverted` |
| `semantic.color.icon.success.default` | `text-icon-success` | `--semantic-color-icon-success-default` |
| `semantic.color.icon.success.inverted` | `text-icon-success-inverted` | `--semantic-color-icon-success-inverted` |
| `semantic.color.icon.warning.default` | `text-icon-warning` | `--semantic-color-icon-warning-default` |
| `semantic.color.icon.warning.inverted` | `text-icon-warning-inverted` | `--semantic-color-icon-warning-inverted` |
| `semantic.color.icon.error.default` | `text-icon-error` | `--semantic-color-icon-error-default` |
| `semantic.color.icon.error.inverted` | `text-icon-error-inverted` | `--semantic-color-icon-error-inverted` |
| `semantic.color.border.neutral.default` | `border-border-neutral` | `--semantic-color-border-neutral-default` |
| `semantic.color.border.neutral.strong` | `border-border-neutral-strong` | `--semantic-color-border-neutral-strong` |
| `semantic.color.border.neutral.hover` | `border-border-neutral-hover` | `--semantic-color-border-neutral-hover` |
| `semantic.color.border.brand` | `border-border-brand` | `--semantic-color-border-brand` |
| `semantic.color.border.info` | `border-border-info` | `--semantic-color-border-info` |
| `semantic.color.border.success` | `border-border-success` | `--semantic-color-border-success` |
| `semantic.color.border.warning` | `border-border-warning` | `--semantic-color-border-warning` |
| `semantic.color.border.error` | `border-border-error` | `--semantic-color-border-error` |
| `semantic.color.border.focus.default` | `outline-border-focus` | `--semantic-color-border-focus-default` |
| `semantic.color.border.focus.inverted` | `outline-border-focus-inverted` | `--semantic-color-border-focus-inverted` |
| `semantic.font-size.display` | `text-display` | `--semantic-font-size-display` |
| `semantic.font-size.heading` | `text-heading` | `--semantic-font-size-heading` |
| `semantic.font-size.title` | `text-title` | `--semantic-font-size-title` |
| `semantic.font-size.body` | `text-body` | `--semantic-font-size-body` |
| `semantic.font-size.label` | `text-label` | `--semantic-font-size-label` |
| `semantic.font-size.caption` | `text-caption` | `--semantic-font-size-caption` |
| `semantic.line-height.display` | `text-display` | `--semantic-line-height-display` |
| `semantic.line-height.heading` | `text-heading` | `--semantic-line-height-heading` |
| `semantic.line-height.title` | `text-title` | `--semantic-line-height-title` |
| `semantic.line-height.body` | `text-body` | `--semantic-line-height-body` |
| `semantic.line-height.label` | `text-label` | `--semantic-line-height-label` |
| `semantic.line-height.caption` | `text-caption` | `--semantic-line-height-caption` |
| `semantic.font-weight.display` | `text-display` | `--semantic-font-weight-display` |
| `semantic.font-weight.heading` | `text-heading` | `--semantic-font-weight-heading` |
| `semantic.font-weight.title` | `text-title` | `--semantic-font-weight-title` |
| `semantic.font-weight.body` | `text-body` | `--semantic-font-weight-body` |
| `semantic.font-weight.label` | `text-label` | `--semantic-font-weight-label` |
| `semantic.font-weight.caption` | `text-caption` | `--semantic-font-weight-caption` |
| `semantic.space.none` | `p-space-none` | `--semantic-space-none` |
| `semantic.space.2xs` | `p-space-2xs` | `--semantic-space-2xs` |
| `semantic.space.xs` | `p-space-xs` | `--semantic-space-xs` |
| `semantic.space.sm` | `p-space-sm` | `--semantic-space-sm` |
| `semantic.space.md` | `p-space-md` | `--semantic-space-md` |
| `semantic.space.lg` | `p-space-lg` | `--semantic-space-lg` |
| `semantic.space.xl` | `p-space-xl` | `--semantic-space-xl` |
| `semantic.space.2xl` | `p-space-2xl` | `--semantic-space-2xl` |
| `semantic.space.3xl` | `p-space-3xl` | `--semantic-space-3xl` |
| `semantic.space.4xl` | `p-space-4xl` | `--semantic-space-4xl` |
| `semantic.radius.none` | `rounded-radius-none` | `--semantic-radius-none` |
| `semantic.radius.sm` | `rounded-radius-sm` | `--semantic-radius-sm` |
| `semantic.radius.md` | `rounded-radius-md` | `--semantic-radius-md` |
| `semantic.radius.lg` | `rounded-radius-lg` | `--semantic-radius-lg` |
| `semantic.radius.xl` | `rounded-radius-xl` | `--semantic-radius-xl` |
| `semantic.radius.full` | `rounded-radius-full` | `--semantic-radius-full` |
| `semantic.border-width.default` | `border-width-default` | `--semantic-border-width-default` |
| `semantic.border-width.strong` | `border-width-strong` | `--semantic-border-width-strong` |
| `semantic.border-width.focus` | `outline-width-focus` | `--semantic-border-width-focus` |
| `semantic.size.control.sm` | `h-size-control-sm` | `--semantic-size-control-sm` |
| `semantic.size.control.md` | `h-size-control-md` | `--semantic-size-control-md` |
| `semantic.size.control.lg` | `h-size-control-lg` | `--semantic-size-control-lg` |
| `semantic.size.icon.sm` | `size-size-icon-sm` | `--semantic-size-icon-sm` |
| `semantic.size.icon.md` | `size-size-icon-md` | `--semantic-size-icon-md` |
| `semantic.size.icon.lg` | `size-size-icon-lg` | `--semantic-size-icon-lg` |
| `semantic.size.icon-container` | `size-size-icon-container` | `--semantic-size-icon-container` |
| `semantic.size.container.sm` | `max-w-size-container-sm` | `--semantic-size-container-sm` |
| `semantic.elevation.sm` | `shadow-elevation-sm` | `--semantic-elevation-sm` |
| `semantic.elevation.md` | `shadow-elevation-md` | `--semantic-elevation-md` |
| `semantic.elevation.lg` | `shadow-elevation-lg` | `--semantic-elevation-lg` |
| `semantic.stroke-width.default` | `stroke-width-default` | `--semantic-stroke-width-default` |
| `semantic.stroke-width.thin` | `stroke-width-thin` | `--semantic-stroke-width-thin` |
| `semantic.motion.duration.fast` | `duration-motion-fast` | `--semantic-motion-duration-fast` |
| `semantic.motion.duration.slow` | `duration-motion-slow` | `--semantic-motion-duration-slow` |
| `semantic.motion.easing.standard` | `ease-motion-standard` | `--semantic-motion-easing-standard` |
| `semantic.motion.easing.linear` | `ease-motion-linear` | `--semantic-motion-easing-linear` |

## Componentes (163)

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `component.button.background.brand.default` | `bg-button-background-brand` | `--component-button-background-brand-default` |
| `component.button.background.brand.hover` | `bg-button-background-brand-hover` | `--component-button-background-brand-hover` |
| `component.button.background.brand.pressed` | `bg-button-background-brand-pressed` | `--component-button-background-brand-pressed` |
| `component.button.background.neutral.hover` | `bg-button-background-neutral-hover` | `--component-button-background-neutral-hover` |
| `component.button.background.neutral.pressed` | `bg-button-background-neutral-pressed` | `--component-button-background-neutral-pressed` |
| `component.button.background.neutral.disabled` | `bg-button-background-neutral-disabled` | `--component-button-background-neutral-disabled` |
| `component.button.background.error.default` | `bg-button-background-error` | `--component-button-background-error-default` |
| `component.button.background.error.hover` | `bg-button-background-error-hover` | `--component-button-background-error-hover` |
| `component.button.background.error.pressed` | `bg-button-background-error-pressed` | `--component-button-background-error-pressed` |
| `component.button.text.brand.default` | `text-button-text-brand` | `--component-button-text-brand-default` |
| `component.button.text.brand.inverted` | `text-button-text-brand-inverted` | `--component-button-text-brand-inverted` |
| `component.button.text.error.inverted` | `text-button-text-error-inverted` | `--component-button-text-error-inverted` |
| `component.button.text.neutral.disabled` | `text-button-text-neutral-disabled` | `--component-button-text-neutral-disabled` |
| `component.button.icon.brand.default` | `text-button-icon-brand` | `--component-button-icon-brand-default` |
| `component.button.icon.brand.inverted` | `text-button-icon-brand-inverted` | `--component-button-icon-brand-inverted` |
| `component.button.icon.error.inverted` | `text-button-icon-error-inverted` | `--component-button-icon-error-inverted` |
| `component.button.icon.neutral.disabled` | `text-button-icon-neutral-disabled` | `--component-button-icon-neutral-disabled` |
| `component.button.border.brand` | `border-button-border-brand` | `--component-button-border-brand` |
| `component.button.border.neutral.disabled` | `border-button-border-neutral-disabled` | `--component-button-border-neutral-disabled` |
| `component.button.border.focus.default` | `outline-button-border-focus` | `--component-button-border-focus-default` |
| `component.button.border.focus.inverted` | `outline-button-border-focus-inverted` | `--component-button-border-focus-inverted` |
| `component.button.border-width.default` | `border-width-button-border-width` | `--component-button-border-width-default` |
| `component.button.border-width.focus` | `outline-width-button-border-width-focus` | `--component-button-border-width-focus` |
| `component.button.radius` | `rounded-button-radius` | `--component-button-radius` |
| `component.button.height.sm` | `h-button-height-sm` | `--component-button-height-sm` |
| `component.button.height.md` | `h-button-height-md` | `--component-button-height-md` |
| `component.button.height.lg` | `h-button-height-lg` | `--component-button-height-lg` |
| `component.button.padding-x.sm` | `px-button-padding-x-sm` | `--component-button-padding-x-sm` |
| `component.button.padding-x.md` | `px-button-padding-x-md` | `--component-button-padding-x-md` |
| `component.button.padding-x.lg` | `px-button-padding-x-lg` | `--component-button-padding-x-lg` |
| `component.button.gap.sm` | `gap-button-gap-sm` | `--component-button-gap-sm` |
| `component.button.gap.md` | `gap-button-gap-md` | `--component-button-gap-md` |
| `component.button.gap.lg` | `gap-button-gap-lg` | `--component-button-gap-lg` |
| `component.button.icon-size.sm` | `size-button-icon-size-sm` | `--component-button-icon-size-sm` |
| `component.button.icon-size.md` | `size-button-icon-size-md` | `--component-button-icon-size-md` |
| `component.button.icon-size.lg` | `size-button-icon-size-lg` | `--component-button-icon-size-lg` |
| `component.button.font-size` | `text-button` | `--component-button-font-size` |
| `component.button.line-height` | `text-button` | `--component-button-line-height` |
| `component.button.font-weight` | `text-button` | `--component-button-font-weight` |
| `component.button.icon-stroke` | `stroke-width-button-icon-stroke` | `--component-button-icon-stroke` |
| `component.button.transition.duration` | `duration-button-transition` | `--component-button-transition-duration` |
| `component.button.transition.easing` | `ease-button-transition` | `--component-button-transition-easing` |
| `component.button.spinner.duration` | `animate-button-spinner` | `--component-button-spinner-duration` |
| `component.button.spinner.easing` | `animate-button-spinner` | `--component-button-spinner-easing` |
| `component.input.background.neutral.default` | `bg-input-background-neutral` | `--component-input-background-neutral-default` |
| `component.input.background.neutral.disabled` | `bg-input-background-neutral-disabled` | `--component-input-background-neutral-disabled` |
| `component.input.text.neutral.default` | `text-input-text-neutral` | `--component-input-text-neutral-default` |
| `component.input.text.neutral.subtle` | `text-input-text-neutral-subtle` | `--component-input-text-neutral-subtle` |
| `component.input.text.neutral.disabled` | `text-input-text-neutral-disabled` | `--component-input-text-neutral-disabled` |
| `component.input.text.error` | `text-input-text-error` | `--component-input-text-error` |
| `component.input.icon.neutral` | `text-input-icon-neutral` | `--component-input-icon-neutral` |
| `component.input.icon.error` | `text-input-icon-error` | `--component-input-icon-error` |
| `component.input.border.neutral.default` | `border-input-border-neutral` | `--component-input-border-neutral-default` |
| `component.input.border.neutral.hover` | `border-input-border-neutral-hover` | `--component-input-border-neutral-hover` |
| `component.input.border.error` | `border-input-border-error` | `--component-input-border-error` |
| `component.input.border.focus.default` | `outline-input-border-focus` | `--component-input-border-focus-default` |
| `component.input.border.focus.inverted` | `outline-input-border-focus-inverted` | `--component-input-border-focus-inverted` |
| `component.input.border-width.default` | `border-width-input-border-width` | `--component-input-border-width-default` |
| `component.input.border-width.focus` | `outline-width-input-border-width-focus` | `--component-input-border-width-focus` |
| `component.input.radius` | `rounded-input-radius` | `--component-input-radius` |
| `component.input.height.sm` | `h-input-height-sm` | `--component-input-height-sm` |
| `component.input.height.md` | `h-input-height-md` | `--component-input-height-md` |
| `component.input.height.lg` | `h-input-height-lg` | `--component-input-height-lg` |
| `component.input.padding-x.sm` | `px-input-padding-x-sm` | `--component-input-padding-x-sm` |
| `component.input.padding-x.md` | `px-input-padding-x-md` | `--component-input-padding-x-md` |
| `component.input.padding-x.lg` | `px-input-padding-x-lg` | `--component-input-padding-x-lg` |
| `component.input.gap` | `gap-input-gap` | `--component-input-gap` |
| `component.input.gap-icon` | `gap-input-gap-icon` | `--component-input-gap-icon` |
| `component.input.gap-message` | `gap-input-gap-message` | `--component-input-gap-message` |
| `component.input.icon-size.sm` | `size-input-icon-size-sm` | `--component-input-icon-size-sm` |
| `component.input.icon-size.md` | `size-input-icon-size-md` | `--component-input-icon-size-md` |
| `component.input.icon-size.lg` | `size-input-icon-size-lg` | `--component-input-icon-size-lg` |
| `component.input.message-icon-size` | `size-input-message-icon-size` | `--component-input-message-icon-size` |
| `component.input.font-size.label` | `text-input-label` | `--component-input-font-size-label` |
| `component.input.font-size.value` | `text-input-value` | `--component-input-font-size-value` |
| `component.input.font-size.message` | `text-input-message` | `--component-input-font-size-message` |
| `component.input.line-height.label` | `text-input-label` | `--component-input-line-height-label` |
| `component.input.line-height.value` | `text-input-value` | `--component-input-line-height-value` |
| `component.input.line-height.message` | `text-input-message` | `--component-input-line-height-message` |
| `component.input.font-weight.label` | `text-input-label` | `--component-input-font-weight-label` |
| `component.input.font-weight.value` | `text-input-value` | `--component-input-font-weight-value` |
| `component.input.font-weight.message` | `text-input-message` | `--component-input-font-weight-message` |
| `component.input.icon-stroke` | `stroke-width-input-icon-stroke` | `--component-input-icon-stroke` |
| `component.input.message-icon-stroke` | `stroke-width-input-message-icon-stroke` | `--component-input-message-icon-stroke` |
| `component.input.transition.duration` | `duration-input-transition` | `--component-input-transition-duration` |
| `component.input.transition.easing` | `ease-input-transition` | `--component-input-transition-easing` |
| `component.card.background.neutral.default` | `bg-card-background-neutral` | `--component-card-background-neutral-default` |
| `component.card.background.neutral.subtle` | `bg-card-background-neutral-subtle` | `--component-card-background-neutral-subtle` |
| `component.card.background.brand.subtle` | `bg-card-background-brand-subtle` | `--component-card-background-brand-subtle` |
| `component.card.text.neutral.default` | `text-card-text-neutral` | `--component-card-text-neutral-default` |
| `component.card.text.neutral.subtle` | `text-card-text-neutral-subtle` | `--component-card-text-neutral-subtle` |
| `component.card.icon.brand` | `text-card-icon-brand` | `--component-card-icon-brand` |
| `component.card.border.neutral` | `border-card-border-neutral` | `--component-card-border-neutral` |
| `component.card.border-width` | `border-width-card-border-width` | `--component-card-border-width` |
| `component.card.radius.default` | `rounded-card-radius` | `--component-card-radius-default` |
| `component.card.radius.icon` | `rounded-card-radius-icon` | `--component-card-radius-icon` |
| `component.card.padding` | `p-card-padding` | `--component-card-padding` |
| `component.card.gap.content` | `gap-card-gap-content` | `--component-card-gap-content` |
| `component.card.gap.header` | `gap-card-gap-header` | `--component-card-gap-header` |
| `component.card.gap.title` | `gap-card-gap-title` | `--component-card-gap-title` |
| `component.card.gap.footer` | `gap-card-gap-footer` | `--component-card-gap-footer` |
| `component.card.icon-size` | `size-card-icon-size` | `--component-card-icon-size` |
| `component.card.icon-container-size` | `size-card-icon-container-size` | `--component-card-icon-container-size` |
| `component.card.font-size.title` | `text-card-title` | `--component-card-font-size-title` |
| `component.card.font-size.description` | `text-card-description` | `--component-card-font-size-description` |
| `component.card.line-height.title` | `text-card-title` | `--component-card-line-height-title` |
| `component.card.line-height.description` | `text-card-description` | `--component-card-line-height-description` |
| `component.card.font-weight.title` | `text-card-title` | `--component-card-font-weight-title` |
| `component.card.font-weight.description` | `text-card-description` | `--component-card-font-weight-description` |
| `component.card.elevation` | `shadow-card-elevation` | `--component-card-elevation` |
| `component.card.icon-stroke` | `stroke-width-card-icon-stroke` | `--component-card-icon-stroke` |
| `component.badge.background.neutral.subtle` | `bg-badge-background-neutral-subtle` | `--component-badge-background-neutral-subtle` |
| `component.badge.background.neutral.inverted` | `bg-badge-background-neutral-inverted` | `--component-badge-background-neutral-inverted` |
| `component.badge.background.brand.subtle` | `bg-badge-background-brand-subtle` | `--component-badge-background-brand-subtle` |
| `component.badge.background.brand.default` | `bg-badge-background-brand` | `--component-badge-background-brand-default` |
| `component.badge.background.success.subtle` | `bg-badge-background-success-subtle` | `--component-badge-background-success-subtle` |
| `component.badge.background.success.default` | `bg-badge-background-success` | `--component-badge-background-success-default` |
| `component.badge.background.warning.subtle` | `bg-badge-background-warning-subtle` | `--component-badge-background-warning-subtle` |
| `component.badge.background.warning.default` | `bg-badge-background-warning` | `--component-badge-background-warning-default` |
| `component.badge.background.error.subtle` | `bg-badge-background-error-subtle` | `--component-badge-background-error-subtle` |
| `component.badge.background.error.default` | `bg-badge-background-error` | `--component-badge-background-error-default` |
| `component.badge.background.info.subtle` | `bg-badge-background-info-subtle` | `--component-badge-background-info-subtle` |
| `component.badge.background.info.default` | `bg-badge-background-info` | `--component-badge-background-info-default` |
| `component.badge.text.neutral.default` | `text-badge-text-neutral` | `--component-badge-text-neutral-default` |
| `component.badge.text.neutral.inverted` | `text-badge-text-neutral-inverted` | `--component-badge-text-neutral-inverted` |
| `component.badge.text.brand.default` | `text-badge-text-brand` | `--component-badge-text-brand-default` |
| `component.badge.text.brand.inverted` | `text-badge-text-brand-inverted` | `--component-badge-text-brand-inverted` |
| `component.badge.text.success.default` | `text-badge-text-success` | `--component-badge-text-success-default` |
| `component.badge.text.success.inverted` | `text-badge-text-success-inverted` | `--component-badge-text-success-inverted` |
| `component.badge.text.warning.default` | `text-badge-text-warning` | `--component-badge-text-warning-default` |
| `component.badge.text.warning.inverted` | `text-badge-text-warning-inverted` | `--component-badge-text-warning-inverted` |
| `component.badge.text.error.default` | `text-badge-text-error` | `--component-badge-text-error-default` |
| `component.badge.text.error.inverted` | `text-badge-text-error-inverted` | `--component-badge-text-error-inverted` |
| `component.badge.text.info.default` | `text-badge-text-info` | `--component-badge-text-info-default` |
| `component.badge.text.info.inverted` | `text-badge-text-info-inverted` | `--component-badge-text-info-inverted` |
| `component.badge.icon.neutral.default` | `text-badge-icon-neutral` | `--component-badge-icon-neutral-default` |
| `component.badge.icon.neutral.inverted` | `text-badge-icon-neutral-inverted` | `--component-badge-icon-neutral-inverted` |
| `component.badge.icon.brand.default` | `text-badge-icon-brand` | `--component-badge-icon-brand-default` |
| `component.badge.icon.brand.inverted` | `text-badge-icon-brand-inverted` | `--component-badge-icon-brand-inverted` |
| `component.badge.icon.success.default` | `text-badge-icon-success` | `--component-badge-icon-success-default` |
| `component.badge.icon.success.inverted` | `text-badge-icon-success-inverted` | `--component-badge-icon-success-inverted` |
| `component.badge.icon.warning.default` | `text-badge-icon-warning` | `--component-badge-icon-warning-default` |
| `component.badge.icon.warning.inverted` | `text-badge-icon-warning-inverted` | `--component-badge-icon-warning-inverted` |
| `component.badge.icon.error.default` | `text-badge-icon-error` | `--component-badge-icon-error-default` |
| `component.badge.icon.error.inverted` | `text-badge-icon-error-inverted` | `--component-badge-icon-error-inverted` |
| `component.badge.icon.info.default` | `text-badge-icon-info` | `--component-badge-icon-info-default` |
| `component.badge.icon.info.inverted` | `text-badge-icon-info-inverted` | `--component-badge-icon-info-inverted` |
| `component.badge.border.neutral` | `border-badge-border-neutral` | `--component-badge-border-neutral` |
| `component.badge.border.brand` | `border-badge-border-brand` | `--component-badge-border-brand` |
| `component.badge.border.success` | `border-badge-border-success` | `--component-badge-border-success` |
| `component.badge.border.warning` | `border-badge-border-warning` | `--component-badge-border-warning` |
| `component.badge.border.error` | `border-badge-border-error` | `--component-badge-border-error` |
| `component.badge.border.info` | `border-badge-border-info` | `--component-badge-border-info` |
| `component.badge.border-width` | `border-width-badge-border-width` | `--component-badge-border-width` |
| `component.badge.radius` | `rounded-badge-radius` | `--component-badge-radius` |
| `component.badge.padding-x.sm` | `px-badge-padding-x-sm` | `--component-badge-padding-x-sm` |
| `component.badge.padding-x.md` | `px-badge-padding-x-md` | `--component-badge-padding-x-md` |
| `component.badge.gap` | `gap-badge-gap` | `--component-badge-gap` |
| `component.badge.icon-size` | `size-badge-icon-size` | `--component-badge-icon-size` |
| `component.badge.font-size` | `text-badge` | `--component-badge-font-size` |
| `component.badge.line-height` | `text-badge` | `--component-badge-line-height` |
| `component.badge.font-weight` | `text-badge` | `--component-badge-font-weight` |
| `component.badge.icon-stroke` | `stroke-width-badge-icon-stroke` | `--component-badge-icon-stroke` |
