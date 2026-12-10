# Swarm Status

Aggregate counts for a swarm of agents: how many are running, waiting, done or failed, plus an overall completion meter.

## When to use

- Use it when you need a one-glance swarm health strip above a run view or inside a dashboard header.
- Do not use it for per-agent detail — use `swarm-panel` for the roster with tasks and roles.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Swarm status"` | Heading above the counts |
| `members` | `SwarmStatusMember[]` | — | Members to aggregate (`id`, `name`, `status`, optional `task`) |
| `meta` | string | — | Dotmatrix footer line, e.g. a run id and timestamp |
| `onAdvanceMember` | `(id: string) => void` | — | When provided, renders a chip button per member |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

The aggregate status is exposed as an `AgentStatusPill` with text (never color alone), counts are plain text, and the meter carries an `aria-label` with done/total counts. Advance chips are native buttons with visible focus rings. Motion is color/opacity only and collapses under `prefers-reduced-motion`.

## Motion

- Count chips stagger once on mount and each reading rolls on change; the meter fill tweens with `--ease-smooth` and takes its tone from the aggregate status (brand running, amber waiting, emerald done, rose failed) while the pill prints the same meaning.
- Advance chips keep a 44px touch target on small screens with `active:scale-95` press feedback.
- `prefers-reduced-motion` collapses every tween to its end state.

## Do / Don't

- Do pass real member statuses; the aggregate pill derives failed → waiting → running → done.
- Don't use it as a control surface for editing tasks — it only reports and optionally advances status.
