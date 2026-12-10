# Draft status

A presentational draft lifecycle readout — idle, saving, saved, or error — with a dotmatrix saved timestamp and optional *Save now* / *Retry* affordances. It owns no timers; the consumer drives the state.

## When to use

- Use it next to a composer field whose edits are saved manually or on a debounce you control.
- For automatic periodic saving use `AutosaveStatus`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| state | `"idle" \| "saving" \| "saved" \| "error"` | `"idle"` | Lifecycle state |
| savedAt | string | - | Dotmatrix timestamp shown when saved |
| idleLabel | string | `"Draft"` | Idle copy |
| saveLabel | string | `"Save now"` | Inline save button label (idle only) |
| onSave | () => void | - | Shown in idle state |
| onRetry | () => void | - | Shown in error state |
| variant | `"default" \| "quiet"` | `"default"` | Bordered pill or flush |
| size | `"sm" \| "md"` | `"md"` | Density |

## Accessibility

The readout is a `role="status"` region with `aria-live="polite"` and a state-specific `aria-label` (including the saved timestamp). The saving spinner collapses under reduced motion.

## Do / don't

- Do update `savedAt` from the real save completion time.
- Do not fake a saved state before the write completes.
