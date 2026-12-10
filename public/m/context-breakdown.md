# Context breakdown

Stacked context-window segment bar with printed token counts and a selectable legend, so a run's headroom is legible at a glance.

## Installation

```bash
npx shadcn@latest add @kumi/context-breakdown
```

## Usage

```tsx
import { ContextBreakdown } from "@kumi/ui/context-breakdown"

<ContextBreakdown
  segments={[
    { id: "system", label: "System prompt", tokens: 1840, tone: "brand" },
    { id: "history", label: "Conversation history", tokens: 5920, tone: "sky" },
  ]}
  maxTokens={16384}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `segments` | `ContextBreakdownSegment[]` | — | Label, token count, optional tone and detail per segment |
| `maxTokens` | `number` | segment total | Window size for the used/full readout |
| `title` | `string` | `"Context breakdown"` | Header label |
| `selectedId` / `defaultSelectedId` | `string` | first segment | Controlled or initial selection |
| `onSegmentSelect` | `(segment) => void` | — | Fires when a bar segment or legend row is activated |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- Bar segments and legend rows are real buttons with `aria-pressed`; the selected segment's detail is announced with `aria-live="polite"`.
- Token counts and percentages are always printed as text — colour never carries the value alone.
- Focus-visible ring on every control; full keyboard path with `Tab` and `Enter`/`Space`.

## Motion

- The stacked bar grows from zero on mount with a 40ms-per-segment stagger (capped at 240ms); segment and legend selection tween with `--ease-snappy`.
- The detail line re-reveals on each selection change.
- The example walks the selected segment every 2.6s, pauses on hover/focus, hands over on the first select, and never loops under `prefers-reduced-motion`.
- Opacity and background transitions use `--ease-snappy` tweens only; `prefers-reduced-motion` collapses them globally.

## When to use

- Inspecting why a long run is near its context limit.

## When not to use

- Billing or plan quotas — use a usage meter instead.
