# Contraste de los colores

> Archivo generado por `scripts/contrast.mjs` a partir de `tokens/contrast-pairs.json` y `tokens/tokens.json`. No lo edites a mano: ejecuta `npm run contrast`.

Las reglas de contraste no se escriben pareja a pareja: cada una cruza un grupo de colores, elegidos por su nombre, con un grupo de fondos. Así, un token de texto nuevo entra solo en su regla, y un fondo nuevo solo hay que añadirlo a su grupo en `tokens/contrast-pairs.json`. El contraste se calcula con la fórmula de WCAG, sobre el hex de cada color.

**384 parejas comprobadas: 372 pasan y 12 no pasan.**

## Resumen por regla

| Regla | Tipo | Mínimo | Colores | Fondos | Parejas | Pasan | No pasan |
|---|---|---|---|---|---|---|---|
| Texto sobre fondos claros | texto | 4,5:1 | 7 | 12 (light) | 84 | 84 | 0 |
| Texto inverted sobre fondos fuertes | texto | 4,5:1 | 6 | 10 (strong) | 60 | 60 | 0 |
| Bordes sobre fondos claros | elementos de la interfaz | 3:1 | 8 | 12 (light) | 96 | 84 | **12** |
| Iconos sobre fondos claros | elementos de la interfaz | 3:1 | 7 | 12 (light) | 84 | 84 | 0 |
| Iconos inverted sobre fondos fuertes | elementos de la interfaz | 3:1 | 6 | 10 (strong) | 60 | 60 | 0 |

## Parejas que no pasan

| Color | Fondo | Contraste | Mínimo | Regla |
|---|---|---|---|---|
| `border.success` (color.green.600) | `background.neutral.strong` (color.gray.200) | **2,64:1** | 3:1 | Bordes sobre fondos claros |
| `border.success` (color.green.600) | `background.neutral.pressed` (color.gray.200) | **2,64:1** | 3:1 | Bordes sobre fondos claros |
| `border.success` (color.green.600) | `background.brand.subtle.hover` (color.brand.100) | **2,73:1** | 3:1 | Bordes sobre fondos claros |
| `border.success` (color.green.600) | `background.brand.subtle.pressed` (color.brand.100) | **2,73:1** | 3:1 | Bordes sobre fondos claros |
| `border.warning` (color.orange.600) | `background.neutral.strong` (color.gray.200) | **2,89:1** | 3:1 | Bordes sobre fondos claros |
| `border.warning` (color.orange.600) | `background.neutral.pressed` (color.gray.200) | **2,89:1** | 3:1 | Bordes sobre fondos claros |
| `border.success` (color.green.600) | `background.brand.subtle.default` (color.brand.50) | **2,97:1** | 3:1 | Bordes sobre fondos claros |
| `border.success` (color.green.600) | `background.neutral.subtle` (color.gray.100) | **2,98:1** | 3:1 | Bordes sobre fondos claros |
| `border.success` (color.green.600) | `background.neutral.hover` (color.gray.100) | **2,98:1** | 3:1 | Bordes sobre fondos claros |
| `border.warning` (color.orange.600) | `background.brand.subtle.hover` (color.brand.100) | **2,98:1** | 3:1 | Bordes sobre fondos claros |
| `border.warning` (color.orange.600) | `background.brand.subtle.pressed` (color.brand.100) | **2,98:1** | 3:1 | Bordes sobre fondos claros |
| `border.success` (color.green.600) | `background.error.subtle` (color.red.50) | **2,99:1** | 3:1 | Bordes sobre fondos claros |

## Exentos

Colores que encajan en una regla pero no se comprueban:

| Color | Motivo |
|---|---|
| `text.neutral.disabled` | Lo desactivado no tiene mínimo de contraste en WCAG. |
| `border.neutral.default` | Borde decorativo (separadores y tarjetas): no hace falta para entender la interfaz. |
| `icon.neutral.disabled` | Lo desactivado no tiene mínimo de contraste en WCAG. |
| `background.neutral.disabled` (fondo, sin grupo) | Solo lleva texto e iconos desactivados, que WCAG no obliga a contrastar. |

