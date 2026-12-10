# Evidence Card

One piece of evidence: what it says, where it came from, how much to trust it, and whether a person has verified it.

## Installation

```bash
npx shadcn@latest add @kumi/evidence-card
```

## Usage

```tsx
import { EvidenceCard } from "@kumi/ui/evidence-card"

<EvidenceCard
  title="Retention schedule v9 §4.2"
  source={{ label: "Records policy", host: "policy.example.com", url: "https://example.com/policy" }}
  excerpt="Customer records are retained for seven years…"
  confidence={87}
  kind="document"
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | required | Short evidence headline |
| `source` | `{ label, host?, url? }` | required | Origin; `url` enables the “Open source” link |
| `excerpt` | string | — | Supporting text; long excerpts clamp with a show-more toggle |
| `confidence` | number (0–100) | required | Metered and labelled High / Medium / Low; values are clamped |
| `kind` | `"document" \| "web" \| "dataset" \| "observation" \| "quote"` | `"document"` | Icon and tint |
| `defaultVerified` / `onVerifiedChange` | boolean / callback | `false` | Uncontrolled verified toggle |

## Accessibility

- Confidence is a labelled progressbar plus a numeric percentage — never colour alone.
- The verified control is a toggle button; long-excerpt control uses `aria-expanded`.
- Icons are decorative; focus rings follow the library standard.

## When to use

- Grounding claims, verdicts and recommendations in inspectable sources (`EvidenceList` composes many).

## When not to use

- Plain links without a trust judgement — use `SourceCard`.
