# Run Progress

Overall percentage, current phase, step counter and ETA for one run, built on the shared `Progress` primitive.

## When to use

- Use it in a run header or sidebar slot where progress must read at a glance.
- Do not use it for indeterminate loading with no measurable completion — pair it with a spinner instead.

## Install

```tsx
import { RunProgress } from "@kumi/ui/run-progress"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value | number | 0 | Percent complete, clamped to 0–100 |
| phase | string | Working | Current phase label |
| stepsDone / stepsTotal | number | — | Renders `STEP n / total` in dotmatrix |
| etaLabel | string | — | Optional ETA such as `~2 MIN LEFT` |
| phases | RunProgressPhase[] | [] | Optional ordered phase rows (`done` \| `active` \| `pending`) |

## Accessibility

- The progressbar carries `value` (0–100) via the underlying primitive and an `aria-label` that includes phase and percent.
- Percent and step counts are text, not colour alone.

## Motion

- The percent readout eases to its new value (cubic tween), and the fill transitions `width` with `--ease-smooth` over `--duration-layout`.
- Phase rows stagger in once; a done check pops in emerald, the active dot is a calm sky breathe, and the row surface tweens on state change.
- Reduced motion renders the final state instantly (the tween checks `prefers-reduced-motion`).

## Do / Don't

- Do pass real step counts — a percent with no denominator invites distrust.
- Don't animate `value` yourself; the indicator already tweens with an eased curve and honours reduced motion.
