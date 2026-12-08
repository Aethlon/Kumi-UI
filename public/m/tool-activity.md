# Tool activity

Which tools an agent used, day by day, as a dot field with mono totals and a today marker. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/tool-activity
```

## Usage

```tsx
import { ToolActivity } from "@kumi/ui/tool-activity"

export default function ToolActivityDemo() {
  return (
    <ToolActivity
      days={[
        "Mon 24",
        "Tue 25",
        "Wed 26",
        "Thu 27",
        "Fri 28",
        "Sat 29",
        "Sun 30",
        "Mon 1",
        "Tue 2",
        "Wed 3",
        "Thu 4",
        "Fri 5",
        "Sat 6",
        "Sun 7",
      ]}
      tools={[
        {
          name: "web_search",
          color: "brand",
          calls: [3, 5, 2, 6, 4, 1, 0, 5, 7, 4, 6, 3, 2, 5],
        },
    // …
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

- [`critical-path`](#/docs/critical-path) — Critical path
- [`model-router`](#/docs/model-router) — Model router
