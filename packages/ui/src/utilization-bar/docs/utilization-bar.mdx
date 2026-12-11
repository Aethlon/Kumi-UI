# Utilization Bar

Utilization percentage bar with a shaded optimal band, showing headroom against a healthy operating range.

## When to use

- Use it to show one measured value against a limit, target, or budget at a glance.
- Do not use it for task progress over time (use Progress), or to edit the value (use a slider/input).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Utilization` | Row title |
| `value` | `number` | `—` | Utilization percentage, 0-100 |
| `optimalLow` | `number` | `50` | Start of the healthy band, in percent |
| `optimalHigh` | `number` | `85` | End of the healthy band, in percent |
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

## Do / Don't

- Do set a meaningful `aria-valuetext` via the derived value — consumers read the meter, not the pixels.
- Do keep threshold tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone; the footer text always restates it.
- Don't use more than one of these bars to represent the same underlying number.

## Motion

The fill grows from zero once on mount and tweens between values with --ease-smooth; the optimal-band status is always printed in words. The docs example cycles utilization every 2.6s, pauses on hover/focus, hands over on first press, and is static under reduced motion.
