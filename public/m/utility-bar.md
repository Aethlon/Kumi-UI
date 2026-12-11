# Utility bar

A thin meta strip that sits above the primary header, carrying environment, region, uptime and quick utility links — all in dotmatrix telemetry type.

## When to use

- Use it above `top-bar` / `app-header` when operators need ambient status (env, region, health) at a glance.
- Do not use it for primary navigation — use `top-bar` or `app-header` links instead.

## Install

```tsx
import { UtilityBar, UtilityBarItem } from "@kumi/ui/utility-bar"
```

## Usage

```tsx
<UtilityBar
  start={
    <>
      <UtilityBarItem tone="foreground">ENV / PRODUCTION</UtilityBarItem>
      <UtilityBarItem>REGION / EU-CENTRAL</UtilityBarItem>
    </>
  }
  end={<a href="/status">Status</a>}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "quiet"` | `"default"` | Muted well with hairline, or transparent |
| `size` | `"sm" \| "md"` | `"md"` | Horizontal padding and strip height |
| `start` / `end` | ReactNode | — | Leading meta slot (scrolls internally) / trailing actions; `start` overrides `children` |
| `tone` (item) | `"default" \| "brand" \| "foreground" \| "warning"` | `"default"` | Item ink; `brand` marks healthy/live signals, `warning` (rx-amber) marks degraded ones — always paired with a printed word |

## Accessibility

- Renders a labelled `region`; the leading meta slot scrolls inside the bar (`overflow-x-auto`) so it never overflows the page at 390px.
- Interactive trailing controls keep native focus order with visible `focus-visible` rings.
- Tone is never the only signal — pair brand ink with text (`UPTIME / 99.98%`).
- The example cycles region/uptime every 2.6s, pausing on hover/focus and handing over on first interaction; static under reduced motion. Example controls are 44px targets on touch (`sm:min-h-8` on desktop).

## Do / Don't

- Do keep meta factual and short: `KEY / VALUE` pairs, dotmatrix type.
- Don't bury actions with consequences here — destructive controls belong in `admin-bar` or page content.
