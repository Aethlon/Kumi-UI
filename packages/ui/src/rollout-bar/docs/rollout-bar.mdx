# Rollout Bar

A percentage rollout control: labelled progress bar, −/+ steppers, 0/25/50/100 preset chips, and a status word (`PAUSED` / `ROLLING OUT` / `FULLY ROLLED OUT`) that tracks the value.

## When to use

- Use it to ramp a flag or release gradually per environment.
- Do not use it for deploy completion — use `DeployProgress` for step-by-step progress.

## Install

```tsx
import { RolloutBar } from "@kumi/ui/rollout-bar"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label / environment | string | Checkout v2 rollout / production | Header copy and badge |
| value / defaultValue | number | 25 | Controlled or uncontrolled percentage |
| step / min / max | number | 5 / 0 / 100 | Stepper increment and bounds (clamped) |
| disabled | boolean | false | Disables steppers and presets |
| onValueChange | (value) => void | — | Fires after every change |

## Accessibility

- The bar is a labelled progressbar with `aria-valuetext` (`30% rolled out, rolling out`).
- Steppers and presets are real buttons with pressed state on the active preset; the big `%` and status are `aria-live="polite"`.
- Width motion is an eased tween collapsed under `prefers-reduced-motion`; controls wrap at 390px.

## Do / Don't

- Do ramp in named steps (5% → 25% → 100%) so the status word tells the story.
- Don't hide the percentage — operators decide from the number, not the bar length.
