# Planner Panel

Full plan view for a planner agent: numbered steps with owners, per-step state pills (`pending`, `running`, `blocked`, `done`, `failed`), telemetry and a completion meter.

## When to use

- Use it when a plan is the main object on screen and each step's owner and state matter.
- Do not use it for a sidebar summary — use `planner-card` for the compact progress card.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Plan"` | Panel heading and secondary line |
| `steps` | `PlannerPanelStep[]` | — | Steps (`id`, `title`, `status`, optional `owner`/`meta`) |
| `onAdvanceStep` | `(id: string) => void` | — | When provided, each step row gets an advance button |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

Steps render as an ordered list; state is always a text pill (never color alone), the running row is distinguished by surface tone plus pill text, and advance buttons are native buttons named `Advance step <title>` that grow to 44px on touch widths. The meter announces completed/total steps.

## Motion

- Rows cascade in once on mount (`s02-list-in`, ≤ 290ms).
- A step's pill and the telemetry counts re-enter with a short eased rise when their value changes; row surfaces tween tone with `--ease-snappy`.
- The meter fill transitions with the shared eased tween; all of it collapses under `prefers-reduced-motion`.

## Do / Don't

- Do mark only one step `running` at a time unless steps genuinely run in parallel.
- Don't rely on the index chip alone to convey state — always pair it with the pill when state matters.
