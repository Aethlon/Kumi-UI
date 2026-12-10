# Subagent Card

A single spawned subagent at a glance: sigil, name, status pill, current task, clamped progress, parent name, run id and elapsed time, with open-run and stop actions.

## When to use

- Use it for one subagent in a detail pane or a focused spawn result.
- Do not use it for several agents at once (use `SubagentList`).

## Install

```tsx
import { SubagentCard } from "@kumi/ui/subagent-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name | string | — | Subagent display name (also seeds the sigil) |
| task / status | string / AgentPillStatus | idle | Current task and status pill |
| progress | number | — | 0–100, clamped; renders a progress bar |
| runId / elapsed / parentName | string | — | Dotmatrix meta and "spawned by" line |
| tone | AgentTone | auto | Sigil accent |
| onOpen / onStop | () => void | — | Footer and icon actions |

## Accessibility

- Actions are real buttons with visible focus rings; the stop button is labelled with the agent name.
- Progress exposes `aria-label` with the agent name via the Progress primitive.
- The status pill prints its state as text, never color alone.

## Motion

- Progress fills tween their width with `--ease-smooth`; the percentage reading rolls on change.
- The status pill replays a 200ms eased entrance whenever the status changes.
- Stop and Open run keep 44px touch targets on small screens with `active:` press feedback.
- Motion is eased tweens only (no springs) and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass `parentName` when the card sits inside a child run.
- Don't hide a failed run behind `paused` — use the `failed` status.
