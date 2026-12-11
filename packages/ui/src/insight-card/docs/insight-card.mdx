# Insight Card

A single insight (**card**): one headline, one explanation, a confidence meter, dotmatrix provenance, and an optional acknowledge action. For a collection, use [`insight-panel`](#/docs/insight-panel) (filterable, scrollable container) or [`insight-list`](#/docs/insight-list) (dense selectable rows).

## Installation

```bash
npx shadcn@latest add @kumi/insight-card
```

## Usage

```tsx
import { InsightCard } from "@kumi/ui/insight-card"

export function Example() {
  return (
    <InsightCard
      title="Checkout retries rose after the deploy"
      description="Retry volume climbed 18% in the hour after release 4.2.1."
      confidence={87}
      time="08:42"
      source="RUN #A013F"
      onAcknowledge={() => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Insight headline (required). |
| `description` | ReactNode | — | Supporting explanation under the title. |
| `confidence` | number | — | Model confidence 0–100, clamped; renders a `Progress` meter. |
| `confidenceLevel` | `"low" \| "medium" \| "high"` | derived | Band shown in the badge; derived from `confidence` when omitted. |
| `time` / `source` | string | — | Dotmatrix meta line. |
| `acknowledged` / `onAcknowledge` | boolean / () => void | false | Toggle button with `aria-pressed`; state is consumer-owned. |
| `variant` | `"default" \| "accent" \| "quiet"` | `"default"` | Surface treatment. |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` | Padding/gap scale. |
| `className` | string | — | Merged onto the root `<article>`. |

## Variants

- `variant`: `default` matte card, `accent` brand hairline, `quiet` borderless-toned well.
- `density`: `comfortable` (default) or `compact` for dense grids.

## Accessibility

- Confidence is text (`HIGH 87%`) plus a labelled progress meter — never colour alone.
- Acknowledge is a real button with a visible focus ring and `aria-pressed`.
- Meta (`time`, `source`, confidence) uses the dotmatrix face with tabular figures.

## Motion

- Meter fill, badge tone and the acknowledge check tween on `--ease-snappy`, collapsing under `prefers-reduced-motion` (see Motion & touch).

## Motion & touch

- The confidence meter tweens via the shared `Progress`; the acknowledge toggle keeps a 44px target (`min-h-11`) with the shared Button press/focus treatment, and its check pops once with `s02-check-pop`.
- Confidence band colour lives only on the printed badge word (`--rx-emerald` high, `--rx-sky` medium, `--rx-amber` low) beside the percentage — never colour alone.
- The example autoplays a calm 2.6s cycle low → medium → high confidence, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- One insight needs prominence: a dashboard hero slot, a report highlight, a detail pane.

## When not to use

- Many insights at once — use `insight-panel` to filter them or `insight-list` for dense rows.
- Do not put a second card inside this card; flatten with list rows instead.
