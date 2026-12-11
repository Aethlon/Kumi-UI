# Context window

Token window as a 216-cell field — isolate a segment from the legend, compact conversation to free cells. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/context-window
```

## Usage

```tsx
import { ContextWindow } from "@kumi/ui/context-window"

export default function ContextWindowDemo() {
  return (
    <ContextWindow
      total={200000}
      segments={[
        { id: "system", label: "System", tokens: 8000 },
        { id: "files", label: "Files", tokens: 45000 },
        { id: "conversation", label: "Conversation", tokens: 68000 },
        { id: "memory", label: "Memory", tokens: 18000 },
        { id: "tools", label: "Tools", tokens: 36000 },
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

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Interaction

- State changes are tweened (150–300ms, `--ease-snappy` / `--ease-smooth`); reveals are staged and reads use printed words beside every colored indicator, never color alone.
- Bars, meters and progress fills transition their width; lists stagger once on mount (≤300ms total) and the final state always renders under `prefers-reduced-motion`.
- Interactive targets are at least 44px on touch screens, every hover state has a focus/active equivalent, and nothing overflows horizontally at 390px.
- The example is a living preview: a deterministic ~2.6s autoplay loop that pauses on hover/focus, hands over permanently on the first interaction, cleans up its timers on unmount, and stays static (user-driven) under `prefers-reduced-motion: reduce`.

## Related

- [`prompt-version-card`](#/docs/prompt-version-card) — Prompt version card
- [`user-feedback-card`](#/docs/user-feedback-card) — User feedback card
