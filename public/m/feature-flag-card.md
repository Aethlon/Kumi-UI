# Feature Flag Card

A feature flag with a master switch plus per-environment rows. Each environment shows a badge, its rollout percentage, and its own small switch. Turning the master on re-enables every environment.

## When to use

- Use it for one flag across production / staging / development.
- Do not use it for a single switch — use `FlagToggle` for one row.

## Install

```tsx
import { FeatureFlagCard } from "@kumi/ui/feature-flag-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name / flagKey / description | string | New checkout flow… | Header copy and dotmatrix key |
| environments | FeatureFlagEnvironment[] | production/staging/development | `{ env, enabled, rollout? }` rows |
| enabled / defaultEnabled | boolean | true | Controlled or uncontrolled master state |
| onEnabledChange | (enabled) => void | — | Fires on master toggle |
| onEnvironmentChange | (env, enabled) => void | — | Fires on any environment toggle |

## Accessibility

- Master and environment switches are labelled (`Name`, `production for Name`) and keep the visible focus ring.
- The footer readout (`ACTIVE / 2/3 ENVS ON`) is `aria-live="polite"`; state is text, not colour alone.
- Environment switches disable while the master is off; badges and percentages truncate safely at 390px.

## Motion

- Flag, env dots and rollout readouts tween their colour and pop when they flip; env rows tint on hover/focus-within. The example cycles environment states every 2.6s, pauses on hover/focus, and hands over on the first switch.


## Do / Don't

- Do keep `flagKey` stable — it is the identity users learn to scan for.
- Don't imply environments are on while the master is off; the card disables their switches.