## Todas las parejas

<details>
<summary><strong>Texto sobre fondos claros</strong> · 84 parejas · mínimo 4,5:1</summary>

| Color | Fondo | Contraste | |
|---|---|---|---|
| `text.neutral.default` (color.gray.900) | `background.neutral.default` (color.white) | 17,74:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.neutral.subtle` (color.gray.100) | 16,12:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.neutral.strong` (color.gray.200) | 14,33:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.neutral.hover` (color.gray.100) | 16,12:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.neutral.pressed` (color.gray.200) | 14,33:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.brand.subtle.default` (color.brand.50) | 16,10:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.brand.subtle.hover` (color.brand.100) | 14,79:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.brand.subtle.pressed` (color.brand.100) | 14,79:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.info.subtle` (color.blue.50) | 16,30:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.success.subtle` (color.green.50) | 16,95:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.warning.subtle` (color.orange.50) | 16,71:1 | ✅ |
| `text.neutral.default` (color.gray.900) | `background.error.subtle` (color.red.50) | 16,22:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.neutral.default` (color.white) | 7,55:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.neutral.subtle` (color.gray.100) | 6,86:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.neutral.strong` (color.gray.200) | 6,10:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.neutral.hover` (color.gray.100) | 6,86:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.neutral.pressed` (color.gray.200) | 6,10:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.brand.subtle.default` (color.brand.50) | 6,85:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.brand.subtle.hover` (color.brand.100) | 6,30:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.brand.subtle.pressed` (color.brand.100) | 6,30:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.info.subtle` (color.blue.50) | 6,94:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.success.subtle` (color.green.50) | 7,22:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.warning.subtle` (color.orange.50) | 7,11:1 | ✅ |
| `text.neutral.subtle` (color.gray.600) | `background.error.subtle` (color.red.50) | 6,90:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.neutral.default` (color.white) | 6,28:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.neutral.subtle` (color.gray.100) | 5,71:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.neutral.strong` (color.gray.200) | 5,07:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.neutral.hover` (color.gray.100) | 5,71:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.neutral.pressed` (color.gray.200) | 5,07:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.brand.subtle.default` (color.brand.50) | 5,70:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.brand.subtle.hover` (color.brand.100) | 5,24:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.brand.subtle.pressed` (color.brand.100) | 5,24:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.info.subtle` (color.blue.50) | 5,77:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.success.subtle` (color.green.50) | 6,00:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.warning.subtle` (color.orange.50) | 5,91:1 | ✅ |
| `text.brand.default` (color.brand.700) | `background.error.subtle` (color.red.50) | 5,74:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.neutral.default` (color.white) | 6,83:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.neutral.subtle` (color.gray.100) | 6,20:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.neutral.strong` (color.gray.200) | 5,51:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.neutral.hover` (color.gray.100) | 6,20:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.neutral.pressed` (color.gray.200) | 5,51:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.brand.subtle.default` (color.brand.50) | 6,19:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.brand.subtle.hover` (color.brand.100) | 5,69:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.brand.subtle.pressed` (color.brand.100) | 5,69:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.info.subtle` (color.blue.50) | 6,27:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.success.subtle` (color.green.50) | 6,52:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.warning.subtle` (color.orange.50) | 6,43:1 | ✅ |
| `text.info.default` (color.blue.700) | `background.error.subtle` (color.red.50) | 6,24:1 | ✅ |
| `text.success.default` (color.green.800) | `background.neutral.default` (color.white) | 7,13:1 | ✅ |
| `text.success.default` (color.green.800) | `background.neutral.subtle` (color.gray.100) | 6,48:1 | ✅ |
| `text.success.default` (color.green.800) | `background.neutral.strong` (color.gray.200) | 5,76:1 | ✅ |
| `text.success.default` (color.green.800) | `background.neutral.hover` (color.gray.100) | 6,48:1 | ✅ |
| `text.success.default` (color.green.800) | `background.neutral.pressed` (color.gray.200) | 5,76:1 | ✅ |
| `text.success.default` (color.green.800) | `background.brand.subtle.default` (color.brand.50) | 6,47:1 | ✅ |
| `text.success.default` (color.green.800) | `background.brand.subtle.hover` (color.brand.100) | 5,94:1 | ✅ |
| `text.success.default` (color.green.800) | `background.brand.subtle.pressed` (color.brand.100) | 5,94:1 | ✅ |
| `text.success.default` (color.green.800) | `background.info.subtle` (color.blue.50) | 6,55:1 | ✅ |
| `text.success.default` (color.green.800) | `background.success.subtle` (color.green.50) | 6,81:1 | ✅ |
| `text.success.default` (color.green.800) | `background.warning.subtle` (color.orange.50) | 6,71:1 | ✅ |
| `text.success.default` (color.green.800) | `background.error.subtle` (color.red.50) | 6,51:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.neutral.default` (color.white) | 7,32:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.neutral.subtle` (color.gray.100) | 6,66:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.neutral.strong` (color.gray.200) | 5,92:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.neutral.hover` (color.gray.100) | 6,66:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.neutral.pressed` (color.gray.200) | 5,92:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.brand.subtle.default` (color.brand.50) | 6,65:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.brand.subtle.hover` (color.brand.100) | 6,11:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.brand.subtle.pressed` (color.brand.100) | 6,11:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.info.subtle` (color.blue.50) | 6,73:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.success.subtle` (color.green.50) | 7,00:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.warning.subtle` (color.orange.50) | 6,90:1 | ✅ |
| `text.warning.default` (color.orange.800) | `background.error.subtle` (color.red.50) | 6,70:1 | ✅ |
| `text.error.default` (color.red.700) | `background.neutral.default` (color.white) | 6,56:1 | ✅ |
| `text.error.default` (color.red.700) | `background.neutral.subtle` (color.gray.100) | 5,96:1 | ✅ |
| `text.error.default` (color.red.700) | `background.neutral.strong` (color.gray.200) | 5,30:1 | ✅ |
| `text.error.default` (color.red.700) | `background.neutral.hover` (color.gray.100) | 5,96:1 | ✅ |
| `text.error.default` (color.red.700) | `background.neutral.pressed` (color.gray.200) | 5,30:1 | ✅ |
| `text.error.default` (color.red.700) | `background.brand.subtle.default` (color.brand.50) | 5,95:1 | ✅ |
| `text.error.default` (color.red.700) | `background.brand.subtle.hover` (color.brand.100) | 5,47:1 | ✅ |
| `text.error.default` (color.red.700) | `background.brand.subtle.pressed` (color.brand.100) | 5,47:1 | ✅ |
| `text.error.default` (color.red.700) | `background.info.subtle` (color.blue.50) | 6,03:1 | ✅ |
| `text.error.default` (color.red.700) | `background.success.subtle` (color.green.50) | 6,27:1 | ✅ |
| `text.error.default` (color.red.700) | `background.warning.subtle` (color.orange.50) | 6,18:1 | ✅ |
| `text.error.default` (color.red.700) | `background.error.subtle` (color.red.50) | 6,00:1 | ✅ |

