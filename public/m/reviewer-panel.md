# Reviewer Panel

Review verdicts for a reviewer agent: each change with its author, a text verdict pill (`Pending`, `Commented`, `Changes requested`, `Approved`) and reviewed/approved counts.

## When to use

- Use it when a review queue needs verdict-at-a-glance rows without opening each change.
- Do not use it for line-level review comments — that belongs in a diff/review surface.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Reviews"` | Panel heading and secondary line |
| `reviews` | `ReviewerReview[]` | — | Reviews (`id`, `title`, `author`, `verdict`, optional `summary`) |
| `onAdvanceReview` | `(id: string) => void` | — | When provided, each review row gets an advance button |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

Verdicts are always text pills (never color alone), the author mark is decorative beside a text name, advance buttons are native buttons named `Advance review <title>`, and the meter announces reviewed/total counts. Eased transitions collapse under `prefers-reduced-motion`.

## Motion

- Review rows cascade in on mount (30ms stagger, capped at 300ms) and the telemetry counters pop when a verdict changes.
- Verdict pills tween their tone at 200ms; the progress fill eases to its new width instead of snapping.
- Advance buttons keep a 44px touch target on phones and a visible press state.

## Do / Don't

- Do keep `summary` to a one-line review note; the verdict pill carries the decision.
- Don't treat `comment` as a final verdict in your counts — it is reviewed, but neither approved nor blocking.
