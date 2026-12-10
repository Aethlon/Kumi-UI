# Segmented Input

General segmented code boxes: one character per box with auto-advance, paste distribution, grouping separators, and an `alphanumeric | numeric | alpha` pattern.

## Install

```tsx
import { SegmentedInput } from "@kumi/ui/segmented-input"
```

## When to use

- Use for license keys and reference codes of any length.
- Do not use for device PINs (PinInput) or one-time codes (OtpField) — those carry narrower defaults.

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `length` | number (default 6) | Number of boxes |
| `groupSize` / `separator` | number / string (`-`) | Inserts a separator every `groupSize` boxes |
| `pattern` | `alphanumeric \| numeric \| alpha` | Accepted characters |
| `value` / `defaultValue` | string | Separator characters in the value are ignored |
| `onChange` / `onComplete` | `(value) => void` | `onComplete` fires when every box is filled |
| `name` | string | Renders a hidden input for form submission |

## Accessibility

Boxes are a labelled group; each box is named "… character N of M". Typing advances focus, Backspace on an empty box clears and moves to the previous box, arrows/Home/End move between boxes, and paste fills from the focused box.

## Do / don't

- Do set `groupSize` to mirror how the code is printed (`XXXX-XXXX`).
- Don't rely on the visual separator being part of the value — it is not.
