# Orchestrator Status

Compact status card for a single orchestrator: identity mark, status pill, active/completed/queued delegation counts and a completion meter.

## Motion

- Delegation counts and the percent readout roll on change; the status pill retones and the progress bar fills with an eased tween.
- Reduced motion shows the final values immediately.

## When to use

- Use it when a run view needs one orchestrator's health at a glance, without the full delegation list.
- Do not use it to list delegations — use `orchestrator-panel` for the per-task breakdown.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` / `role` | string | `"Orchestrator"` / `"Delegation coordinator"` | Identity shown beside the mark |
| `status` | `AgentPillStatus` | — | `running`, `waiting`, `done`, `failed`, `paused` or `idle` |
| `activeDelegations` / `completedDelegations` / `queuedDelegations` | number | — | Telemetry counts |
| `progress` | number (0–100) | derived | Overrides the meter value; otherwise completed ÷ total |
| `meta` | string | — | Dotmatrix footer line, e.g. a run id and timestamp |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

The card is a labelled section (`<name> status`); the pill carries text status, the meter announces completed/total delegations, and all counts are plain text. No interactive elements of its own, so keyboard support is inherited from surrounding controls. Motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep counts consistent (`completed + active + queued` = total) so the derived meter is honest.
- Don't pass `progress` unless you have a better source than the counts.
