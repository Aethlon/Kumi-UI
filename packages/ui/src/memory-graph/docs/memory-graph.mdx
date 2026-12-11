# Memory graph

Radial map of memories around the agent with tools on dashed links; hover traces a node's connections. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/memory-graph
```

## Usage

```tsx
import { MemoryGraph } from "@kumi/ui/memory-graph"

export default function MemoryGraphDemo() {
  return (
    <MemoryGraph
      agentLabel="Atlas"
      memories={[
        { label: "Matte surfaces", kind: "semantic", source: "settings", time: "2D AGO" },
        { label: "Deploys Fridays", kind: "procedural", source: "chat · #ops", time: "3D AGO" },
        { label: "CI failed on run", kind: "episodic", source: "run #2048", time: "1H AGO" },
        { label: "Repo layout", kind: "semantic", source: "index", time: "5H AGO" },
        { label: "Short answers", kind: "semantic", source: "feedback", time: "1D AGO" },
      ]}
      tools={[
        { label: "File read", memory: "Repo layout", source: "workspace", time: "12M AGO" },
        { label: "Search", memory: "Repo layout", source: "workspace", time: "12M AGO" },
        { label: "Terminal", memory: "CI failed on run", source: "sandbox", time: "1H AGO" },
        { label: "Web fetch", memory: "Matte surfaces", source: "design docs", time: "2D AGO" },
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

- The graph stages in once (`s02-dialog-in`); link emphasis and node radii tween 200ms `--ease-snappy`, focused nodes get a visible ring stroke, and hit areas are enlarged beyond the visible dots.
- Kind colours pair with printed labels and the detail card's kind/source/time words — lit links use `--brand` only while a node is highlighted. The SVG scales to the container, so nothing overflows at 390px.
- Highlight can be controlled (`highlighted` / `onHighlightChange`) or uncontrolled (`defaultHighlighted`). The example autoplays the highlight every 2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`memory-panel`](#/docs/memory-panel) — Memory panel
- [`token-flow`](#/docs/token-flow) — Token flow
