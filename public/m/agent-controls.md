# Agent Controls

Run control bar with a status pill and pause, resume, restart and stop actions for one agent run.

## When to use

- Use it above a run view or docked under an agent card.
- Do not use it to start work from scratch; pair it with a primary action elsewhere.

## Install

```tsx
import { AgentControls } from "@kumi/ui/agent-controls"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| agentName | string | Agent run | Name beside the status pill |
| status / defaultStatus | AgentControlsStatus | running | Controlled or initial status |
| stepLabel / elapsed | string | — | Dotmatrix meta readouts |
| onStatusChange / onPause / onResume / onStop / onRestart | (status) => void | — | Fire on every transition |
| variant | default \| panel \| quiet | default | Container treatment |
| size | sm \| md \| lg | md | Button sizing |

## Accessibility

- Buttons carry visible labels plus `aria-label` names scoped to the agent.
- Focus rings follow the shared Button contract; motion is an eased color tween only and collapses under `prefers-reduced-motion`.
- The bar wraps at 390px so no control is clipped.

## Do / Don't

- Do bind `status` when an external runner owns the run.
- Don't enable Stop for runs that cannot be cancelled.
