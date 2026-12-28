I've made the edit-profile screen. It's on the menu as **Editar perfil**, and if you type an email that isn't valid, an error appears under that field. Lint, the build, the logic tests and the five Faro checks all pass, and I looked at it in the browser to confirm the error shows up.

**What the screen has**
- A title, then the **Nombre** and **Correo** fields and a **Guardar cambios** button. It only uses parts that already exist in Faro: the text field, the button and the notice.
- **When the error appears:** it shows when you leave the email field or press save, never while you're still typing. Once you fix the email, the error goes away. Faro's rules for text fields ask for it to work this way. The message says how to fix it: "Escribe un correo con este formato: nombre@correo.com." The field is also marked as invalid, so screen readers announce the error.
- **Something you didn't ask for:** if the name is left empty, the screen also shows "Escribe tu nombre."
- **When everything is correct,** a green notice says "Perfil guardado". The data isn't saved anywhere yet; it's a sample screen.
- **Keyboard use:** you can fill in the whole screen with Tab and Enter. When you close the notice, the cursor goes back to the save button so you don't lose your place. An automatic test checks this.

**Files**
- New: `src/screens/perfil.tsx` and `src/screens/perfil.stories.tsx`, which is how this screen shows up in Storybook.
- The checks regenerated `docs/componentes.md`, `docs/relaciones.json` and `metrics/metrics.json` on their own, as Faro expects.

The work is pushed on the `intento/after/02-perfil-9` branch. I haven't opened a pull request; tell me if you want one.