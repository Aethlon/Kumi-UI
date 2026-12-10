# Planner Card

Compact plan card: aggregate pill, completion meter with done/total count, step-status dots and a "next step" line.

## When to use

- Use it in sidebars, run headers and agent lists where a plan's progress matters but its steps do not need room.
- Do not use it when owners and per-step detail must be visible — use `planner-panel` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Plan"` | Card heading |
| `steps` | `PlannerCardStep[]` | — | Steps (`id`, `title`, `status`) |
| `onAdvanceStep` | `() => void` | — | When provided, renders an "Advance next step" footer button |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

The status dots are decorative (`aria-hidden`) with a visually hidden text summary of every step and state; the meter announces done/total steps, and the next-step line is plain dotmatrix text. The advance control is a native button. Motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep step lists short (the dots wrap on narrow screens).
- Don't convey step state by dot color alone anywhere else — the hidden summary exists precisely so this card doesn't have to.
