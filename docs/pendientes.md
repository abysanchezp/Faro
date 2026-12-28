# Pendientes

Lista de lo que queda por resolver en Faro, para retomarlo más adelante. Cuando se resuelva un punto, se quita de aquí en la misma PR que lo arregla.

## Tokens

- **Nombres viejos de variantes en los textos de los tokens.** `tokens/README.md` y varias `$description` de `tokens/tokens.json` (los tokens de Button, el fondo suave de marca y la sombra de Card) siguen diciendo `solid`, `soft`, `outline`, `danger` o `elevated`. Desde el ADR-002 son `primary`, `secondary`, `ghost` y `error`.
- **`component.button.border.neutral.disabled` apunta a `semantic.color.border.neutral.default`.** El nombre dice «disabled», pero no existe un borde semántico desactivado. Hay que crear `semantic.color.border.neutral.disabled` o renombrar el token de Button.
- **Tokens de componente que pierden el modificador del semántico.** Pasa en tres:
  - `component.input.border.neutral.default` apunta a `border.neutral.strong`;
  - `component.input.icon.neutral` apunta a `icon.neutral.subtle`;
  - `component.badge.border.neutral` apunta a `border.neutral.strong`.

  Por el nombre no se sabe que son la versión fuerte o la suave.
- **Unos tokens terminan en `default` y otros no.**
  - Con `default`: `button.text.brand.default` y `badge.icon.error.default`.
  - Sin `default`: `field-message.text.error`, `field-message.icon.error`, `card.icon.brand`, `card.border.neutral` y `button.border.brand`.
  - Pasa lo mismo con `button.background.brand.subtle.default` (grupo) frente a `card.background.brand.subtle` (token suelto), y con `card.radius.default` frente a `button.radius`.
- **Los huecos se nombran de dos formas.**
  - Card usa un grupo: `card.gap.content`, `card.gap.header`…
  - Input mezcla un token suelto con un nombre compuesto: `input.gap` e `input.gap-icon`. Además, `input.gap` (el hueco entre la etiqueta y la caja) no dice qué separa.
- **Valores repetidos:** `button.icon-size.lg` e `input.icon-size.lg` valen lo mismo que `md`, y `button.gap.lg` vale lo mismo que `gap.md`. Hay que confirmar si es a propósito.

## Componentes

- **Las historias de Card no enseñan todos los valores de `headingLevel`** (solo el 3). Por eso Card no cumple el criterio 2 del [ADR-004](adr/004-estado-de-componentes.md).
- **Card acepta `onClick` y `tabIndex`.** Badge ya los rechaza. Una tarjeta con `onClick` no se podría usar con el teclado.
- **Los nombres de las historias siguen en español** (`PorDefecto`, `Teclado`, `Variantes`, `ConIcono`…). Son nombres de código, así que el principio 5 del [ADR-001](adr/001-alcance.md) pide pasarlos al inglés, pero los citan los checks (`Teclado`), las skills (`PorDefecto`) y varios documentos: hay que cambiarlos todos a la vez.
- **La rueda de carga de Button no se para** si la persona pidió menos animaciones en su sistema (movimiento reducido, fuera de las cinco reglas).
- **Badge no parte su texto en dos líneas.** Con un texto largo, en una pantalla estrecha, podría salirse.
- **Toast no tiene una zona de avisos fija.** Con `role="status"`, algunos lectores de pantalla no leen un aviso que aparece de golpe. Hace falta una zona (región en vivo) que exista desde que se abre la pantalla y en la que se vayan poniendo los avisos.
- **Dialog no bloquea el desplazamiento de la página de detrás.** Con el diálogo abierto, la rueda del ratón o el dedo pueden mover lo de detrás, aunque no se pueda usar.
- **En la pantalla de citas, el foco se pierde al confirmar una cancelación.** Dialog devuelve el foco al botón que lo abrió, pero ese botón desaparece (la cita pasa a «Cancelada»), así que el foco vuelve al principio de la página. Habría que llevarlo a un sitio con sentido, como el aviso o la propia tarjeta.
- **Faltan componentes:**
  - los de la pantalla del asistente y de la pantalla «después»;
  - los que citan los contratos como alternativa y aún no existen: enlace (Link), casilla, selector y contador.

## Skills