</details>

<details>
<summary><strong>Texto inverted sobre fondos fuertes</strong> · 60 parejas · mínimo 4,5:1</summary>

| Color | Fondo | Contraste | |
|---|---|---|---|
| `text.neutral.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `text.neutral.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `text.neutral.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `text.neutral.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `text.neutral.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `text.neutral.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `text.neutral.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `text.neutral.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `text.neutral.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `text.neutral.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `text.brand.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `text.info.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `text.info.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `text.info.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `text.info.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `text.info.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `text.info.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `text.info.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `text.info.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `text.info.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `text.info.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `text.success.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `text.success.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `text.success.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `text.success.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `text.success.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `text.success.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `text.success.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `text.success.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `text.success.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `text.success.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `text.warning.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `text.error.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `text.error.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `text.error.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `text.error.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `text.error.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `text.error.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `text.error.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `text.error.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `text.error.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `text.error.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |

</details>

<details>
<summary><strong>Bordes sobre fondos claros</strong> · 96 parejas · mínimo 3:1</summary>

| Color | Fondo | Contraste | |
|---|---|---|---|
| `border.neutral.strong` (color.gray.500) | `background.neutral.default` (color.white) | 4,83:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.neutral.subtle` (color.gray.100) | 4,39:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.neutral.strong` (color.gray.200) | 3,90:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.neutral.hover` (color.gray.100) | 4,39:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.neutral.pressed` (color.gray.200) | 3,90:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.brand.subtle.default` (color.brand.50) | 4,38:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.brand.subtle.hover` (color.brand.100) | 4,03:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.brand.subtle.pressed` (color.brand.100) | 4,03:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.info.subtle` (color.blue.50) | 4,44:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.success.subtle` (color.green.50) | 4,62:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.warning.subtle` (color.orange.50) | 4,55:1 | ✅ |
| `border.neutral.strong` (color.gray.500) | `background.error.subtle` (color.red.50) | 4,42:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.neutral.default` (color.white) | 10,30:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.neutral.subtle` (color.gray.100) | 9,36:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.neutral.strong` (color.gray.200) | 8,32:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.neutral.hover` (color.gray.100) | 9,36:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.neutral.pressed` (color.gray.200) | 8,32:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.brand.subtle.default` (color.brand.50) | 9,34:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.brand.subtle.hover` (color.brand.100) | 8,59:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.brand.subtle.pressed` (color.brand.100) | 8,59:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.info.subtle` (color.blue.50) | 9,46:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.success.subtle` (color.green.50) | 9,84:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.warning.subtle` (color.orange.50) | 9,70:1 | ✅ |
| `border.neutral.hover` (color.gray.700) | `background.error.subtle` (color.red.50) | 9,42:1 | ✅ |
| `border.brand` (color.brand.600) | `background.neutral.default` (color.white) | 4,95:1 | ✅ |
| `border.brand` (color.brand.600) | `background.neutral.subtle` (color.gray.100) | 4,49:1 | ✅ |
| `border.brand` (color.brand.600) | `background.neutral.strong` (color.gray.200) | 3,99:1 | ✅ |
| `border.brand` (color.brand.600) | `background.neutral.hover` (color.gray.100) | 4,49:1 | ✅ |
| `border.brand` (color.brand.600) | `background.neutral.pressed` (color.gray.200) | 3,99:1 | ✅ |
| `border.brand` (color.brand.600) | `background.brand.subtle.default` (color.brand.50) | 4,49:1 | ✅ |
| `border.brand` (color.brand.600) | `background.brand.subtle.hover` (color.brand.100) | 4,12:1 | ✅ |
| `border.brand` (color.brand.600) | `background.brand.subtle.pressed` (color.brand.100) | 4,12:1 | ✅ |
| `border.brand` (color.brand.600) | `background.info.subtle` (color.blue.50) | 4,54:1 | ✅ |
| `border.brand` (color.brand.600) | `background.success.subtle` (color.green.50) | 4,72:1 | ✅ |
| `border.brand` (color.brand.600) | `background.warning.subtle` (color.orange.50) | 4,66:1 | ✅ |
| `border.brand` (color.brand.600) | `background.error.subtle` (color.red.50) | 4,52:1 | ✅ |
| `border.info` (color.blue.600) | `background.neutral.default` (color.white) | 5,24:1 | ✅ |
| `border.info` (color.blue.600) | `background.neutral.subtle` (color.gray.100) | 4,76:1 | ✅ |
| `border.info` (color.blue.600) | `background.neutral.strong` (color.gray.200) | 4,23:1 | ✅ |
| `border.info` (color.blue.600) | `background.neutral.hover` (color.gray.100) | 4,76:1 | ✅ |
| `border.info` (color.blue.600) | `background.neutral.pressed` (color.gray.200) | 4,23:1 | ✅ |
| `border.info` (color.blue.600) | `background.brand.subtle.default` (color.brand.50) | 4,75:1 | ✅ |
| `border.info` (color.blue.600) | `background.brand.subtle.hover` (color.brand.100) | 4,37:1 | ✅ |
| `border.info` (color.blue.600) | `background.brand.subtle.pressed` (color.brand.100) | 4,37:1 | ✅ |
| `border.info` (color.blue.600) | `background.info.subtle` (color.blue.50) | 4,82:1 | ✅ |
| `border.info` (color.blue.600) | `background.success.subtle` (color.green.50) | 5,01:1 | ✅ |
| `border.info` (color.blue.600) | `background.warning.subtle` (color.orange.50) | 4,94:1 | ✅ |
| `border.info` (color.blue.600) | `background.error.subtle` (color.red.50) | 4,79:1 | ✅ |
| `border.success` (color.green.600) | `background.neutral.default` (color.white) | 3,28:1 | ✅ |
| `border.success` (color.green.600) | `background.neutral.subtle` (color.gray.100) | 2,98:1 | ❌ |
| `border.success` (color.green.600) | `background.neutral.strong` (color.gray.200) | 2,64:1 | ❌ |
| `border.success` (color.green.600) | `background.neutral.hover` (color.gray.100) | 2,98:1 | ❌ |
| `border.success` (color.green.600) | `background.neutral.pressed` (color.gray.200) | 2,64:1 | ❌ |
| `border.success` (color.green.600) | `background.brand.subtle.default` (color.brand.50) | 2,97:1 | ❌ |
| `border.success` (color.green.600) | `background.brand.subtle.hover` (color.brand.100) | 2,73:1 | ❌ |
| `border.success` (color.green.600) | `background.brand.subtle.pressed` (color.brand.100) | 2,73:1 | ❌ |
| `border.success` (color.green.600) | `background.info.subtle` (color.blue.50) | 3,01:1 | ✅ |
| `border.success` (color.green.600) | `background.success.subtle` (color.green.50) | 3,13:1 | ✅ |
| `border.success` (color.green.600) | `background.warning.subtle` (color.orange.50) | 3,08:1 | ✅ |
| `border.success` (color.green.600) | `background.error.subtle` (color.red.50) | 2,99:1 | ❌ |
| `border.warning` (color.orange.600) | `background.neutral.default` (color.white) | 3,58:1 | ✅ |
| `border.warning` (color.orange.600) | `background.neutral.subtle` (color.gray.100) | 3,25:1 | ✅ |
| `border.warning` (color.orange.600) | `background.neutral.strong` (color.gray.200) | 2,89:1 | ❌ |
| `border.warning` (color.orange.600) | `background.neutral.hover` (color.gray.100) | 3,25:1 | ✅ |
| `border.warning` (color.orange.600) | `background.neutral.pressed` (color.gray.200) | 2,89:1 | ❌ |
| `border.warning` (color.orange.600) | `background.brand.subtle.default` (color.brand.50) | 3,24:1 | ✅ |
| `border.warning` (color.orange.600) | `background.brand.subtle.hover` (color.brand.100) | 2,98:1 | ❌ |
| `border.warning` (color.orange.600) | `background.brand.subtle.pressed` (color.brand.100) | 2,98:1 | ❌ |
| `border.warning` (color.orange.600) | `background.info.subtle` (color.blue.50) | 3,29:1 | ✅ |
| `border.warning` (color.orange.600) | `background.success.subtle` (color.green.50) | 3,42:1 | ✅ |
| `border.warning` (color.orange.600) | `background.warning.subtle` (color.orange.50) | 3,37:1 | ✅ |
| `border.warning` (color.orange.600) | `background.error.subtle` (color.red.50) | 3,27:1 | ✅ |
| `border.error` (color.red.700) | `background.neutral.default` (color.white) | 6,56:1 | ✅ |
| `border.error` (color.red.700) | `background.neutral.subtle` (color.gray.100) | 5,96:1 | ✅ |
| `border.error` (color.red.700) | `background.neutral.strong` (color.gray.200) | 5,30:1 | ✅ |
| `border.error` (color.red.700) | `background.neutral.hover` (color.gray.100) | 5,96:1 | ✅ |
| `border.error` (color.red.700) | `background.neutral.pressed` (color.gray.200) | 5,30:1 | ✅ |
| `border.error` (color.red.700) | `background.brand.subtle.default` (color.brand.50) | 5,95:1 | ✅ |
| `border.error` (color.red.700) | `background.brand.subtle.hover` (color.brand.100) | 5,47:1 | ✅ |
| `border.error` (color.red.700) | `background.brand.subtle.pressed` (color.brand.100) | 5,47:1 | ✅ |
| `border.error` (color.red.700) | `background.info.subtle` (color.blue.50) | 6,03:1 | ✅ |
| `border.error` (color.red.700) | `background.success.subtle` (color.green.50) | 6,27:1 | ✅ |
| `border.error` (color.red.700) | `background.warning.subtle` (color.orange.50) | 6,18:1 | ✅ |
| `border.error` (color.red.700) | `background.error.subtle` (color.red.50) | 6,00:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.neutral.default` (color.white) | 4,95:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.neutral.subtle` (color.gray.100) | 4,49:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.neutral.strong` (color.gray.200) | 3,99:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.neutral.hover` (color.gray.100) | 4,49:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.neutral.pressed` (color.gray.200) | 3,99:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.brand.subtle.default` (color.brand.50) | 4,49:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.brand.subtle.hover` (color.brand.100) | 4,12:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.brand.subtle.pressed` (color.brand.100) | 4,12:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.info.subtle` (color.blue.50) | 4,54:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.success.subtle` (color.green.50) | 4,72:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.warning.subtle` (color.orange.50) | 4,66:1 | ✅ |
| `border.focus.default` (color.brand.600) | `background.error.subtle` (color.red.50) | 4,52:1 | ✅ |

