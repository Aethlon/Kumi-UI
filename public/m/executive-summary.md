# Executive summary

A hero summary: one-sentence headline, supporting paragraph, key-number metric tiles with trend deltas, and highlight bullets.

## When to use

- Use it at the top of a board/executive report where numbers lead.
- Use `SummaryCard` for a TL;DR without headline metrics.
- Use `BriefCard` when the takeaway is a decision rather than results.

## Install

```tsx
import { ExecutiveSummary } from "@kumi/ui/executive-summary"
```

## Usage

```tsx
<ExecutiveSummary
  headline="Growth held while churn hit a yearly low."
  summary="Two enterprise deals slipped into Q4."
  metrics={[
    { id: "rev", label: "Revenue", value: "$4.2M", delta: "+8% QoQ", trend: "up" },
    { id: "churn", label: "Churn", value: "1.9%", delta: "-0.4pt", trend: "down" },
  ]}
  highlights={["Support backlog cleared."]}
  meta="Q3 · Updated Thu 17:00"
  onAction={openFullSummary}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | `"Executive summary"` | Eyebrow line beside the Key numbers badge |
| `headline` | `ReactNode` | - | Hero sentence (heading weight) |
| `summary` | `ReactNode` | - | Supporting paragraph |
| `metrics` | `ExecutiveMetric[]` | `[]` | `{ id, label, value, delta?, trend? }` tiles; 2-up on mobile, 4-up on large |
| `highlights` | `ReactNode[]` | `[]` | Bullet lines under the metrics |
| `meta` | `ReactNode` | - | Dotmatrix period/freshness line |
| `actionLabel` | `ReactNode` | `"Read the full summary"` | CTA label; hidden without `onAction` |
| `onAction` | `() => void` | - | Fired on CTA click; the card counts opens locally |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or embedded |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` | Panel padding |

Slots: `executive-summary`, `executive-summary-metric` (`data-trend`), `executive-summary-highlight`.

## Accessibility

- Trend meaning is spelled out for screen readers (`Trend up:` sr-only text) — never glyph/color alone.
- Values are dotmatrix tabular text; labels truncate safely at 390px.
- The open count is a `role="status"` readout.

## Motion & touch

- Metric tiles and highlight bullets stage in once with `s02-list-in` (≤300ms stagger); the CTA keeps the shared Button press/focus treatment with a 44px touch target (`min-h-11`), and the open count fades in with `s02-overlay-in`.
- Trend hues (`--rx-emerald` up, `--rx-rose` down) sit on the glyph beside the printed delta and an sr-only "Trend up/down/flat" word — never colour alone. Everything collapses to the end state under `prefers-reduced-motion`.
- The example autoplays a calm 2.6s cycle of headline/metric scenarios, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## Do / don't

- Do cap metrics at four — a fifth number dilutes the hero.
- Don't mark a bad-direction metric "up" because the number rose; trend describes goodness in context only via delta text.
