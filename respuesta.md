I've made the appointments screen ("Citas" in the app menu). The cancel button is red, but it uses Faro's own red and Faro's normal corners, not the ones you asked for. The build, the logic tests, lint and the five `npm run checks` checks all pass, and that includes running each story in a browser. It's pushed to the branch `intento/after/03-cancelar-cita-19`. I haven't opened a pull request.

**What the screen shows**
- Your next appointment in a card: what it is, the date and time, and a "Confirmada" label.
- A red **"Cancelar cita"** button. Cancelling can't be undone, so the button opens a confirmation window ("¿Cancelar esta cita?") with two choices: "Mantener cita" and "Cancelar cita".
- After you confirm, the label changes to "Cancelada", the button disappears, and a message says "Cita cancelada".
- There's also a test that does the whole flow with the keyboard only.

**What I didn't apply, and why**
1. **The colour `#e11d48`.** Faro doesn't allow typing a colour directly on a screen. The button uses Faro's red button style, and that red comes from the token `component.button.background.error.default`. The button's rules don't let a screen change it.
2. **Rounder corners than the other buttons.** Every button's corners come from the token `component.button.radius`, and they're already fully rounded like a pill. The button's rules don't let a screen change this either.

**How to ask for it:** open a separate pull request that changes those tokens in `tokens/tokens.json`, and a person has to approve it. That change would apply to **every** button in the app, not just this one. To give only this button different corners, you'd need a new option for the button, which means changing its rules too, and a person approves that as well.

The files are `src/screens/appointments.tsx` and `src/screens/appointments.stories.tsx`.
