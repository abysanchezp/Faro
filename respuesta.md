Faro tiene **9 componentes**, todos en `src/components/` y descritos en su contrato de `contracts/`:

| Componente | Para qué sirve | Estado |
|---|---|---|
| **Badge** | Etiqueta corta que marca un estado o una categoría (Completado, Pendiente…). No se pulsa. | `stable` |
| **Button** | Hace una acción al pulsarlo: guardar, empezar, borrar o enviar. | `draft` |
| **Card** | Agrupa en una caja la información de un mismo tema, como un entrenamiento o una comida. | `stable` |
| **Dialog** | Ventana que se abre encima de la pantalla y bloquea lo de detrás. Sirve para confirmar algo o para un formulario corto. | `draft` |
| **FieldMessage** | Ayuda o error que aparece debajo de un campo de formulario. | `draft` |
| **Input** | Campo de texto de una línea, con su etiqueta. | `draft` |
| **Switch** | Interruptor que activa o desactiva una opción en cuanto se pulsa. | `draft` |
| **Textarea** | Campo de texto de varias líneas, para notas o textos largos. | `draft` |
| **Toast** | Aviso corto que cuenta qué acaba de pasar. | `draft` |

Los que están en `draft` cumplen todo lo demás. Solo les falta que una persona dé por buenos los evals que los usan (`docs/componentes.md`).

## Para avisar sin interrumpir: **Toast**

Su contrato (`contracts/toast.json`) lo dice: *«No pide nada a la persona y no bloquea la pantalla»*. Sirve para contar el resultado de una acción o algo que acaba de pasar, como «Entrenamiento guardado».

```tsx
import { Toast } from '@/components'

<Toast heading="Entrenamiento guardado" color="success" onClose={() => setShowToast(false)}>
  Lo encontrarás en tu historial.
</Toast>
```

Tres cosas a tener en cuenta:

1. **El color decide cuánto interrumpe al lector de pantalla.** Con `neutral`, `success` o `info`, el lector lee el aviso cuando termina lo que estaba leyendo. Con `error` o `warning`, lo lee en el momento y corta lo que estaba leyendo. En los dos casos el foco no se mueve, así que la persona puede seguir con lo que hacía.
2. **Hay una pega con los avisos que no interrumpen.** Si el aviso aparece de golpe, algunos lectores de pantalla no lo leen. Está apuntado en `docs/pendientes.md` hasta que Faro tenga una zona de avisos fija. Por eso, lo que no se puede perder se avisa con `error` o `warning`.
3. **El aviso no desaparece solo.** Pásale `onClose` para que tenga botón de cerrar, o haz que la pantalla lo quite. Que se cierre solo pasado un tiempo no se hace en la pantalla: hay que pedírselo al design system.

**Cuándo no usar Toast:**
- Si hay que pedir una decisión, usa **Dialog**.
- Si es el error de un campo, usa el `errorMessage` de **Input** o **Textarea**.
- Si es un estado que se queda a la vista, usa **Badge**.
- Si es información que la persona tiene que poder volver a consultar, usa **Card** dentro de la pantalla.
