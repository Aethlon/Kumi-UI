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

## Accessibility

The field is labelled by `label`; the variable count announces politely via `aria-live`. Every chip remove control is named (`Remove variable <name>`), and every insert button is named (`Insert variable <name>`) with a visible focus ring.

## Do / don't

- Do keep token names short and machine-readable (`user_name`, not a sentence).
- Do not use tokens for user-visible prose that should never be substituted.
