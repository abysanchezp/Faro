Ahora mismo Faro tiene **4 componentes**, todos documentados en Storybook (según `docs/componentes.md`):

| Componente | Para qué sirve |
|---|---|
| **Badge** (etiqueta) | Una píldora pequeña con un texto corto y, si quieres, un icono. Por ejemplo «Pendiente» o «Completado». Tiene 7 colores, 3 aspectos (suave, relleno o con borde) y 2 tamaños. |
| **Button** (botón) | Para acciones. Tiene 5 aspectos (entre ellos uno de peligro, `danger`), 3 tamaños, puede llevar icono, mostrar solo el icono o ponerse en modo «cargando». |
| **Card** (tarjeta) | Un bloque con título, descripción, icono, contenido y una zona inferior para botones. Tiene 3 aspectos: con borde, con sombra o con fondo de color. |
| **Input** (campo de texto) | Un campo de formulario con etiqueta, texto de ayuda, mensaje de error e icono opcional. |

**Para avisar sin interrumpir:** Faro todavía no tiene un componente pensado para eso. Faltan dos piezas habituales: un **aviso fijo dentro de la pantalla** (Alert o Banner) y un **mensaje que aparece un momento y se va solo** (Toast). Tampoco hay ventanas emergentes (modales), así que de momento nada en Faro interrumpe a la usuaria.

Con lo que hay hoy, yo haría esto:

- **Para un aviso corto ligado a un elemento**, usa **Badge**. Por ejemplo, un `Badge color="amber" icon={IconAlertTriangle}` con el texto «Revisión pendiente» junto a un objetivo. Es la opción más discreta, pero solo vale para dos o tres palabras.
- **Para un aviso con más texto**, como «Tu revisión mensual es la semana que viene», usa **Card** con `variant="filled"`, un icono, un título y una descripción. Es un apaño: la tarjeta no tiene colores para distintos tipos de aviso (información, éxito, advertencia o error), y los lectores de pantalla no anuncian lo que aparece en ella.

Mi recomendación es crear un componente **Alert** propio. Llevaría colores según el tipo de aviso, un icono y un botón opcional para cerrarlo, y avisaría a los lectores de pantalla sin mover a la usuaria de donde está. Después podríamos construir un **Toast** a partir de él. Seguiría las normas del repositorio: hecho desde cero, en su propia rama y propuesto con una Pull Request.

Un detalle aparte: el README todavía dice que no hay componentes publicados y que los componentes base están «Pendiente». Está desactualizado y conviene corregirlo.

¿Quieres que cree el componente Alert, con su documentación en Storybook, en una rama nueva?
