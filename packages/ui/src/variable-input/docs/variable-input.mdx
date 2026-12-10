# Variable input

A text editor for message templates that understands `{{token}}` variables. Tokens in the text appear as removable chips, and known variables can be inserted at the caret with one click.

## When to use

- Use it when a composer builds templates with named placeholders (`{{user_name}}`, `{{city}}`).
- Do not use it for plain messages; use `Input` or `Textarea`. For @-mentions use `MentionInput`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"Message"` | Label for the field and the token count readout |
| value / defaultValue | string | `""` | Controlled or uncontrolled text including tokens |
| onValueChange | (value) => void | - | Fired on every edit, insert, or chip removal |
| onTokenInsert | (name) => void | - | Fired when a quick-pick token is inserted |
| variables | VariableTokenOption[] | `[]` | Insertable tokens (`{ name, label?, description? }`) |
| placeholder | string | - | Textarea placeholder |
| disabled | boolean | `false` | Blocks editing, inserting, and removing |
| variant | `"default" \| "quiet"` | `"default"` | Bordered card or flush |
| size | `"sm" \| "md"` | `"md"` | Density |

## Motion & state

- The root exposes `data-state` (`filled` / `empty`) and `data-token-count`.
- Token chips pop in with an eased `s02-pop-in`; the chip row reveals with `grid-template-rows: 0fr → 1fr` plus opacity and collapses when the last variable is removed. The empty hint fades in the opposite direction.
- The variable counter re-settles with a short eased pop on every change.
- Insert buttons and chip remove controls are 44px targets on touch screens; remove presses scale to 0.9.
- `prefers-reduced-motion` collapses every tween to its end state.

## Accessibility

The field is labelled by `label`; the variable count announces politely via `aria-live`. Every chip remove control is named (`Remove variable <name>`), and every insert button is named (`Insert variable <name>`) with a visible focus ring.

## Do / don't

- Do keep token names short and machine-readable (`user_name`, not a sentence).
- Do not use tokens for user-visible prose that should never be substituted.
