# Extraction review

Document extraction table with provenance spans and mismatch flags. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/extraction-review
```

## Usage

```tsx
import { ExtractionReview } from "@/components/ui/extraction-review"

export default function ExtractionReviewDemo() {
  return (
    <ExtractionReview
      fields={[
        { id: "e1", field: "Invoice ID", value: "INV-2026-0884", sourceExcerpt: "Billing Ref: INV-2026-0884 / Net 30", confidence: 0.99 },
        { id: "e2", field: "Due date", value: "2026-12-31", sourceExcerpt: "Payment due prior to year close Dec 31.", confidence: 0.94 },
        { id: "e3", field: "Tax rate", value: "8.25%", sourceExcerpt: "Subtotal includes municipal surcharge 8.25%.", confidence: 0.78 },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Scores always show the number, not just a bar; meters expose their value as text.
- Trends pair color with an arrow or signed number so they read without color vision.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move between panel controls.

## Motion

- Bars and meters animate width only, at the layout duration; values count or snap — never bounce.
- Live readouts update in place so the panel does not reflow while reading.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## Motion & touch

- Field rows stage in once with `s02-list-in` (≤300ms), press to `scale(0.995)` over 150ms `--ease-snappy`, and keep a 44px target (`min-h-11`) with the shared focus ring on every row — hover, focus and active all read the same.
- Changing the selected field re-keys the source-span panel with `s02-overlay-in`, so the new provenance fades/rises in instead of snapping; confidence is always printed as a number beside its bar.
- The example autoplays a calm 2.6s cycle through the fields, pauses on hover/focus, hands over permanently on the first row press, and stays static under `prefers-reduced-motion`.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`judge-bracket`](#/docs/judge-bracket) — Judge bracket
- [`latency-range`](#/docs/latency-range) — Latency range
