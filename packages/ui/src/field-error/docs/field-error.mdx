# Field Error

Validation message for one field, announced as an alert and wired to the control with `aria-describedby` and `aria-invalid`.

## Install

```tsx
import { FieldError } from "@kumi/ui/field-error"
```

## Usage

```tsx
const error = value && !value.includes("@") ? "Enter a valid email address." : null

<Input id="email" aria-invalid={error ? true : undefined} aria-describedby={error ? "email-error" : undefined} />
<FieldError id={error ? "email-error" : undefined}>{error}</FieldError>
```

## When to use

- Use for the first failing rule on a field, in plain language with the fix ("needs an @").
- Replace the `FieldHint` description while an error is showing; do not describeby both at once.
- Do not use for a whole-form summary — use `FormSummary` for that.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Referenced by the control's `aria-describedby` |
| `role` | `string` | `"alert"` | Live-region role; override only inside an already-announced region |
| `size` | `"sm" \| "default"` | `"default"` | Message text size |
| `children` | `ReactNode` | — | Error message; nothing renders when empty |
| `className` | `string` | — | Merged after the variant classes |

All native `<p>` attributes are forwarded. A warning icon renders before the message and is hidden from assistive tech.

## Accessibility

- `role="alert"` announces the message when it appears; keep messages short so the announcement stays useful.
- Set `aria-invalid` on the control and point `aria-describedby` at this element's `id`.
- Colour is never the only signal: the icon plus text carry the meaning.

## Do / Don't

- Do say how to fix it ("Use at least 8 characters").
- The message enters with an `s02-pop-in` tween (`data-state="error"`); the rose warning icon is an indicator only and the printed message carries the meaning. Motion collapses under `prefers-reduced-motion`. The example autoplays a calm 2.6s cycle through invalid, valid, and required states, pauses on hover/focus, and hands over permanently on first interaction.
- Don't show errors before the user has interacted, and don't stack multiple errors here — use `FormSummary`.
