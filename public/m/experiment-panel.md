# Experiment Panel

An allocation panel for one experiment: a segmented traffic bar, per-variant rows with dotmatrix metrics, and ±steppers that update every weight live. The footer warns in amber whenever the total drifts away from 100%.

## When to use

- Use it to edit traffic splits before launch or mid-experiment.
- Do not use it to judge results — use `AbTestCard` for conversion comparison and significance.

## Install

```tsx
import { ExperimentPanel } from "@kumi/ui/experiment-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title / description | string | Checkout headline test… | Header copy |
| variants | ExperimentPanelVariant[] | A 50 / B 30 / C 20 | `{ id, name, weight, metric?, metricValue?, tone? }` |
| step | number | 5 | Stepper increment |
| disabled | boolean | false | Disables every stepper |
| onWeightsChange | (variants) => void | — | Fires with the full updated allocation |

## Accessibility

- The panel is a labelled `figure` summarising the whole allocation in text.
- Steppers are labelled buttons (`Increase Variant B allocation by 5`); each `%` readout is `aria-live="polite"`.
- Balanced/unbalanced state is words (`ALLOCATION BALANCED`) plus colour, never colour alone. Bar motion collapses under `prefers-reduced-motion`.

## Motion

- Allocation bar segments tween their widths (staggered on mount) and the weight/total readouts pop when they change, so a step is never silent. The example cycles balanced allocations every 2.6s, pauses on hover/focus, and hands over on the first stepper press.


## Do / Don't

- Do resolve the amber `TOTAL MUST BE 100%` warning before saving the split.
- Don't rely on the segmented bar alone at 390px — the rows carry the same numbers as text.
