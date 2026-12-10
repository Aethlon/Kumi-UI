# Confirm dialog

Destructive confirmation composed on the shipped `AlertDialog` primitive.
The confirm action is styled destructive by default; cancelling is always
available.

## Install

```tsx
import { ConfirmDialog } from "@kumi/ui/confirm-dialog"
```

## Usage

```tsx
<ConfirmDialog
  title="Delete relay?"
  description="This removes all telemetry for RELAY-0420."
  onConfirm={removeRelay}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Delete relay"` | Built-in trigger; `null` renders none |
| `title` | ReactNode | required | Header title |
| `description` | ReactNode | — | Warning copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `confirmLabel` / `cancelLabel` | string | `"Delete"` / `"Cancel"` | Action labels |
| `tone` | `destructive \| default` | `destructive` | Icon chip + confirm styling |
| `loading` | boolean | `false` | Disables confirm |
| `onConfirm` / `onCancel` | `() => void` | — | Action callbacks |

## Accessibility

Rendered as `role="alertdialog"`; focus is trapped in the dialog and the
title/description are wired via `aria-labelledby` / `aria-describedby`.

## Do / don't

- Do confirm irreversible actions, with copy that names the target.
- Don't use for routine saves — those should not need a confirmation.

## Behavior & motion

Composed on `AlertDialog`: `role="alertdialog"`, trapped and restored focus, `Escape` cancels, and backdrop presses are blocked. The confirm action is a Base UI close part, so it dismisses through `onOpenChange` after `onConfirm`. Motion uses `s02-overlay-in/out` + `s02-dialog-in/out`, collapsing under reduced motion; at 390px the panel is `calc(100vw - 1.5rem)` with 44px footer targets.
