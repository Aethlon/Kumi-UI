# Agent Status

One agent's run state in three densities: a pill, a bare dot, or an inline dot + label — all delegated to the shared status primitives.

## When to use

- `display="pill"` in cards, rows and headers where the state must be read at a glance.
- `display="dot"` on avatars/tiles where space is tight (pair it with a text label nearby).
- `display="inline"` in dense telemetry lines.
- For connectivity (`online / idle / busy / offline`) use `AgentPresence` instead.

## Install

```tsx
import { AgentStatus } from "@kumi/ui/agent-status"
```

## Usage

```tsx
<AgentStatus status="running" />
<AgentStatus status="complete" display="inline" />
<AgentStatus status="error" display="dot" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `AgentStatusValue` | `"idle"` | Run state; drives hue and default label |
| `label` | `string` | derived | Overrides the default label (`error` → "Failed", `complete` → "Done") |
| `display` | `"pill" \| "dot" \| "inline"` | `"pill"` | Density |
| `size` | `"sm" \| "md"` | `"md"` | Text scale (inline/dot) |
| `children` | `ReactNode` | — | Extra content after the readout |
| `className` | `string` | — | Merged after variant classes |

Slots: `agent-status` (with `data-status`, `data-display`), inner `agent-status-pill` or `status-indicator`.

## Accessibility

- Pill mode is `role="status"` with an accessible label.
- Dot mode keeps a screen-reader-only label via the shared indicator.
- The breathing dot collapses under `prefers-reduced-motion` (token choreography).

## Motion

- The indicator is re-keyed on every status change, so the pill/dot swaps with a 200ms `--ease-snappy` fade rather than an instant text swap.
- Hues come from the shared status vocabulary (emerald done, amber live/warning, rose failed, sky paused, brand online/complete) and are always paired with the printed label.
- `prefers-reduced-motion` renders the new state immediately.

## Do / don't

- Do keep one density per surface.
- Don't use the bare dot as the only status cue in content that must be understood without context.
