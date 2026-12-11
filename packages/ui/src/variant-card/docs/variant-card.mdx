# Variant Card

One experiment variant: slot tile, dotmatrix weight badge, traffic-weight progress bar, ±5 steppers, an optional metric readout, and an optional select toggle.

## When to use

- Use it as one cell of an experiment allocation grid.
- Do not use it for the whole experiment — use `ExperimentPanel` for allocation across variants.

## Install

```tsx
import { VariantCard } from "@kumi/ui/variant-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name / slot / description | string | — / first letter | Header copy and leading tile glyph |
| weight / defaultWeight | number | 50 | Controlled or uncontrolled traffic weight (0–100) |
| metric / metricValue | string | — | Dotmatrix readout, e.g. `Conversion / 4.8%` |
| tone | brand \| sky \| emerald \| amber \| violet \| muted | brand | Bar and tile accent (semantic `--rx-*`) |
| selected / onSelect | boolean / fn | false | Renders a Select toggle when `onSelect` is given |
| onWeightChange | (weight) => void | — | Fires after each stepper click |

## Accessibility

- Steppers are real buttons labelled `Increase {name} weight by 5` / `Decrease …`; the bar is a labelled progressbar with `aria-valuetext`.
- The `N%` readout is `aria-live="polite"`; selection uses `aria-pressed` plus the word "Selected", never colour alone.
- Steppers disable at 0% / 100%; motion is an eased width tween that collapses under `prefers-reduced-motion`.

## Motion

- The weight bar tweens width/background over 300ms `--ease-smooth`; the `%` and `% WEIGHT` readouts re-key with a check pop on each step; steppers and the select toggle press to `scale(0.98)` (steppers `0.92`) with 44px touch targets.
- Everything collapses to its end state under `prefers-reduced-motion`.

## Do / Don't

- Do keep sibling weights summing to 100% — `ExperimentPanel` warns when they do not.
- Don't use `tone` decoratively on every card; reserve saturated hues for the variant being compared.
