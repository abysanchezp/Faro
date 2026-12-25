Faro tiene ahora mismo **4 componentes**, todos en `src/components/` y con su página en Storybook:

| Componente | Para qué sirve |
|---|---|
| **Button** | Lanzar acciones. Tiene 5 estilos (`solid`, `soft`, `outline`, `ghost`, `danger`), 3 tamaños, puede llevar icono y tiene estado de carga. |
| **Input** | Campo de texto con etiqueta, texto de ayuda y mensaje de error. |
| **Card** | Tarjeta para agrupar contenido, con título, descripción, icono y pie. |
| **Badge** | Etiqueta pequeña de estado, como «Pendiente» o «Completado», en 7 colores. |

Lo he comprobado en `src/components/index.ts`, en `docs/componentes.md` y en la auditoría `docs/audit.md`.

**¿Cuál usar para avisar sin interrumpir?** Ninguno está pensado para eso. Faro todavía no tiene un componente de aviso: ni un mensaje que aparece un momento y desaparece solo (lo que suele llamarse *toast*), ni una franja de aviso dentro de la página (*alert* o *banner*). El README tampoco lo incluye en la lista de componentes previstos.

Lo que más se acerca hoy:

- **Card con variante `filled`** y un icono de aviso: sirve como franja fija dentro de la página. Pero no tiene colores para cada tipo de aviso (información, éxito, atención, error). Además, los lectores de pantalla no anuncian que ha aparecido un aviso.
- **Badge**: solo sirve para marcar el estado de algo concreto, como «Pendiente». Es demasiado pequeño para dar un mensaje.

Si te parece, puedo proponer un componente nuevo de aviso, creado desde cero como piden las normas del proyecto. Puede ser un *toast* que aparece en una esquina y se cierra solo, una franja fija en la página, o los dos. Lo prepararía para que los lectores de pantalla lo anuncien sin cortar lo que la usuaria está haciendo. Iría en una rama propia con su página de Storybook y una Pull Request.

¿Quieres que prepare ese componente de aviso, y en qué formato: el que se cierra solo, la franja fija o los dos?
