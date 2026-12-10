# Token counter

Input, output and total token accounting in the dotmatrix face. A compact readout for composer footers and run summaries.

## Installation

```bash
npx shadcn@latest add @kumi/token-counter
```

## Usage

```tsx
import { TokenCounter } from "@kumi/ui/token-counter"

export default function TokenCounterDemo() {
  return <TokenCounter input={68400} output={3120} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `number` | — | Prompt / input tokens |
| `output` | `number` | — | Completion / output tokens |
| `className` | `string` | — | Merged onto the root |

The root exposes `data-input`, `data-output` and `data-total` for consumers that need the raw figures.

## Motion

- Each figure re-settles with a short eased `s02-pop-in` when its value changes; nothing counts up in the background.
- `prefers-reduced-motion` collapses the pop to the instant end state.
- Figures use `tabular-nums`, so a changing digit never shifts the row.

## Accessibility

- The root carries a full sentence `aria-label` (“68,400 input tokens, 3,120 output tokens, 71,520 total”).
- The printed IN / OUT / TOTAL words carry the meaning; the total’s brand dot is decorative and `aria-hidden`.
- Text stays `foreground` / `muted-foreground`; only the indicator dot takes a hue.

## Do / don't

- Do use it where the numbers are already known (a finished run, a footer).
- Don’t use it as a progress meter; use `context-meter` or `token-count` for budgets.
