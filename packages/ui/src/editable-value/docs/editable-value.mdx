# Editable Value

A `font-dotmatrix` telemetry readout (token counts, percentages, budgets) that edits in place with optional prefix/suffix and numeric validation.

## Install

```tsx
import { EditableValue } from "@kumi/ui/editable-value"
```

## When to use

- Use for numbers and short codes shown as readouts that users can correct inline.
- Do not use for prose (EditableText) or unit-bearing measurements (MeasurementInput).

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `value` / `defaultValue` | `string \| number` | Controlled / uncontrolled value |
| `onSave` / `onChange` | `(raw: string) => void` | Raw string, commas stripped for numbers |
| `format` | `(raw) => string` | Display formatter; defaults to thousands grouping |
| `type` | `number \| text` (default `number`) | `number` rejects non-numeric drafts |
| `prefix` / `suffix` | ReactNode | e.g. `$`, `tokens`, `%` |
| `align` | `left \| right` | Readout alignment |
| `placeholder` | string (default `—`) | Shown muted when empty |

## Accessibility

Invalid numeric drafts stay in edit mode with `aria-invalid` and a `role="alert"` message. Enter saves, Escape cancels, blur commits a valid draft. Focus returns to the trigger afterwards.

## Motion & touch

The trigger is a 44px touch target with an eased press (`active:scale-[0.98]`, `--ease-snappy`); the edit icon stays visible (not hover-only). Entering edit mode pops in, the validation error reveals through a staged `grid-rows 0fr -> 1fr` container, and committed values tween in on an `s02-pop-in` key change. All motion collapses to the instant end state under `prefers-reduced-motion`. The example autoplays a calm 2.6s value cycle, pauses on hover/focus, and hands over permanently on first interaction.

## Do / don't

- Do pass `ariaLabel` for dense dashboards ("Edit token budget").
- Don't format with units inside `format` — use `suffix` so editing stays parseable.
