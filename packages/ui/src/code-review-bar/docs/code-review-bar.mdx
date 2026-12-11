# Code Review Bar

Approve / request-changes / comment actions with local verdict state. Pressing Approve or Request changes sets the verdict pill and fires the matching callback; Comment fires its callback without changing the verdict.

## When to use

- Use it at the bottom of a review surface where the current reviewer submits a verdict.
- Do not use it to display a submitted verdict (use Review Card) or to roll up reviewers (use Approve Bar).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Review changes"` | Bar title |
| `disabled` | `boolean` | — | Disables all three actions |
| `onApprove` | `() => void` | — | Called when Approve is pressed |
| `onRequestChanges` | `() => void` | — | Called when Request changes is pressed |
| `onComment` | `() => void` | — | Called when Comment is pressed |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the bar can sit inside another surface.
- `size` adjusts density only; action semantics are identical at every size.

## Accessibility

- Verdict buttons expose `aria-pressed`; the current verdict is also stated by the pill text and the `role="status"` line below the actions.
- Buttons keep the shared Button focus ring (`focus-visible:ring-ring/50`) and eased snappy transitions.
- Disabled state disables all actions and explains itself in the status line.

## Do / Don't

- Do wire callbacks to the review submission endpoint; local state updates first so the UI feels instant.
- Don't present this bar to the PR author — it is a reviewer control, not a summary.

## Motion & interaction

Verdict pill and status line crossfade on change (keyed s02-pop-in / s02-overlay-in); actions are at least 44px tall with aria-pressed state. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
