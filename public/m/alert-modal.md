# Alert modal

Single-action informational alert composed on the shipped `Dialog`
primitive, with tone-tinted media icons (`info`, `success`, `warning`,
`destructive`).

## Install

```tsx
import { AlertModal } from "@kumi/ui/alert-modal"
```

## Usage

```tsx
<AlertModal
  tone="warning"
  title="Telemetry gap detected"
  description="Buffered samples were replayed on reconnect."
  onAction={acknowledge}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Show alert"` | Built-in trigger; `null` renders none |
| `title` | ReactNode | required | Header title |
| `description` | ReactNode | — | Supporting copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `tone` | `info \| success \| warning \| destructive` | `info` | Icon tint |
| `actionLabel` | string | `"Got it"` | Acknowledgement button label |
| `onAction` | `() => void` | — | Called on acknowledgement |
| `onClose` | `() => void` | — | Called on any close path |
| `showCloseButton` | boolean | `true` | Built-in close button |

## Accessibility

Role `dialog` with Base UI focus trap; Esc, overlay click and the X button
all close it. Use `ConfirmDialog` when the user must explicitly choose
between two outcomes.

## Do / don't

- Do use for notices the user must acknowledge before continuing.
- Don't stack alert modals — one blocking notice at a time.

## Behavior & motion

Composed on `Dialog`: focus is trapped and restored, `Escape` and backdrop presses close it, and the acknowledgement action closes through `onOpenChange`. Motion stages the `s02-overlay-in` backdrop under the `s02-dialog-in` panel, exits with the faster `s02-*` pair, and collapses under `prefers-reduced-motion`. At 390px the panel is `calc(100vw - 1.5rem)` with internal scrolling and 44px footer targets.
