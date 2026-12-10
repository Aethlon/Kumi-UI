# Wizard dialog

Multi-step modal dialog composed on the shipped `Dialog` primitive. Step
state is internal: Back/Next move through `steps`, Finish completes, and
the wizard resets to `startStep` every time it opens.

## Install

```tsx
import { WizardDialog } from "@kumi/ui/wizard-dialog"
```

## Usage

```tsx
<WizardDialog
  title="Provision relay"
  steps={[
    { id: "endpoint", label: "Endpoint", content: <p>…</p> },
    { id: "review", label: "Review", content: <p>…</p> },
  ]}
  onComplete={(stepIndex) => finish(stepIndex)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Start wizard"` | Built-in trigger; `null` renders none |
| `title` / `description` | ReactNode | required / — | Header copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `steps` | `WizardStep[]` | required | `{ id, label, description?, content }` |
| `startStep` | number | `0` | First step shown on open |
| `cancelLabel` / `backLabel` / `nextLabel` / `finishLabel` | string | `"Cancel"` / `"Back"` / `"Next"` / `"Finish"` | Action labels |
| `onComplete` | `(stepIndex: number) => void` | — | Called on finish, then closes |
| `onCancel` | `() => void` | — | Called on cancel |
| `onStepChange` | `(stepIndex: number) => void` | — | Called on every step change |
| `size` | `sm \| default \| lg` | `default` | Surface width |

## Accessibility

Progress steps are an ordered list with `aria-current="step"`; the bar is a
`progressbar` with `aria-valuenow`. Focus stays trapped in the dialog (Base
UI) and Esc cancels.

## Do / don't

- Do keep each step to one decision; validate before advancing.
- Don't put the wizard's only save path outside `onComplete`.

## Behavior & motion

Composed on `Dialog`: focus is trapped and restored, `Escape` and backdrop presses cancel, and `Tab` reaches the footer actions in order. Back/Next move `aria-current="step"` and the progress bar updates; motion stages `s02-overlay-in` / `s02-dialog-in` on enter and the faster pair on exit, collapsing under `prefers-reduced-motion`. At 390px the panel is `calc(100vw - 1.5rem)`, the step strip wraps and the body scrolls inside.
