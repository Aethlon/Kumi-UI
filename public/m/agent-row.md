# Agent Row

One dense line for one agent: sigil, name/role, task, dotmatrix meta, status pill and trailing actions. Built to scan in a stack.

## When to use

- Use it for queues, run tables and compact rosters where every row must fit one line.
- Pass `onSelect` to make the row body a button; `actions` stay outside it.
- For a titled roster with a header and empty state, use `AgentList`.

## Install

```tsx
import { AgentRow } from "@kumi/ui/agent-row"
```

## Usage

```tsx
<AgentRow
  name="Atlas"
  role="Indexer"
  model="ATLAS-2"
  task="Indexing workspace sources"
  meta="RUN #A013F"
  status="running"
  selected
  onSelect={() => select("atlas")}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | required | Display name (truncates) |
| `role` | `string` | — | Shown from 420px up |
| `task` | `string` | — | Secondary line under the name |
| `meta` | `string` | — | Dotmatrix telemetry, shown from `md` up |
| `model` | `string` | — | Dotmatrix model label, shown from `lg` up |
| `status` | `AgentRowStatus` | `"idle"` | Trailing pill state |
| `tone` | `AgentTone` | `"auto"` | Sigil accent |
| `selected` | `boolean` | `false` | Accent well + `aria-current` |
| `onSelect` | `() => void` | — | Makes the row body a button |
| `actions` | `ReactNode` | — | Trailing controls outside the button |
| `variant` | `"default" \| "plain"` | `"default"` | Boxed matte row or bare row |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Row density / sigil size |
| `children` | `ReactNode` | — | Extra content in the task line |
| `className` | `string` | — | Merged after variant classes |

Slots: `agent-row` (with `data-status`, `data-selected`), `agent-row-main`.

## Accessibility

- Selectable rows are native buttons with visible focus rings; the selection is `aria-current`, not colour alone.
- Secondary telemetry hides progressively on narrow screens so the name and status always remain.
- The row body keeps a 44px touch target on small screens.

## Motion

- Row chrome, the selection well and the status pill tween in 200ms `--ease-snappy`; the pill cross-fades when the run status changes.
- Pressing the row body dips it to `scale(0.995)` with a soft opacity drop.
- Running sigils twinkle slowly; `prefers-reduced-motion` collapses every transition to the end state.

## Do / don't

- Do put buttons in `actions`, never inside the select body.
- Don't stack two rows' worth of text into `task` — one truncated line.
