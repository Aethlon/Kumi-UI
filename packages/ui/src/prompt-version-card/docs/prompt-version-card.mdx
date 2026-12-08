# Prompt version card

Selectable prompt revisions with scores and a diff summary. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/prompt-version-card
```

## Usage

```tsx
import { PromptVersionCard, type PromptVersion } from "@kumi/ui/prompt-version-card"

export default function PromptVersionCardDemo() {
  const [selected, setSelected] = React.useState<PromptVersion | null>(null)

  return (
    <div className="flex flex-col items-center gap-3">
      <PromptVersionCard
        title="Support reply prompt"
        versions={[
          { version: 5, label: "Stricter citations", score: 0.94, active: true },
          { version: 4, label: "Balanced tone", score: 0.91 },
          { version: 3, label: "Shorter answers", score: 0.88 },
          { version: 2, label: "Baseline", score: 0.85 },
        ]}
        diffSummary="+24 −18 vs previous"
        onSelect={setSelected}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {selected
          ? `SELECTED v${String(selected.version).replace(/^v/i, "")} · ${selected.label ?? ""}`
          : "SELECT A REVISION TO INSPECT IT"}
      </p>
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

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`user-feedback-card`](#/docs/user-feedback-card) — User feedback card
- [`fallback-chain`](#/docs/fallback-chain) — Fallback chain
