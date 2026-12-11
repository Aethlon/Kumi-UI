# Forecast Card

A single **forecast**: most-likely predicted value, a likely-range band with the prediction marker positioned inside it, a horizon chip, and a confidence meter. Uncertainty is drawn, not hidden — the band between `low` and `high` is the point of the component.

## Installation

```bash
npx shadcn@latest add @kumi/forecast-card
```

## Usage

```tsx
import { ForecastCard } from "@kumi/ui/forecast-card"

export function Example() {
  return (
    <ForecastCard
      title="Active trials forecast"
      predictedValue={1240}
      low={980}
      high={1510}
      unit="accounts"
      horizon="NEXT 7D"
      confidence={78}
      time="08:42"
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Forecast headline (required). |
| `predictedValue` | number | — | Most-likely value; marker position on the band. |
| `low` / `high` | number | — | Likely-range bounds. Out-of-band predictions are clamped into the drawn band. |
| `unit` | string | — | Unit suffix for values and the range sentence. |
| `horizon` | string | — | Chip text, e.g. `"NEXT 7D"`. |
| `confidence` | number | — | 0–100; renders a labelled `Progress` meter. |
| `formatValue` | (number) => string | compact `Intl` | Display formatter for all numbers. |
| `time` | string | — | Dotmatrix timestamp appended to the range sentence. |
| `variant` / `density` | see variants | `default` / `comfortable` | Surface and spacing. |

## Accessibility

- The band is `role="img"` with a full sentence label ("Likely range 980 to 1,510 accounts, predicted 1,240 accounts").
- Low / predicted / high are also visible dotmatrix text; confidence is a labelled progress meter plus `%` text.

## Motion

- The band and marker tween `left`/`width` 500ms `--ease-smooth` when values change, reduced-motion safe (see Motion & touch).

## Motion & touch

- The likely-range band and prediction marker tween `left`/`width` 500ms `--ease-smooth` when values change (the confidence meter tweens via the shared `Progress`), collapsing to the end state under `prefers-reduced-motion`; data is never gated behind the animation.
- `--brand` lives only on the band/marker/trend glyph beside the printed low/predicted/high numbers and the range sentence. The card fits 390px with no horizontal overflow.
- The example autoplays a calm 2.6s cycle through base/upside/downside scenarios, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- Capacity, demand, token-usage, and growth forecasts where the range matters as much as the point estimate.

## When not to use

- Historical series — use `trend-card` / `trend-panel` with a sparkline.
- A fan chart over many periods — this card shows one horizon; compose several cards for several horizons.
