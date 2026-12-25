Faro tiene **9 componentes**, todos en `src/components/` y cada uno con su contrato en `contracts/`:

| Componente | Para qué sirve | Estado |
|---|---|---|
| **Badge** | Etiqueta corta que marca un estado o una categoría («Completado», «Pendiente»). Solo informa, no se pulsa. | `stable` |
| **Button** | Hace una acción al pulsarlo: guardar, empezar, borrar o enviar. | `draft` |
| **Card** | Caja que reúne la información de un mismo tema, como un entrenamiento o una comida. | `stable` |
| **Dialog** | Ventana que se abre encima de la pantalla y bloquea lo de detrás. Sirve para pedir una confirmación o para un formulario corto. | `draft` |
| **FieldMessage** | Ayuda o error debajo de un campo. Lo usan Input y Textarea por dentro. | `draft` |
| **Input** | Campo de texto de una línea, con su etiqueta. | `draft` |
| **Switch** | Interruptor que activa o desactiva una opción en el momento. | `draft` |
| **Textarea** | Campo de texto de varias líneas, con su etiqueta. | `stable` |
| **Toast** | Aviso corto que no pide nada a la persona y no bloquea la pantalla. | `draft` |

(Los componentes en `draft` funcionan y pasan las comprobaciones técnicas. Solo les falta pasar sus evals, según `docs/componentes.md`).

**Para avisar sin interrumpir, usaría Toast.** Su contrato (`contracts/toast.json`) lo define como un aviso que cuenta el resultado de una acción, como «Entrenamiento guardado» o «No se ha podido guardar», sin pedir nada y sin bloquear la pantalla.

```tsx
import { Toast } from '@/components'

<Toast heading="Entrenamiento guardado" color="success" onClose={() => setVisible(false)}>
  Lo encontrarás en tu historial.
</Toast>
```

Lo que conviene saber al usarlo:
- **El color depende del resultado:** `success`, `error`, `warning`, `info` o `neutral` (el que sale si no eliges ninguno).
- **No se cierra solo.** Pon `onClose` para que salga el botón de cerrar, salvo que la propia pantalla lo quite.
- **Un matiz de accesibilidad:** con `error` o `warning`, el lector de pantalla lo lee en cuanto aparece y corta lo que estaba leyendo. Con los demás colores espera a que termine. Si de verdad no quieres interrumpir a nadie, usa `success`, `info` o `neutral` y deja `error` y `warning` para lo urgente.
- **Textos:** el título dice qué ha pasado y el mensaje dice qué hacer ahora. Sin exclamaciones y sin códigos de error.

**Cuándo no es Toast:**
- Si necesitas una decisión, usa **Dialog**.
- Si es el error de un campo, usa el `errorMessage` de **Input** o **Textarea**.
- Si es un estado que se queda a la vista, usa **Badge**.
- Si es información que la persona tiene que poder volver a consultar, usa una **Card** dentro de la pantalla.
