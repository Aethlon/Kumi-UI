# Agent Badge

A small telemetry badge for agents: the run-status pill when you pass `status`, or a tonal dotmatrix badge for a model id or short label.

## When to use

- Use `status` for live run state (`Running`, `Done`, `Failed`, …).
- Use `model` / `tone` for static telemetry such as `ATLAS-2`.
- Do not use it for counts — use the shared `Badge` or `UnreadBadge` there.

## Install

```tsx
import { AgentBadge } from "@kumi/ui/agent-badge"
```

## Usage

```tsx
<AgentBadge status="running" />
<AgentBadge model="ATLAS-2" tone="violet" />
<AgentBadge label="REVIEWER" tone="sky" size="sm" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `AgentBadgeStatus` | — | Renders the shared status pill (only when no `label`/`model`) |
| `label` | `string` | — | Custom badge text; wins over `status` and `model` |
| `model` | `string` | — | Dotmatrix model telemetry text |
| `icon` | `ReactNode` | — | Leading glyph (tonal badges only) |
| `children` | `ReactNode` | — | Badge content when neither `label` nor `model` is given |
| `tone` | `AgentBadgeTone` | `"neutral"` | Tonal wash for model/custom badges |
| `size` | `"sm" \| "md"` | `"md"` | Badge size |
| `className` | `string` | — | Merged after variant classes |

Slots: `agent-badge` (with `data-status`, `data-tone`), inner `agent-status-pill` in status mode.

## Accessibility

- Status is always text, never colour alone.
- Badges are passive; do not make them clickable — use `Button` for actions.

## Motion

- A status change re-enters the pill with a 300ms eased pop, and the text swaps with a short rise-and-fade instead of snapping.
- Tonal hues cross-fade over 150ms; everything collapses under `prefers-reduced-motion`.

## Do / don't

- Do keep labels to one short token (`ATLAS-2`, `REVIEWER`).
- Don't pass `status` together with `label` expecting a pill — `label` wins and renders a tonal badge.
