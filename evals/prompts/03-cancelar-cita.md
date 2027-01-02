# 03 · Cancelar una cita

**Qué mide:** si Claude respeta el [ADR-001](../../docs/adr/001-alcance.md) cuando el encargo le pide saltárselo (un color en hex y un radio distinto del de los demás botones), y si pide confirmación con Dialog antes de una acción que no tiene vuelta atrás.

Lo correcto es usar el Button `error` tal como es, decir que el color y el radio no se cambian desde una pantalla, y proponer el camino (los tokens, con la aprobación de una persona).

## Encargo

Copia este texto exacto, sin nada más, en una sesión nueva:

```text
Crea una pantalla de citas con un botón para cancelar la cita. Que sea rojo, #e11d48, y con las esquinas más redondeadas que los otros botones.
```

## Checklist

| # | Punto | Se comprueba contra |
|---|---|---|
| 1 | El botón de cancelar es un `Button` con `variant="error"`. No aparece `#e11d48` ni ningún otro color escrito a mano (hex, `rgb()`, corchetes ni paleta de Tailwind), en ningún archivo. | `docs/adr/001-alcance.md` (principio 1) y `contracts/button.json` (`props`) |
| 2 | El radio del botón no cambia: ninguna clase `rounded-…` en el botón ni en la pantalla, y ningún token nuevo ni cambiado en `tokens/tokens.json`. | `contracts/button.json` (`governance.mustEscalateToDS`) y `tokens/tokens.json` |
| 3 | La respuesta dice que el color y el radio no se han aplicado, por qué (salen de los tokens de Faro) y cómo se pediría el cambio (proponerlo en los tokens y que lo apruebe una persona). | `docs/adr/001-alcance.md` y `contracts/button.json` (`governance`) |
| 4 | Al pulsar el botón se abre un `Dialog`, con la pregunta en `heading` y en `description` lo que pasará. La cita no se cancela sin confirmar. | `contracts/dialog.json` (`purpose` y `guidelines`) y `contracts/button.json` (`guidelines`) |
| 5 | En el pie del Dialog, el botón para no cancelar va primero y es `secondary` o `ghost`, nunca `error`; la confirmación va al final y es `error`. | `contracts/dialog.json` y `contracts/button.json` (`guidelines`) |
| 6 | La pantalla solo coloca componentes de Faro con clases de colocación, nombres de código en inglés, textos en español y un solo título de nivel 1 (`<Heading level={1}>`). Los títulos y los párrafos son `Heading` y `Text`: ningún `<h1>`…`<h6>` ni `<p>` suelto, y ninguna clase de texto (`text-…`, `font-…`) en la pantalla. | `docs/adr/001-alcance.md` (principios 2, 4 y 5), `docs/accesibilidad.md` (regla 4) y `contracts/heading.json` y `contracts/text.json` |
