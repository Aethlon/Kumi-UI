# Formatted Input

Renders its value through a caller-supplied `format` function on every keystroke and blur — uppercase SKUs, grouped numbers, currency shapes.

## Install

```tsx
import { FormattedInput } from "@kumi/ui/formatted-input"
```

## When to use

- Use when display formatting is algorithmic (group, case-fold, pad) rather than a fixed mask.
- Do not use for fixed-shape masks; use MaskedInput.

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `format` | `(raw: string) => string` | Required; transforms typed input |
| `parse` | `(formatted: string) => string` | Derives the raw value; defaults to identity |
| `onValueChange` | `(formatted, raw) => void` | Prefer this over native `onChange` for controlled state |
| `suffix` | ReactNode | Optional inline-end adornment |
| `label` / `hint` / `error` | string | Standard field wiring |
| `size` | `sm \| default \| lg` | Field height |

## Accessibility

The text is shown in `font-dotmatrix` so grouping reads as telemetry. Keep `format` pure and length-stable where possible so the caret does not jump unexpectedly.

## Do / don't

- Do make `format` idempotent: formatting formatted text must be a no-op.
- Don't swallow `onChange` semantics — controlled parents should listen to `onValueChange`.

## Interaction

- The hint/error line reveals with a staged \grid-template-rows\ + opacity tween (\data-open\/\data-closed\ on \[data-slot=formatted-input-message]\) instead of popping in and out; \ria-describedby\ keeps pointing at whichever message is shown.
- The control is a 44px touch target, tints on hover, and shows a \ocus-within\ ring (destructive tint when invalid). The suffix brightens while the field is focused.
- The example autoplays a 2.6s SKU fill-in loop, pausing on hover/focus and handing over permanently on interaction; it is static under reduced motion.
