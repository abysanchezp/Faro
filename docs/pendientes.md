# Pendientes

Lista de lo que queda por resolver en Faro, para retomarlo más adelante. Cuando se resuelva un punto, se quita de aquí en la misma PR que lo arregla.

## Tokens

- **`component.button.border.neutral.disabled` apunta a `semantic.color.border.neutral.default`.** El nombre dice «disabled», pero no existe un borde semántico desactivado. Hay que crear `semantic.color.border.neutral.disabled` o renombrar el token de Button.
- **Tokens de componente que pierden el modificador del semántico.** Pasa en tres:
  - `component.input.border.neutral.default` apunta a `border.neutral.strong`;
  - `component.input.icon.neutral` apunta a `icon.neutral.subtle`;
  - `component.badge.border.neutral` apunta a `border.neutral.strong`.

  Por el nombre no se sabe que son la versión fuerte o la suave.
- **Unos tokens terminan en `default` y otros no.**
  - Con `default`: `button.text.brand.default` y `badge.icon.error.default`.
  - Sin `default`: `input.text.error`, `input.icon.error`, `card.icon.brand`, `card.border.neutral` y `button.border.brand`.
  - Pasa lo mismo con `button.background.brand.subtle.default` (grupo) frente a `card.background.brand.subtle` (token suelto), y con `card.radius.default` frente a `button.radius`.
- **Los huecos se nombran de dos formas.**
  - Card usa un grupo: `card.gap.content`, `card.gap.header`…
  - Input mezcla un token suelto con nombres compuestos: `input.gap`, `input.gap-icon` e `input.gap-message`. Además, `input.gap` (el hueco entre la etiqueta y la caja) no dice qué separa.
- **Valores repetidos:** `button.icon-size.lg` e `input.icon-size.lg` valen lo mismo que `md`, y `button.gap.lg` vale lo mismo que `gap.md`. Hay que confirmar si es a propósito.
- **El grosor del trazo de los iconos es un número fijo:**
  - `stroke={2}` en Button, Badge y el icono de error de Input;
  - `stroke={1.75}` en el icono de Input y en Card.

  Debería salir de un token.
- **No hay tokens de movimiento.** `transition-colors` usa la duración de Tailwind, y la rueda de carga de Button usa `animate-spin`.

## Componentes

- **Card y Badge no cumplen todavía [docs/prop-map.md](prop-map.md).** Usan nombres prohibidos por el mapa, como `icon` en lugar de `iconStart`, o `solid`, `soft`, `outline`, `outlined` y `filled`. La lista completa está en la PR que crea el mapa. Al cambiarlos, hay que actualizar también sus contratos. Button e Input ya lo cumplen.
- **Card acepta `onClick` y `tabIndex`.** Badge ya los rechaza. Una tarjeta con `onClick` no se podría usar con el teclado.
- **Las variantes tienen nombres distintos para lo mismo:**
  - `outline` en Button y Badge, frente a `outlined` en Card;
  - `solid` en Button y Badge, frente a `filled` en Card.

  Hay que unificarlos.
- **Nombres internos en español dentro del código.** Por ejemplo, `Variante`, `Tamano`, `tamanos`, `colores`, `resto` o `Icono`. El principio 5 del [ADR-001](adr/001-alcance.md) pide el código en inglés, así que hay que pasarlos.
- **La rueda de carga de Button no se para** si la persona pidió menos animaciones en su sistema (movimiento reducido, fuera de las cinco reglas).
- **Badge no parte su texto en dos líneas.** Con un texto largo, en una pantalla estrecha, podría salirse.
- **Faltan componentes:**
  - los de la pantalla del asistente y de la pantalla «después»;
  - los que citan los contratos como alternativa y aún no existen: enlace (Link), interruptor y casilla, área de texto, selector, aviso y contador.

## Contratos

- **`guidelines` y `content` están vacíos** en los cuatro contratos.
- **El nombre de los archivos no coincide con el esquema.** Los contratos se llaman en minúsculas (`contracts/button.json`), pero la descripción de `contracts/contract.schema.json` dice `contracts/<Nombre>.json`. Hay que ajustar esa frase.
- **No hay un `npm run contracts`.** Debería validar cada contrato contra el esquema y comprobar que sus tokens existen en `tokens/tokens.json`, como ya hacen `npm run tokens -- --check` y `npm run contrast`.

## Documentación

- **`docs/audit.md` está desactualizado:** describe los componentes antes de los tokens.
- **La tabla «Estado del proyecto» del `README.md` está desactualizada:** marca como pendientes la configuración, los tokens y los componentes base, que ya están hechos.

## Repositorio

- **npm avisa de 4 problemas de seguridad moderados**, que vienen de Storybook. No hay que usar `npm audit fix --force`, porque rompería Storybook: hay que esperar a una versión que los arregle.
- **Proteger la rama `antes`** en GitHub, para que nadie la cambie por error.
- **Atajos de terminal** para los comandos habituales (aplazado).
