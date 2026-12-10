# Evidence panel

Weighed evidence cards grouped by stance. Filter chips narrow to supports / contradicts / context; each card reuses `ConfidenceIndicator` so confidence is always a meter plus a printed percent, and selecting a card expands its detail.

## Installation

```bash
npx shadcn@latest add @kumi/evidence-panel
```

## Usage

```tsx
import { EvidencePanel } from "@kumi/ui/evidence-panel"

<EvidencePanel
  items={[
    {
      id: "e1",
      title: "Token docs state the rule explicitly.",
      confidence: 94,
      stance: "supports",
      source: "docs · token-architecture",
    },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EvidencePanelItem[]` | — | title, detail, confidence (0–100), stance, source |
| `title` | `string` | `"Evidence"` | Header label |
| `defaultStanceFilter` | `EvidencePanelStanceFilter` | `"all"` | Initial stance filter |
| `selectedId` / `defaultSelectedId` | `string` | — | Controlled or initial expanded card |
| `onSelect` | `(item) => void` | — | Fires when a card is toggled |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- Stance filters are pressed-state buttons with counts; cards are buttons with `aria-expanded`.
- Confidence exposes `role="meter"` and a printed percent; stance is text, not colour alone.

## Motion

- Hover, ring, and meter transitions use eased tweens; reduced-motion is honoured globally.

## When to use

- Presenting for-and-against evidence with calibrated confidence.

## When not to use

- Raw citation lists — use `citation-panel`.
