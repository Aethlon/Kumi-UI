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
