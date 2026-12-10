# Chain of thought view

Collapsible thought steps on a numbered timeline. Each step carries a printed duration, an expandable thought body, per-step confidence, and tool references; branched steps are badged. Unlike `reasoning-summary` (a compact single-trigger summary), this view inspects the reasoning itself, step by step, with expand-all / collapse-all.

## Installation

```bash
npx shadcn@latest add @kumi/chain-of-thought-view
```

## Usage

```tsx
import { ChainOfThoughtView } from "@kumi/ui/chain-of-thought-view"

<ChainOfThoughtView
  steps={[
    {
      id: "t1",
      title: "Frame the question",
      thought: "Scoped the token rule to the semantic layer.",
      durationMs: 640,
      confidence: 88,
    },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `ChainOfThoughtStep[]` | — | title, thought, durationMs, confidence, toolRefs, branched |
| `title` / `summary` | `string` | `"Chain of thought"` / — | Header and sub-line |
| `openIds` / `defaultOpenIds` | `string[]` | — | Controlled or initial expanded steps |
| `onToggleStep` | `(step, open) => void` | — | Fires on every toggle, including expand-all |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- Each step is a disclosure button with `aria-expanded` and `aria-controls`; the numbered node is decorative (`aria-hidden`).
- Durations, confidence, and tool counts are printed text; confidence also exposes `role="meter"` when expanded.
- Expand-all is a pressed-state button reflecting whether every step is open.
- Collapsed bodies stay mounted for the height tween but are `inert` and `aria-hidden`, so they leave the tab order and the accessibility tree.

## Motion

- Step bodies reveal on a `grid-template-rows: 0fr → 1fr` tween plus opacity driven by the open state; the confidence meter fills only while its step is open (both `--ease-smooth`, collapsed under reduced motion).
- Steps cascade in at 40ms intervals (capped at 240ms), the chevron rotates on open, and the numbered node and confidence tone tween between states.
- Triggers keep a 44px touch target on phones and give press feedback (`active:scale-[0.99]`).

## When to use

- Inspecting or teaching with an agent's step-by-step reasoning.

## When not to use

- Compact chat chrome — use `reasoning-summary`; timing waterfalls — use `reasoning-trace`.
