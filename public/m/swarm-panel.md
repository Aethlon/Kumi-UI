# Swarm Panel

Full roster panel for a swarm of agents: member marks, roles, current tasks, telemetry counts and an aggregate completion meter.

## When to use

- Use it when operators need to see every swarm member, what each one is doing, and who needs attention.
- Do not use it for a compact header summary — use `swarm-status` for aggregate counts only.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Swarm"` | Panel heading and secondary line |
| `members` | `SwarmPanelMember[]` | — | Members (`id`, `name`, `role`, `status`, optional `task`/`meta`) |
| `onAdvanceMember` | `(id: string) => void` | — | When provided, each row gets an advance button |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

Each member row is a list item with a text status pill (never color alone) and an optional native advance button with an accessible name (`Advance <name>`). The panel exposes an `aria-label` from `title`, and the progress meter announces done/total counts. Eased color transitions collapse under `prefers-reduced-motion`.

## Do / Don't

- Do keep `task` short — it truncates after the role on narrow (390px) screens.
- Don't encode meaning in the `AgentMark` color; status is always carried by the pill text.
