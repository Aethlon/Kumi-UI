# Agent Menu

Per-agent dropdown for pause/resume, restart, inspect, duplicate, export and a destructive stop.

## When to use

- Use it on roster rows, fleet rows and profile headers for secondary run actions.
- Do not use it as the only home for the primary action of a screen.

## Install

```tsx
import { AgentMenu } from "@kumi/ui/agent-menu"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| agentName | string | — | Header label and trigger text |
| status | AgentPillStatus | — |flips default Pause/Resume item |
| items | AgentMenuItem[] | run set | Custom entries; stop separator is only added for defaults |
| iconOnly | boolean | false | Dots trigger for dense rows |
| align | start \| center \| end | end | Menu alignment |
| onSelect | (id, item) => void | — | Fires on item choice |

## Motion

- The menu panel uses the overlay contract's menu tier: `s02-menu-in` on open, a faster `s02-menu-out` on close (the exit finishes before unmount), and `s02-list-in` stagger for the items.
- The trigger chevron rotates 180° with a 200ms `--ease-snappy` tween driven by Base UI's `data-popup-open`; `motion-reduce:transition-none` keeps it static when motion is reduced.
- Items keep `data-highlighted` (never `data-active`) highlights and grow to a 44px touch target under coarse pointers.

## Accessibility

- Trigger exposes `aria-haspopup`/`aria-expanded` via Base UI; items highlight with `data-highlighted` plus `:hover` (never `data-active`) using the snappy ease.
- Keyboard: `Enter`/`Space` opens, arrows move, `Escape` closes and returns focus; motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass `status="paused"` so the first item reads Resume.
- Don't hide Stop inside custom `items` without the destructive variant.
