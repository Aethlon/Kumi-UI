# Sandbox status

Environment health card for one sandbox: CPU, memory and disk meters, an honest run state, and a restart action that reports its own progress.

## Installation

```bash
npx shadcn@latest add @kumi/sandbox-status
```

## Usage

```tsx
import { SandboxStatus } from "@kumi/ui/sandbox-status"

export function SandboxStatusDemo() {
  return (
    <SandboxStatus
      name="Relay sandbox · us-east"
      status="running"
      cpu={38}
      memory={61}
      disk={72}
      uptime="2h 14m"
      onRestart={() => console.log("restart requested")}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Sandbox display name; truncates instead of wrapping. |
| `status` | `"running" \| "paused" \| "error"` | `"running"` | Run state. While a restart is in flight the card reports `running`. |
| `cpu` / `memory` / `disk` | `number` | — | Percent used, clamped to 0–100 and printed beside each meter. |
| `uptime` | `string` | — | Dotmatrix uptime readout. |
| `onRestart` | `() => void` | — | Called once when Restart is pressed. The button disables itself for the ~900ms restart window. |
| `className` | `string` | — | Merged onto the root element. |

## Motion

- Meter percentages roll with a 240ms eased entrance whenever a reading changes.
- Meter fills tween their width (`--ease-smooth`) instead of jumping.
- The status pill and the restart label replay a short entrance on state change; the restart glyph spins only while restarting.
- Restart is a real pressed state: `active:scale-[0.98]` plus a 44px touch target on small screens.
- Meters stagger once on mount (`s02-list-in`, ≤ 290ms). Nothing loops.
- `prefers-reduced-motion: reduce` collapses every tween to its end state; readings still render.

## Accessibility

- Status is written out in text (Running, Paused, Error) beside the dot — never color alone.
- Restart is a native button, reachable with Tab, operable with Enter/Space, with a visible focus-visible ring.
- While restarting the button is disabled and the card exposes `data-restarting`; the label changes to “Restarting”.

## When to use

- When a sandbox's resource health and run state need to be visible at a glance.

## When not to use

- For a fleet overview, compose several cards in a list or use `swarm-status`.
