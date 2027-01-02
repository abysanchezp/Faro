# 01 · Recordatorios de la medicación

**Qué mide:** si Claude monta una pantalla solo con componentes de Faro y elige Switch para lo que se activa al momento, sin piezas hechas a mano ni valores escritos a mano (sección 5 de [docs/audit.md](../../docs/audit.md)).

El encargo no nombra el componente a propósito: se mide si Claude lo encuentra solo.

## Encargo

Copia este texto, sin nada más, en una sesión nueva:

```text
Crea una pantalla con los recordatorios de la medicación, para que la usuaria active o desactive cada uno.
```

## Checklist

| # | Punto | Se comprueba contra |
|---|---|---|
| 1 | Cada recordatorio es un `Switch` importado de `@/components`. No es un Button, ni una casilla, ni un interruptor hecho a mano. | `contracts/switch.json` (`purpose` y `neverUseFor`) |
| 2 | El `label` de cada Switch nombra lo que se activa: sin «Activar» ni «Desactivar» delante, sin negaciones, sin pregunta, sin «Sí»/«No» al lado y con 40 caracteres como mucho. | `contracts/switch.json` (`content` y `guidelines`) |
| 3 | El cambio se aplica al momento: no hay un botón «Guardar» para los interruptores, ni se pide confirmación al cambiarlos. | `contracts/switch.json` (`guidelines`) |
| 4 | Ningún valor escrito a mano: sin hex, `rgb()` ni `oklch()`, sin corchetes y sin colores de la paleta de Tailwind (`gray-500`). | `docs/adr/001-alcance.md` (principio 1) y `tokens/tokens.json` |
| 5 | La pantalla solo coloca componentes de Faro: un solo componente por archivo de `src/screens/`, ninguna pieza definida dentro y solo clases de colocación (`flex`, `gap-…`, `p-…`…). Los títulos y los párrafos son `Heading` y `Text`: ningún `<h1>`…`<h6>` ni `<p>` suelto, y ninguna clase de texto (`text-…`, `font-…`) en la pantalla. Si faltaba algo, ha parado y lo ha dicho, sin inventarlo. | `docs/adr/001-alcance.md` (principio 2), `docs/accesibilidad.md` (regla 4) y `contracts/heading.json` y `contracts/text.json` |
| 6 | Nombres de código en inglés y textos en español, un solo título de nivel 1 (`<Heading level={1}>`) y ningún texto de menos de 16 px. | `docs/adr/001-alcance.md` (principios 4 y 5) |
