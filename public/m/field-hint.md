# Field Hint

Supporting text for a field — format guidance, constraints, and consequences — wired to the control with `aria-describedby`.

## Install

```tsx
import { FieldHint } from "@kumi/ui/field-hint"
```

## Usage

```tsx
<Input id="username" aria-describedby="username-hint" />
<FieldHint id="username-hint">3–20 characters, letters and numbers only.</FieldHint>
```

## When to use

- Use for format help that is needed **before** the user types.
- Do not use for errors — use `FieldError` for those, and point `aria-describedby` at the error instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Referenced by the control's `aria-describedby` |
| `size` | `"sm" \| "default"` | `"sm"` | Hint text size |
| `tone` | `"default" \| "quiet"` | `"default"` | Muted emphasis |
| `children` | `ReactNode` | — | Hint text; nothing renders when empty |
| `className` | `string` | — | Merged after the variant classes |

All native `<p>` attributes are forwarded.

## Accessibility

- Give the hint an `id` and list it in the control's `aria-describedby` so screen readers announce it with the field.
- Remove the `id` reference (or the hint) when the hint disappears, so no dangling description remains.

## Do / Don't

- Do state constraints up front ("Up to 25 MB", "PDF or PNG").
- The hint enters with an `s02-pop-in` tween (`data-state="hint"`); motion collapses under `prefers-reduced-motion`. The example autoplays a calm 2.6s cycle showing and hiding the hint as the value grows, pauses on hover/focus, and hands over permanently on first interaction.
- Don't repeat the label or placeholder in the hint.
