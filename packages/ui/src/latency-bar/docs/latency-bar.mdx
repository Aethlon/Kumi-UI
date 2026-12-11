# Latency Bar

Latency bar against a p95 budget, where lower is better, flagging over-budget readings in rose.

## When to use

- Use it to show one measured value against a limit, target, or budget at a glance.
- Do not use it for task progress over time (use Progress), or to edit the value (use a slider/input).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `p95 latency` | Row title |
| `valueMs` | `number` | `—` | Measured latency in milliseconds |
| `budgetMs` | `number` | `—` | Latency budget in milliseconds; the tick sits here |
| className | string | — | Merged after the component classes |
| variant | "default" \| "plain" | "default" | Card chrome, or plain (no border/background) for embedding in rows |
| size | "sm" \| "default" \| "lg" | "default" | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the bar can sit inside another surface.
- `size` adjusts density only; the meter semantics are identical at every size.

## Accessibility

- The bar exposes `role="meter"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-label`, and a human-readable `aria-valuetext` (rolled-up counts are included in listening/target contexts).
- Threshold ticks and fills are decorative (`aria-hidden`); their meaning is carried by the footer text.
- Width transitions use an eased tween and collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`).
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal`.

## Motion

- The fill tweens its width whenever `valueMs` changes (the shared Progress width transition); crossing the budget also tweens the fill tone brand → amber → rose and sets `data-over`.
- The measured value and the footer status ("OVER BY … MS" / "… MS HEADROOM") restage with `s02-pop-in` when they change, so the eye can follow which figure moved; reduced motion makes both instant.
- Tone is never the only signal: the footer prints the over/headroom words and `aria-valuetext` says "over budget" / "within budget".
- The example cycles latency stages every 2.6s — including one over-budget stage — pauses on hover/focus, and hands over permanently on first interaction.

## Do / Don't

- Do set a meaningful `aria-valuetext` via the derived value — consumers read the meter, not the pixels.
- Do keep threshold tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone; the footer text always restates it.
- Don't use more than one of these bars to represent the same underlying number.