- **En Figma, las dos variantes de FieldMessage comparten el texto de ejemplo.** La propiedad `children` tiene un solo valor por defecto para todo el component set, así que la variante `error` enseña la ayuda de `PorDefecto` («No lo compartiremos con nadie.») en lugar del error de la historia `Colores`. Al usarla, hay que cambiar el texto en la instancia. Pasa lo mismo en Toast: los cinco colores enseñan el título y el mensaje de `PorDefecto`.
- **En Figma, el mensaje de Toast sin título no cambia de color.** En el código, si no hay `heading`, el mensaje pasa de gris suave (`toast/text/neutral/subtle`) a gris oscuro (`toast/text/neutral/default`). En Figma, al apagar `heading.`, el mensaje sigue en gris suave: hay que cambiar su color a mano.
- **En Figma, Input y Textarea pueden enseñar a la vez el placeholder y el valor.** En el código, el placeholder desaparece en cuanto hay un valor; en Figma son dos textos con su propia booleana (`placeholder.` y `value.`), así que hay que apagar uno al encender el otro.
- **En Figma, el alto de Textarea es fijo (4 líneas).** En el código lo cambia `rows`, que no pasa a Figma, y la persona puede estirarlo con el tirador de la esquina, que en Figma no se dibuja. Para otro alto, se cambia el alto de la capa `control` en la instancia.
- **En Figma, la rueda de carga de Button siempre va delante.** En el código, si el botón solo tiene icono detrás, la rueda lo sustituye detrás; en Figma no hay una variante para ese caso.
- **En Figma, la cabecera vacía de Card no desaparece sola.** En el código, si la tarjeta no tiene título, descripción ni icono, la cabecera no se pinta. En Figma, al apagar `heading.`, `description.` e `icon.`, la capa `header` sigue ocupando su sitio: hay que ocultarla a mano.

## Contratos

- **El nombre de los archivos no coincide con el esquema.** Los contratos se llaman en minúsculas (`contracts/button.json`), pero la descripción de `contracts/contract.schema.json` dice `contracts/<Nombre>.json`. Hay que ajustar esa frase.

## Documentación

- **El ADR-004 cuenta como «Figma desactualizado» cualquier cambio del contrato o del código.** También un cambio que no llega a Figma, como el texto de `guidelines` o un nombre interno del código. Así, un componente `stable` baja a `beta` aunque Figma siga igual, y hay que volver a revisarlo en Figma para actualizar su `syncedAt`. Se podría ajustar el ADR para que solo cuenten los cambios que llegan a Figma (su sección de `docs/figma-map.md` y el aspecto del componente).
- **El ADR-001 y `docs/accesibilidad.md` se contradicen en las clases de texto de las pantallas.** El principio 2 del ADR-001 solo deja clases de colocación, y `docs/accesibilidad.md` (línea 188) dice que el tamaño de los títulos lo dan los tokens (`text-heading`…). Faro no tiene un componente para títulos ni para párrafos. En los evals se han dado por buenas (decisión del 25/12/2026, en `evals/resultados.md`). Falta un ADR que lo resuelva: o componentes de texto (`Heading` y `Text`), o permitir esas clases solo en etiquetas de texto.
- **El principio 3 del [ADR-001](adr/001-alcance.md) busca una fila `| X | ✅ |` en `docs/componentes.md`.** Desde el ADR-004, esa tabla la genera `npm run checks` y la fila empieza por el estado (`| X | beta | ✅ …`). Hay que ajustar la frase cuando se revise el ADR-001.
- **`docs/audit.md` está desactualizado:** describe los componentes antes de los tokens.
- **Las páginas «Primitivos» y «Semánticos» de Storybook no enseñan los tokens nuevos** de grosor de trazo, movimiento y ancho máximo. Solo aparecen en la sección de tokens de componente. Hay que añadirles una sección propia.
- **La tabla «Estado del proyecto» del `README.md` está desactualizada:** marca como pendientes la configuración, los tokens y los componentes base, que ya están hechos.

## Repositorio

- **Los intentos de los evals que lanza otra sesión reciben el encargo como un aviso del sistema,** no como un mensaje de una persona. En los evals 01, 02 y 04, uno de 30 se paró a pedir confirmación y hubo que repetirlo, y otros cuatro lo notaron. Hay que decir en `evals/README.md` que el encargo lo pegue una persona, o que se revise cada intento por si se ha parado por esto.

- **npm avisa de 3 problemas de seguridad** (1 crítico y 2 moderados) en herramientas de desarrollo, no en la app: `cross-spawn`, que viene de ESLint, y `glob` y `minimatch`, que vienen de Storybook. `npm audit fix` (sin `--force`) dice que los arregla; hay que probarlo en su propia PR.
- **Proteger la rama `antes`** en GitHub, para que nadie la cambie por error.
- **Atajos de terminal** para los comandos habituales (aplazado).
