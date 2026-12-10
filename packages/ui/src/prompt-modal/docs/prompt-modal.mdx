# Prompt modal

Modal dialog that collects one value (rename, title, note) composed on the
shipped `Dialog`, `Input` and `Label` primitives. Enter submits; Esc and
overlay click cancel.

## Install

```tsx
import { PromptModal } from "@kumi/ui/prompt-modal"
```

## Usage

```tsx
<PromptModal
  title="Rename relay"
  label="Relay name"
  defaultValue={name}
  onSubmit={(value) => setName(value)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Rename relay"` | Built-in trigger; `null` renders none |
| `title` / `description` | ReactNode | required / — | Header copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `label` / `placeholder` | string | `"Name"` / — | Field label and placeholder |
| `defaultValue` | string | `""` | Restored each time the modal opens |
| `type` | string | `"text"` | Native input type |
| `required` | boolean | `true` | Disables submit while empty |
| `submitLabel` / `cancelLabel` | string | `"Save"` / `"Cancel"` | Action labels |
| `onSubmit` | `(value: string) => void` | — | Called on submit, then closes |
| `onCancel` | `() => void` | — | Called on cancel |
| `size` | `sm \| default \| lg` | `default` | Surface width |

## Accessibility

The field is labelled via `htmlFor`/`id`; focus moves into the dialog on
open and the input receives focus from the Base UI focus trap.

## Do / don't

- Do keep prompts to a single field; multi-field forms belong in `Modal`.
- Don't validate beyond non-empty here — surface field errors in the form.

## Behavior & motion

Composed on `Dialog`: the field receives initial focus, focus is trapped and restored to the trigger, `Enter` submits, and `Escape` / backdrop presses cancel. The backdrop and panel stage with `s02-overlay-in` / `s02-dialog-in` and exit faster via the `s02-*` pair, collapsing under `prefers-reduced-motion`. At 390px the panel is `calc(100vw - 1.5rem)` and the input keeps its 40px touch height.
