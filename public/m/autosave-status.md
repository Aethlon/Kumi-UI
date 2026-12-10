# Autosave status

A presentational autosave readout — idle, dirty, saving, saved, error, or offline — with the last-save timestamp and autosave cadence in the dotmatrix face. It owns no timers; the consumer drives the state.

## When to use

- Use it when edits autosave on a cadence and users need confidence their work is kept.
- For manually saved drafts use `DraftStatus`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| state | `"idle" \| "dirty" \| "saving" \| "saved" \| "error" \| "offline"` | `"idle"` | Autosave lifecycle state |
| savedAt | string | - | Dotmatrix last-save timestamp |
| intervalLabel | string | - | Cadence readout, e.g. `"every 30s"` |
| onRetry | () => void | - | Shown in error/offline states |
| variant | `"default" \| "quiet"` | `"default"` | Bordered pill or flush |
| size | `"sm" \| "md"` | `"md"` | Density |

## Accessibility

The readout is a `role="status"` region with `aria-live="polite"` and a state-specific `aria-label` including the timestamp. The saving spinner collapses under reduced motion.

## Do / don't

- Do pass the real cadence as `intervalLabel` so the readout matches behaviour.
- Do not show `saved` before the write completes.
