# Context Inspector

Context segment breakdown with switches that include or exclude each segment from the used total.

## When to use

- Use it when users can trim what goes into the next request (files, memory, history).
- Do not use it for a read-only usage readout (use Context Viewer or Context Meter).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `segments` | `ContextInspectorSegment[]` | — | `id`, `label`, `tokens`, optional description, `color` (CSS var), initial `enabled` |
| `total` | `number` | — | Total context window in tokens |
| `title` | `string` | `Context inspector` | Panel title |
| `onSegmentToggle` | `(segmentId, enabled) => void` | — | Fired when a segment switch flips |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density |

## Accessibility

- The stacked bar is a labelled progressbar whose value text counts only included segments.
- Each row has a `Switch` labelled "Include {segment}", so toggling works by keyboard and screen reader.
- The header total is `aria-live="polite"`; the free-token footer restates the math in text.

## Motion

- The stacked bar grows from zero on mount with a 40ms-per-segment stagger (capped at 240ms); the percent readout re-reveals on change and the warning tone tweens to `--rx-amber`.
- Rows cascade in and the switch carries an expanded 44px hit area on touch.
- The example adds a conversation turn every 2.4s then wraps, pauses on hover/focus, hands over on the first button press, and never loops under `prefers-reduced-motion`.

## Do / Don't

- Do reflect toggles into the next request payload via `onSegmentToggle` — the visual state alone sends nothing.
- Don't disable the system/instructions segment in a way users can break the agent with; guard it in your handler if needed.
