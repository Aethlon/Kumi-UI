# Stepper

Vertical step indicator for multi-stage flows: done steps collapse to a check, the active step breathes, and the rail fills as stages complete.

## Installation

```bash
npx shadcn@latest add @kumi/stepper
```

## Usage

```tsx
import { Stepper } from "@kumi/ui/stepper"

export function StepperDemo() {
  return <Stepper steps={["Dispatch", "Retrieve", "Synthesize", "Respond"]} current={2} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `string[]` | — | Step labels, in order. Each label is also its key. |
| `current` | `number` | — | Zero-based active step. Values past the end mark every step done. |
| `className` | `string` | — | Merged onto the ordered list. |

Each item exposes `data-state="done" | "active" | "upcoming"` and the active item carries `aria-current="step"`.

## Motion

- The connector rail fills with a height tween (500ms, `--ease-smooth`) as a step completes; unfilled rail is a hairline.
- The done check pops in (`s02-check-pop`); the step number replays a short eased entrance when its state changes.
- Circle background, text color and the active ring tween over 200ms with `--ease-snappy`.
- The active halo is the only continuous motion (`s02-breathe`) and stops when the step completes.
- `prefers-reduced-motion` collapses every tween to its end state.

## Accessibility

- Rendered as an `<ol>` labelled “Progress steps”; the active item is announced with `aria-current="step"`.
- State is conveyed by the check glyph and text contrast, not color alone.
- The component is non-interactive by itself; pair it with real buttons for navigation.

## When to use

- Multi-stage setup, dispatch or approval flows where order matters.

## When not to use

- A single binary state (use a status pill) or many parallel agents (use `swarm-status`).
