# Memory card

Stored memory with type badge, source and actions. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/memory-card
```

## Usage

```tsx
import { MemoryCard } from "@kumi/ui/memory-card"

export default function MemoryCardDemo() {
  return (
    <div className="grid gap-3">
      <MemoryCard
        text="Operator prefers matte surfaces and teal for live state only."
        type="semantic"
        source="settings · preferences"
        updated="2D AGO"
        onEdit={() => undefined}
        onForget={() => undefined}
      />
      <MemoryCard
        text="Last run consolidated the settings panels into one shell."
        type="episodic"
        source="run #2048"
        updated="1H AGO"
      />
    </div>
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

- Edit and forget actions are at least 44×44px with 150ms `--ease-snappy` press feedback; the card itself is static chrome with no hover-only affordance.
- The type hue (`--brand`, `--rx-sky`, muted) lives only on the badge, which always prints the type word beside it.
- The example autoplays through three memories every 2.6s, pauses on hover/focus, hands over permanently on interaction (edit/forget update the readout), and stays static under `prefers-reduced-motion`.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`confidence-indicator`](#/docs/confidence-indicator) — Confidence indicator
- [`cost-tracker`](#/docs/cost-tracker) — Cost tracker
