# Choice dialog

Modal dialog that asks the user to pick exactly one option from a radio
list, composed on the shipped `Dialog` and `RadioGroup` primitives.

## Install

```tsx
import { ChoiceDialog } from "@kumi/ui/choice-dialog"
```

## Usage

```tsx
<ChoiceDialog
  title="Telemetry retention"
  options={[
    { value: "7d", label: "7 days" },
    { value: "30d", label: "30 days", description: "Balanced default." },
  ]}
  defaultValue="30d"
  onConfirm={(value) => saveRetention(value)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Choose option"` | Built-in trigger; `null` renders none |
| `title` / `description` | ReactNode | required / — | Header copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `options` | `ChoiceDialogOption[]` | required | `{ value, label, description?, disabled? }` |
| `value` / `defaultValue` | string | — | Controlled / initial selection |
| `onValueChange` | `(value: string) => void` | — | Selection callback |
| `confirmLabel` / `cancelLabel` | string | `"Confirm"` / `"Cancel"` | Action labels |
| `onConfirm` | `(value: string) => void` | — | Called on confirm, then closes |
| `onCancel` | `() => void` | — | Called on cancel |
| `size` | `sm \| default \| lg` | `default` | Surface width |

## Accessibility

Radio group semantics from Base UI: arrow keys move between options, the
checked option is exposed via `aria-checked`, and confirm stays disabled
until a selection exists.

## Do / don't

- Do keep option lists short (2–5); long lists belong in a select.
- Don't pre-select a destructive option.

## Behavior & motion

Composed on `Dialog` + `RadioGroup`: focus enters the option list, stays trapped, and returns to the trigger on close; `Escape` and backdrop presses dismiss. Options are 44px tall with `Space` selecting the focused radio. Motion uses staged `s02-overlay-in` / `s02-dialog-in` enter and the faster exit pair, collapsing under `prefers-reduced-motion`; the panel is `calc(100vw - 1.5rem)` at 390px.
