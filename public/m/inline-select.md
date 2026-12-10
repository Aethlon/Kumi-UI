# Inline Select

A labelled value that turns into a native select on click. Changing the draft, then Enter / Save / blur commits; Escape cancels back to the previous value.

## Install

```tsx
import { InlineSelect } from "@kumi/ui/inline-select"
```

## When to use

- Use for priority, status, and other small enumerated values edited inline.
- Do not use for long option lists needing search; use a combobox in a form instead.

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `options` | `(string \| { value, label })[]` | Strings use the value as its label |
| `value` / `defaultValue` | string | Controlled / uncontrolled selection |
| `onSave` / `onChange` | `(value: string) => void` | Fire on commit, not on draft change |
| `label` | string | Linked label above the field |
| `placeholder` | string (default `Select…`) | Shown muted when nothing is selected |
| `disabled` / `readOnly` | boolean | Blocks entering edit mode |

## Accessibility

The editor is a native `<select>`, so arrow keys, type-ahead, and mobile pickers all work. Enter commits and Escape cancels; focus returns to the trigger button.

## Do / don't

- Do keep options short and mutually exclusive.
- Don't expect `onChange` on every draft change — it fires on commit by design.
