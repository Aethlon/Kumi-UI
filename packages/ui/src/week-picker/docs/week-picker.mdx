# Week picker

Pick an ISO week and year from a matte grid with prev/next stepping.

## When to use

- Use it when a form needs this exact interaction on a matte obsidian surface.
- Do not use it for unrelated controls; compose `Input`, `Slider`, and `Button` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value / defaultValue | WeekValue | current week | `{ year, week }` selection |
| onValueChange | (value: WeekValue) => void | — | Fired when a week is picked |
| minYear / maxYear | number | ±5 years | Bounds for the year select |
| disabled | boolean | false | Disables every control |
| variant / size | "default" | "quiet" / "sm" | "md" | "default" / "md" | Panel surface and density |
| className | string | — | Merged after the component classes |

## Accessibility

Options are real buttons/selects with a labelled group (`radiogroup` where applicable), roving tabindex with Arrow/Home/End keys on grids, slider arrow keys on thumbs, and the standard focus-visible ring. State is never color alone — selected options carry `aria-checked` and a dotmatrix readout announces the value. Transitions collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep a visible `label` (or `aria-label`) and the built-in focus rings.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
- Don't add manual replay chrome; motion is calm eased tweens only.

## Micro-interactions

- Week cells and the prev/next steppers are 44px touch targets with `active:scale-[0.98]` press feedback (150ms `--ease-snappy`); the selected cell fills with `--brand` and carries `aria-checked`, never colour alone.
- The dotmatrix readout pops on every selection change (`s02-pop-in`), and changing year re-reveals the grid with the same pop keyed by year, so the eye can follow which value moved.
- The example is a living demo: a deterministic ~2.6s loop stepping the selection through the year (including across the year boundary) that pauses on hover/focus, hands over permanently on your first pick, and stays static under reduced motion.
