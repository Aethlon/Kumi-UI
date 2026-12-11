# Thinking state

Collapsible reasoning trace with elapsed clock and sources.

## Installation

```bash
npx shadcn@latest add @kumi/thinking-state
```

## Usage

```tsx
import { ThinkingState } from "@kumi/ui/thinking-state"

<ThinkingState
  title="Reasoning across repository"
  elapsedSeconds={6}
  sources={["retry.ts", "otel-spans", "README.md"]}
  steps={[
    "Verified backoff jitter variance matches AWS specification.",
    "Traced duplicate Retry-After headers in eu-west ingress.",
  ]}
/>
```

## API

- `title` — header label (also the section's accessible name). Defaults to `Thinking`.
- `elapsedSeconds` — starting elapsed readout shown in the status pill; resets when the prop changes.
- `sources` — dotmatrix source chips.
- `steps` — numbered reasoning steps.
- `active` — running (`true`, spinner + ticking clock) or done (`false`).
- `className` — merged onto the root section.

## Accessibility

- The header is a native button (`aria-expanded`, `aria-controls` pointing at the panel) at least 44px tall, with hover, focus and press states.
- Status colour is never alone: a screen-reader word (`Running` / `Done`) sits beside the elapsed pill.
- The collapsed panel is `inert`, so its contents leave the tab order and accessibility tree while the grid reveal plays.

## Motion

- Expand/collapse animates `grid-template-rows: 0fr → 1fr` plus opacity over `--duration-layout` `--ease-smooth`; the caret rotates with `--ease-snappy`.
- Steps stagger in on mount (`s02-list-in`); new steps mount into the same list.
- Under `prefers-reduced-motion` the reveal collapses to the end state and the elapsed clock parks (no interval). The living example advances Running → Done every 2.6s, pauses on hover/focus, hands over on interaction, and stays static under reduced motion.
