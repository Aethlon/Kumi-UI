# Run Clone

Clone one run without opening a dialog: an inline confirm panel asks for the copy's name, in place.

## When to use

- Use it on a run detail surface where "run it again, slightly differently" is the next action.
- Do not use it for destructive actions — prefer a real confirmation dialog there.

## Install

```tsx
import { RunClone } from "@kumi/ui/run-clone"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| runId | string | RUN-0420 | Source run identifier |
| initialName | string | `{runId} copy` | Suggested clone name (editable) |
| disabled | boolean | false | Disables clone actions |
| onClone | (name) => void | — | Fires with the trimmed clone name on confirm |
| onCancel | () => void | — | Fires when the inline confirm is cancelled |

## Accessibility

- The confirm panel is inline in reading order; the name field is focused on open and labelled.
- Confirm is disabled (not just dimmed) while the name is blank; `Enter` submits, cancel resets the name.
- The cloned result is an `aria-live` announcement with the new name as text.

## Do / Don't

- Do wire `onClone` to create the copy server-side — this component owns only the interaction.
- Don't stack a modal on top of it; the inline pattern is the point.

## Motion

- Phase changes (idle → naming → cloned) cross-fade through a staged presence swap instead of snapping; the cloned badge pops once.
- The phase badge carries intent color with its printed word (`SOURCE`, `NAMING`, `CLONED`).
- Buttons keep a visible press state and 44px touch targets on phones; reduced motion collapses the swap to the instant end state.
