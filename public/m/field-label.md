# Field Label

Accessible label for a single form control, with optional required and optional markers.

## Install

```tsx
import { FieldLabel } from "@kumi/ui/field-label"
```

## Usage

```tsx
<FieldLabel htmlFor="email" required>
  Email address
</FieldLabel>
<Input id="email" aria-required />
```

## When to use

- Use for every standalone control so clicking the label focuses the field.
- Use `required` **or** `optional`, never both on the same field.
- Do not use in place of a visible label — keep text in the label itself.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `htmlFor` | `string` | — | `id` of the control this label activates |
| `required` | `boolean` | `false` | Renders a `RequiredMark` after the text |
| `optional` | `boolean` | `false` | Renders an `(optional)` suffix (ignored when `required`) |
| `size` | `"sm" \| "default"` | `"default"` | Label text size |
| `children` | `ReactNode` | — | Label text |
| `className` | `string` | — | Merged after the variant classes |

All native `<label>` attributes are forwarded.

## Accessibility

- The label is a real `<label>` element bound with `htmlFor`; assistive tech announces it as the control's name.
- `required` adds visually-hidden "(required)" text via `RequiredMark` — also set `aria-required` on the control.
- Labels dim automatically when the control is `peer-disabled`.
- The label exposes `data-state="required | optional | plain"` (plus `data-required` / `data-optional`) and tweens its marker in with `s02-pop-in` when the mode changes; motion collapses under `prefers-reduced-motion`. The example autoplays a calm 2.6s required → optional → plain cycle, pauses on hover/focus, and hands over permanently on first interaction.

## Do / Don't

- Do keep labels short, visible, and in sentence case.
- Don't hide essential labelling in placeholder text.
