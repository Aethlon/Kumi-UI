# Token Budget Panel

A run-level token budget summary: a segmented bar showing how the allowance is allocated (system prompt, history, tool results), stat cells for used/limit/remaining/percent, per-segment shares, and a Within/Near/Over badge derived from the warning threshold.

## Installation

```bash
npx shadcn@latest add @kumi/token-budget-panel
```

## Usage

```tsx
import { TokenBudgetPanel } from "@kumi/ui/token-budget-panel"

<TokenBudgetPanel limit={32000} segments={[{ label: "System prompt", tokens: 4200 }, { label: "History", tokens: 18400 }]} />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Token budget"` | Panel heading |
| `segments` | `TokenBudgetSegment[]` | `—` | Allocation segments; `used` is their sum |
| `limit` | `number` | `—` | Total token allowance for the run |
| `warningAt` | `number` | `80` | Percent where the status turns "Near limit" |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

The segmented bar exposes `role="progressbar"` with percent values and a human-readable `aria-valuetext` (rolled-up counts are included in listening/target contexts); segment colours are decorative and each segment also appears as a labelled legend row with its token count and share. Segment widths tween with the smooth ease and stop under `prefers-reduced-motion`. Amounts use the dotmatrix face with compact formatting (22.6K).

## Motion

Width, colour, and height changes use eased tweens (`--ease-snappy` / `--ease-smooth`, 150–300ms) and collapse under `prefers-reduced-motion`. No spring physics, no looping animation.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