</details>

<details>
<summary><strong>Iconos sobre fondos claros</strong> · 84 parejas · mínimo 3:1</summary>

| Color | Fondo | Contraste | |
|---|---|---|---|
| `icon.neutral.default` (color.gray.700) | `background.neutral.default` (color.white) | 10,30:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.neutral.subtle` (color.gray.100) | 9,36:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.neutral.strong` (color.gray.200) | 8,32:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.neutral.hover` (color.gray.100) | 9,36:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.neutral.pressed` (color.gray.200) | 8,32:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.brand.subtle.default` (color.brand.50) | 9,34:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.brand.subtle.hover` (color.brand.100) | 8,59:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.brand.subtle.pressed` (color.brand.100) | 8,59:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.info.subtle` (color.blue.50) | 9,46:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.success.subtle` (color.green.50) | 9,84:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.warning.subtle` (color.orange.50) | 9,70:1 | ✅ |
| `icon.neutral.default` (color.gray.700) | `background.error.subtle` (color.red.50) | 9,42:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.neutral.default` (color.white) | 4,83:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.neutral.subtle` (color.gray.100) | 4,39:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.neutral.strong` (color.gray.200) | 3,90:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.neutral.hover` (color.gray.100) | 4,39:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.neutral.pressed` (color.gray.200) | 3,90:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.brand.subtle.default` (color.brand.50) | 4,38:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.brand.subtle.hover` (color.brand.100) | 4,03:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.brand.subtle.pressed` (color.brand.100) | 4,03:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.info.subtle` (color.blue.50) | 4,44:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.success.subtle` (color.green.50) | 4,62:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.warning.subtle` (color.orange.50) | 4,55:1 | ✅ |
| `icon.neutral.subtle` (color.gray.500) | `background.error.subtle` (color.red.50) | 4,42:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.neutral.default` (color.white) | 4,95:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.neutral.subtle` (color.gray.100) | 4,49:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.neutral.strong` (color.gray.200) | 3,99:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.neutral.hover` (color.gray.100) | 4,49:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.neutral.pressed` (color.gray.200) | 3,99:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.brand.subtle.default` (color.brand.50) | 4,49:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.brand.subtle.hover` (color.brand.100) | 4,12:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.brand.subtle.pressed` (color.brand.100) | 4,12:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.info.subtle` (color.blue.50) | 4,54:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.success.subtle` (color.green.50) | 4,72:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.warning.subtle` (color.orange.50) | 4,66:1 | ✅ |
| `icon.brand.default` (color.brand.600) | `background.error.subtle` (color.red.50) | 4,52:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.neutral.default` (color.white) | 5,24:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.neutral.subtle` (color.gray.100) | 4,76:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.neutral.strong` (color.gray.200) | 4,23:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.neutral.hover` (color.gray.100) | 4,76:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.neutral.pressed` (color.gray.200) | 4,23:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.brand.subtle.default` (color.brand.50) | 4,75:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.brand.subtle.hover` (color.brand.100) | 4,37:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.brand.subtle.pressed` (color.brand.100) | 4,37:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.info.subtle` (color.blue.50) | 4,82:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.success.subtle` (color.green.50) | 5,01:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.warning.subtle` (color.orange.50) | 4,94:1 | ✅ |
| `icon.info.default` (color.blue.600) | `background.error.subtle` (color.red.50) | 4,79:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.neutral.default` (color.white) | 4,99:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.neutral.subtle` (color.gray.100) | 4,54:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.neutral.strong` (color.gray.200) | 4,03:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.neutral.hover` (color.gray.100) | 4,54:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.neutral.pressed` (color.gray.200) | 4,03:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.brand.subtle.default` (color.brand.50) | 4,53:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.brand.subtle.hover` (color.brand.100) | 4,16:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.brand.subtle.pressed` (color.brand.100) | 4,16:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.info.subtle` (color.blue.50) | 4,59:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.success.subtle` (color.green.50) | 4,77:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.warning.subtle` (color.orange.50) | 4,70:1 | ✅ |
| `icon.success.default` (color.green.700) | `background.error.subtle` (color.red.50) | 4,56:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.neutral.default` (color.white) | 5,20:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.neutral.subtle` (color.gray.100) | 4,72:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.neutral.strong` (color.gray.200) | 4,20:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.neutral.hover` (color.gray.100) | 4,72:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.neutral.pressed` (color.gray.200) | 4,20:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.brand.subtle.default` (color.brand.50) | 4,72:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.brand.subtle.hover` (color.brand.100) | 4,33:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.brand.subtle.pressed` (color.brand.100) | 4,33:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.info.subtle` (color.blue.50) | 4,78:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.success.subtle` (color.green.50) | 4,97:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.warning.subtle` (color.orange.50) | 4,90:1 | ✅ |
| `icon.warning.default` (color.orange.700) | `background.error.subtle` (color.red.50) | 4,75:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.neutral.default` (color.white) | 6,56:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.neutral.subtle` (color.gray.100) | 5,96:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.neutral.strong` (color.gray.200) | 5,30:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.neutral.hover` (color.gray.100) | 5,96:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.neutral.pressed` (color.gray.200) | 5,30:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.brand.subtle.default` (color.brand.50) | 5,95:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.brand.subtle.hover` (color.brand.100) | 5,47:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.brand.subtle.pressed` (color.brand.100) | 5,47:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.info.subtle` (color.blue.50) | 6,03:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.success.subtle` (color.green.50) | 6,27:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.warning.subtle` (color.orange.50) | 6,18:1 | ✅ |
| `icon.error.default` (color.red.700) | `background.error.subtle` (color.red.50) | 6,00:1 | ✅ |

</details>

<details>
<summary><strong>Iconos inverted sobre fondos fuertes</strong> · 60 parejas · mínimo 3:1</summary>

| Color | Fondo | Contraste | |
|---|---|---|---|
| `icon.neutral.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `icon.neutral.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `icon.neutral.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `icon.neutral.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `icon.neutral.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `icon.neutral.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `icon.neutral.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `icon.neutral.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `icon.neutral.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `icon.neutral.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `icon.brand.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `icon.info.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `icon.success.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `icon.warning.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.neutral.inverted` (color.gray.900) | 17,74:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.brand.default` (color.brand.600) | 4,95:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.brand.hover` (color.brand.700) | 6,28:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.brand.pressed` (color.brand.800) | 7,99:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.info.default` (color.blue.600) | 5,24:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.success.default` (color.green.700) | 4,99:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.warning.default` (color.orange.700) | 5,20:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.error.default` (color.red.800) | 8,35:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.error.hover` (color.red.900) | 10,02:1 | ✅ |
| `icon.error.inverted` (color.white) | `background.error.pressed` (color.red.950) | 16,16:1 | ✅ |

</details>
