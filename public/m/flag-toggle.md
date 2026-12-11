# Flag Toggle

A single feature-flag switch row with a dotmatrix flag key, optional environment badge and an ON/OFF readout.

## When to use

- Use it for one flag in a settings list, admin page or rollout panel.
- Do not use it for a whole flags dashboard — use `FeatureFlagCard` for per-environment state.

## Install

```tsx
import { FlagToggle } from "@kumi/ui/flag-toggle"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | — | Visible label; also the switch's `aria-label` |
| flagKey | string | — | Dotmatrix key, e.g. `flags/checkout.v2` |
| description | string | — | Supporting copy under the label |
| environment | string | — | Environment badge, e.g. `production` |
| checked / defaultChecked | boolean | false | Controlled or uncontrolled on/off state |
| disabled | boolean | false | Disables the switch |
| onCheckedChange | (checked) => void | — | Fires on every toggle |

## Accessibility

- The control is the shared `Switch` primitive: Tab to it, Space/Enter toggles, visible `focus-visible:ring-3 focus-visible:ring-ring/50` ring.
- State is never colour alone: the dotmatrix `ON`/`OFF` text sits beside the switch and updates politely (`aria-live`).
- Matte hairline row (`border-border/35`) stays usable at 390px; truncate long labels/keys rather than overflowing.

## Motion

- The flag glyph, status dot and printed ON/OFF word tween together on every flip, and the row tints on hover/focus-within. The example toggles the flag every 2.6s, pauses on hover/focus, and hands over on the first press.


## Do / Don't

- Do set `label` to the human flag name and `flagKey` to the stable machine key.
- Don't rely on the emerald dot alone to communicate state.
