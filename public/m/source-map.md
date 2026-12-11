# Source map

Schema-to-document provenance viewer with missing-field markers. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/source-map
```

## Usage

```tsx
import { SourceMap } from "@/components/ui/source-map"

export default function SourceMapDemo() {
  return (
    <SourceMap
      documentTitle="msa-amendment-09.txt"
      documentBody="Master Services Agreement renewal runs for 24 months starting Jan 15, 2027. Monthly platform commit is $4,200 with Net 30 settlement terms."
      fields={[
        { id: "f1", label: "Term", value: "24 months", snippet: "24 months" },
        { id: "f2", label: "Effective", value: "Jan 15, 2027", snippet: "Jan 15, 2027" },
        { id: "f3", label: "Commit", value: "$4,200 / mo", snippet: "$4,200" },
        { id: "f4", label: "Late fee", value: null },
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

- The document pane cross-fades when the inspected field changes and the connector redraws to the new span; never bounce.
- Live readouts update in place so the panel does not reflow while reading.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`confidence-indicator`](#/docs/confidence-indicator) — Confidence indicator
- [`connection-status-card`](#/docs/connection-status-card) — Connection status
