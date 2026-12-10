# Sandbox Panel

The execution sandbox for a run: CPU, memory, disk and timeout limits as a telemetry strip, the network profile (isolated / restricted / open) with an optional switcher, and the granted tool list.

## When to use

- Use it in run detail sidebars and spawn previews to show what a subagent may touch.
- Do not use it to edit quotas over time — render the current limits read-only here.

## Install

```tsx
import { SandboxPanel } from "@kumi/ui/sandbox-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name / environment | string | "Sandbox" / "ephemeral" | Header title and environment line |
| status | AgentPillStatus | running | Lifecycle pill |
| cpuLimit / memoryLimit / diskLimit | string | "2 CPU" / "4 GiB" / "10 GiB" | Telemetry cells |
| timeoutMinutes | number | 30 | Rendered as "\<n> min" |
| network | "isolated" \| "restricted" \| "open" | isolated | Network profile badge (emerald / amber / rose) |
| allowedTools | string[] | [] | Dotmatrix tool badges; empty shows a note |
| onNetworkChange | (network) => void | — | When set, profile buttons render |

## Accessibility

- Profile switcher is a `role="group"` of toggle buttons with `aria-pressed` and visible focus rings.
- Network meaning is carried by text label, not colour alone.

## Motion

- Network changes tween the badge tone (emerald isolated, amber restricted, rose open) and pop the label; profile chips give press feedback.
- Limits and tool badges stagger in once (`s02-list-in`), and the status pill pops on lifecycle change.
- Chips grow to 44px on touch and keep focus rings; reduced motion collapses the tweens.

## Do / Don't

- Do show the network profile wherever a spawn can reach the network.
- Don't soften an "open" profile badge — the rose tone is deliberate.
