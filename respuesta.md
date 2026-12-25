Faro tiene **9 componentes**. Los saco de `docs/componentes.md` y de sus contratos en `contracts/`:

| Componente | Para qué sirve | Estado |
|---|---|---|
| **Badge** | Etiqueta corta de estado o categoría («Completado»). Solo informa, no se pulsa. | `stable` |
| **Button** | Lanza una acción al pulsarlo (guardar, borrar, enviar). | `draft` |
| **Card** | Caja que agrupa la información de un mismo tema, como un entrenamiento o una comida. | `stable` |
| **Dialog** | Ventana que se abre encima de la pantalla y bloquea lo de detrás hasta que se cierra: confirmaciones o formularios cortos. | `draft` |
| **FieldMessage** | Ayuda o error debajo de un campo. Lo usan Input y Textarea por dentro. | `draft` |
| **Input** | Campo de texto de una línea, con su etiqueta. | `draft` |
| **Switch** | Interruptor que activa o desactiva una opción al momento. | `draft` |
| **Textarea** | Campo de texto de varias líneas. | `stable` |
| **Toast** | Aviso corto con el resultado de algo que acaba de pasar. | `draft` |

Los que están en `draft` cumplen todo salvo los evals, que aún no aciertan o no se han revisado.

### Para avisar sin interrumpir: **Toast**

Su contrato (`contracts/toast.json`) lo define así: un aviso que «no pide nada a la persona y no bloquea la pantalla». Por ejemplo, «Entrenamiento guardado» o «No hay conexión».

Cómo usarlo bien:
- **`color` según el resultado:** `success` si ha ido bien, `error` si ha fallado, `warning` si hay algo que vigilar, `info` para información y `neutral` para lo demás.
- **Para no interrumpir de verdad, usa `success`, `info` o `neutral`.** Con estos, el lector de pantalla espera a terminar lo que estaba leyendo. Con `error` o `warning` el aviso pasa a `role="alert"` y el lector lo lee en cuanto aparece, cortando lo que leía. Eso está bien para un fallo, pero no es la opción discreta.
- **Pon `onClose`:** el aviso no desaparece solo, así que tiene que poder cerrarse, salvo que la pantalla lo quite sola (por ejemplo, al cambiar de pantalla).
- **Texto:** el `heading` dice qué ha pasado y el mensaje dice qué hacer ahora. Sin exclamaciones y sin códigos de error.

```tsx
import { Toast } from '@/components'

<Toast color="success" heading="Entrenamiento guardado" onClose={hideToast}>
  Lo encontrarás en tu historial.
</Toast>
```

### Cuándo no es un Toast
- **Si la persona tiene que decidir algo**, es un **Dialog**. Ese sí interrumpe, a propósito.
- **Si es el error de un campo**, va en el `errorMessage` de **Input** o **Textarea**.
- **Si la información tiene que quedarse en pantalla para consultarla después**, no sirve un Toast, porque no se queda. Para un estado fijo puede ir una **Badge**, por ejemplo dentro de una **Card**.
