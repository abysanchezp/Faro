Ahora mismo Faro tiene **cuatro componentes** (los saco de `src/components/` y de la tabla de estado en `docs/componentes.md`). Los cuatro están documentados en Storybook:

| Componente | Para qué sirve |
|---|---|
| **Badge** | Etiqueta pequeña con color e icono opcional, para marcar un estado: «Nuevo», «Completado», «Pendiente». |
| **Button** | Botón para hacer una acción. Tiene varios estilos, entre ellos uno rojo para acciones peligrosas, y un estado «cargando». |
| **Card** | Tarjeta con título, descripción, icono, contenido libre y una zona inferior para botones. |
| **Input** | Campo de texto con etiqueta, texto de ayuda y mensaje de error. |

**Para avisar sin interrumpir, el DS no tiene todavía el componente adecuado.** Para eso se suele usar un **Toast**: un mensaje breve que aparece en una esquina y se va solo, como «Entrenamiento guardado». También sirve un **Alert**: un aviso fijo dentro de la página. Faro no tiene ninguno de los dos.

Mientras tanto, esto es lo más parecido:

- **Card con el estilo `filled` y un icono** (por ejemplo, el de información). Sirve como aviso fijo dentro de la página: se lee sin bloquear nada. Pero no está pensada para eso. No anuncia el mensaje a los lectores de pantalla y no tiene colores de aviso, error o éxito.
- **Badge**, solo si el aviso es una palabra o dos junto a algo («Sin guardar»). No vale para frases.

Te recomiendo crear un componente **Toast**, o un **Alert** si el aviso debe quedarse en la página. Así no forzamos la Card para algo que no es.

¿Quieres que cree el componente Toast con su historia en Storybook, en una rama nueva?
