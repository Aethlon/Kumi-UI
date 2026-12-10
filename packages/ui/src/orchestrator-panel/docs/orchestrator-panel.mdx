# Orchestrator Panel

Delegation summary for an orchestrator agent: each delegated task with its assignee, dispatch telemetry, status and a "next up" line.

## Motion

- Delegation rows stagger in; telemetry counts roll and status pills retone over 200ms when a delegation advances.
- The progress bar fills with a smooth tween instead of snapping.
- Reduced motion renders final counts and the settled bar.

## When to use

- Use it to show what an orchestrator has handed out, to whom, and what is blocked or queued.
- Do not use it for a single orchestrator's own status — use `orchestrator-status` for that.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Orchestrator"` | Panel heading and secondary line |
| `delegations` | `OrchestratorDelegation[]` | — | Delegations (`id`, `title`, `assignee`, `status`, optional `dispatchedAt`) |
| `onAdvanceDelegation` | `(id: string) => void` | — | When provided, each row gets an advance button |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

Assignee identity is text plus a decorative `AgentMark` (`aria-hidden`); status is always a text pill, and advance buttons are native buttons named `Advance delegation <title>`. The meter announces done/total delegations. Transitions are eased color changes that collapse under `prefers-reduced-motion`.

## Do / Don't

- Do pass stable `id`s so advancing a row updates the right delegation.
- Don't duplicate the "next up" footer in your own chrome — it derives from the first waiting/idle delegation.
