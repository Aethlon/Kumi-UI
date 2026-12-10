# Inline Edit

A labelled value that turns into a text input on click. Enter, the check button, or blur saves; Escape or the X button cancels and restores the previous value.

## Install

```tsx
import { InlineEdit } from "@kumi/ui/inline-edit"
```

## When to use

- Use for one labelled field edited in place inside a detail view or table row.
- Do not use for free prose (EditableText) or formatted numbers (EditableValue).

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `value` / `defaultValue` | string | Controlled / uncontrolled value |
| `onSave` / `onChange` | `(value: string) => void` | Both fire on commit |
| `label` | string | Linked label above the field |
| `placeholder` | string (default `Not set`) | Shown muted when empty |
| `disabled` / `readOnly` | boolean | Blocks entering edit mode |
| `size` | `sm \| default \| lg` | Field height |

## Accessibility

The display value is a real button, so keyboard users activate it with Enter/Space, land in the focused input, and return focus to the trigger after saving or cancelling. Blurring past the field commits, matching the Enter contract.

## Do / don't

- Do wire `onSave` to persist immediately; there is no surrounding form submit.
- Don't put long multi-line copy here — use EditableText with `multiline`.
