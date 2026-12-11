# Recommendation list

A ranked list of AI recommendations with impact badges, confidence progress, selection checkboxes, and per-row Apply actions.

## When to use

- Use it when a system proposes several ranked actions and the user picks which to apply.
- Use `SuggestionCard` for a single suggestion with apply/dismiss.
- Do not use it for task assignment — use `ActionItemCard` or `NextSteps`.

## Install

```tsx
import { RecommendationList } from "@kumi/ui/recommendation-list"
```

## Usage

```tsx
<RecommendationList
  title="Recommended next moves"
  items={[
    {
      id: "cache",
      title: "Cache the usage query for 60s",
      rationale: "The dashboard re-runs this on every interaction.",
      impact: "high",
      confidence: 92,
      effort: "2h",
      category: "Performance",
    },
  ]}
  onApply={(item) => applyRecommendation(item.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `RecommendationItem[]` | - | Ranked rows: `{ id, title, rationale?, impact?, confidence?, effort?, category? }` |
| `title` | `ReactNode` | `"Recommendations"` | Panel heading |
| `subtitle` | `ReactNode` | - | Secondary line under the heading |
| `emptyLabel` | `ReactNode` | `"No recommendations yet."` | Empty-state copy |
| `applyLabel` | `ReactNode` | `"Apply"` | Per-row apply button label |
| `selectedIds` / `defaultSelectedIds` | `string[]` | - | Controlled / initial checkbox selection |
| `onSelectionChange` | `(ids: string[]) => void` | - | Fired on every checkbox toggle |
| `onApply` | `(item) => void` | - | Fired when Apply is clicked; the row then reads Applied |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or embedded |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` | Panel padding |

Slots: `recommendation-list`, `recommendation-list-item`. Rows carry `data-impact`, `data-selected`, and `data-applied`.

## Accessibility

- Checkboxes are labelled with the recommendation title; the selected/applied counts are announced via `aria-live`.
- Confidence bars expose `aria-label` with the title and render their value as dotmatrix text.
- Wraps cleanly at 390px; buttons keep a 44px touch target on small screens.

## Do / don't

- Do rank by impact and say why (`rationale`) — an unexplained ranking reads as arbitrary.
- Don't pre-check rows the user has not reviewed.
